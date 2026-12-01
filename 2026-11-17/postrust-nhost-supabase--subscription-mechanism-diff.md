All three projects solve PostgreSQL subscriptions in **completely different ways**—each picking a different spot on the latency / expressiveness / scalability / ops triangle:

1. **Supabase Realtime** → **Logical Replication (WAL)** *(+ optional Broadcast triggers)*
2. **Nhost Constellation** → **Multiplexed SQL Polling (`UNNEST` Cohorts)** *(no triggers, no WAL)*
3. **Postrust** → **`LISTEN`/`NOTIFY` Triggers + Slow Fallback Polling** *(wake-up signal + per-subscriber re-query)*
4. **Hasura v3 (DDN)** → **Per-Subscription NDC Polling** *(data-source-agnostic HTTP polling to NDC agents; dropped Hasura v2's `UNNEST` cohorts)*

---

### How Postrust Works (from the code you pasted)

Postrust uses **`NOTIFY` as a wake-up signal**, not as the data payload itself:

1. **DB Triggers (`create_notify_trigger_sql` in `broker.rs`)**:
   * You install an `AFTER INSERT OR UPDATE OR DELETE ... FOR EACH ROW` trigger on each table.
   * It builds JSON (`{ operation, table, schema, old, new }` via `row_to_json`) and calls `pg_notify('postrust_<schema>_<table>', payload::text)`.
   * You can add a SQL `WHEN (...)` clause on the trigger so irrelevant row writes don't even fire `NOTIFY`.
2. **Shared `NotifyBroker` (`sqlx::postgres::PgListener`)**:
   * Postrust opens a dedicated Postgres connection listening on `postrust_<schema>_<table>` and fans notifications out in-process via `tokio::sync::broadcast`.
3. **Live-Query Re-execution + Diffing (`PGRST_SUBSCRIPTION_REFRESH`, default `30s`)**:
   * When notified (or every 30s on the fallback timer), **each matching subscriber's GraphQL query is re-executed** (with full joins, aggregates, `WHERE`, and RLS), compared against the last result sent to that client, and pushed over WebSocket (`graphql-transport-ws` / Hasura shape) **only if the answer changed**.
   * Why the 30s fallback? Triggers can't see changes on **SQL views**, **joined child tables without triggers** (`orders { customer { name } }`), or **time-based predicates** (`expires_at < now()`). Setting `PGRST_SUBSCRIPTION_REFRESH=0` disables fallback polling entirely.

---

### How Hasura v3 Works (from `v3/crates/graphql/graphql-ws` & `v3/crates/execute`)

Unlike Hasura v2 (whose `UNNEST` cohort multiplexing Nhost Constellation adopted), Hasura v3-engine does **not** talk SQL directly to Postgres—it compiles GraphQL into an intermediate representation and dispatches it over HTTP to **NDC (Native Data Connectors)** such as `ndc-postgres`:

1. **Dedicated `Poller` per Subscription (`poller.rs` & `protocol/subscribe.rs`)**:
   * Each `subscribe` message over `graphql-transport-ws` spawns its own Tokio `Poller` task (`1` subscriber = `1` independent polling loop).
   * Remote relationships and relationships without NDC comparison capability are disallowed in subscription predicates (`resolve_ndc_subscription_execution` in `execute.rs`).
2. **Configurable `polling_interval_ms` Loop**:
   * Every `polling_interval_ms` (set per model in OpenDDS `SubscriptionGraphQlDefinition`), the poller calls `execute::fetch_from_data_connector`, converts NDC rowsets into GraphQL JSON, and sleeps via `tokio::time::sleep`.
3. **Blake2b Response Diffing (`ResponseHash`)**:
   * Serializes `response.data` to JSON and hashes it with **Blake2b**; pushes `ServerMessage::Next` only if the hash differs from the previous tick.

---

### 3-Way Architectural Comparison *(+ Hasura v3)*

| Dimension | **Supabase Realtime** (`postgres_changes`) | **Nhost Constellation** (`cohortManager`) / **Hasura v2** | **Postrust** (`NotifyBroker`) | **Hasura v3 / DDN** (`graphql-ws` `Poller`) |
| :--- | :--- | :--- | :--- | :--- |
| **Change Detection** | Postgres **WAL** (Logical Replication slot) | **Timed SQL polling** (`PollInterval` ticker) | **`LISTEN/NOTIFY` triggers** + slow `30s` fallback poll | **Timed NDC polling** (`polling_interval_ms` loop) |
| **Query Model** | Flat single-table row events (`INSERT`/`UPDATE`/`DELETE`) | **Full GraphQL live queries** + **cursor `_stream`** | **Full GraphQL live queries** *(`_stream` not yet implemented)* | **Full GraphQL live queries** (`select_one`, `select_many`, `select_aggregate`; *no `_stream`*, no remote predicates) |
| **Latency** | **~10–50ms** (WAL stream) | **Poll interval** (e.g. `100ms–1s`) | **~5–20ms** on triggered tables *(up to `30s` on views/untriggered joins)* | **Poll interval** (`polling_interval_ms` + NDC HTTP round-trip) |
| **Idle DB Cost** | **Zero** | **Constant** (1 query per cohort per tick) | **Near zero** (0 queries when idle if `REFRESH=0`, else 1 per sub / 30s) | **Constant** (1 NDC request + SQL query **per subscriber** per tick) |
| **Batching / Fan-out** | Single WAL stream; **per-subscriber RLS SQL check** on every matching row change | **Multiplexed `UNNEST` cohorts** (100 subs → **1 SQL query**), `xxhash` diffing | **No cohort batching** — wakes `N` subscribers → **`N` separate SQL queries** | **No cohort batching** — `N` subscribers → **`N` separate `Poller` tasks & NDC requests** |
| **DB Requirements** | `wal_level=logical`, replication slot, Postgres only | Standard SQL (**Postgres + SQLite**, works with read replicas & poolers) | Postgres `LISTEN/NOTIFY` (needs a direct persistent non-pooled connection for `PgListener`, plus triggers on tables) | **Any NDC data source** (Postgres, Mongo, SQLite, etc.; no triggers/WAL, works with poolers & replicas) |
| **Serverless / Multi-node** | Stateful Elixir cluster | Stateful Go service (each instance polls independently) | Stateful Rust server (`Host::LAMBDA` & Cloudflare Worker disable subscriptions) | Stateful Rust server (`WebSocketServer` + per-op `Poller` tasks; each node polls independently) |

---

### Where Each Approach Wins & Where Each Breaks

#### 1. Postrust (`LISTEN/NOTIFY` + Re-query)
* **Best for:** Moderate subscriber counts on a single/small-cluster Postgres where you want **near-instant latency + zero idle load + full GraphQL joins/aggregates**.
* **Gotchas visible in the code:**
  * **No `UNNEST` cohort multiplexing:** If 500 clients subscribe to `orders` and 1 order is inserted, Postrust wakes all 500 streams and runs **500 SQL queries** at once (`docs/realtime.md` explicitly notes *"at the cost of one query per subscriber"*).
  * **Postgres `pg_notify` 8,000-byte payload limit:** Postrust's generated trigger puts both `row_to_json(OLD)` and `row_to_json(NEW)` into the `pg_notify` payload on `UPDATE`. On tables with wide `TEXT`/`JSONB` columns (> ~4 KB), `UPDATE` will fail with Postgres error `payload string too long` unless you customize the trigger to omit row data (since Postrust doesn't even use the row data—it only uses the notification as a wake-up signal!).
  * **Write contention:** In PostgreSQL, `NOTIFY` takes a global commit lock (`AsyncQueueControl`) at transaction commit; under very high write throughput (thousands of writes/sec), per-row `FOR EACH ROW` `NOTIFY` triggers add noticeable commit overhead.
  * **PgBouncer / Supavisor:** `PgListener` cannot go through transaction-mode poolers (`6543`); it requires a session/direct connection.

#### 2. Nhost Constellation (`UNNEST` Cohort Polling)
* **Best for:** **High subscriber fan-out on the same query shape** (e.g., 1,000 users watching `messages` or `notifications` with different `user_id` session vars) + **zero DB triggers/WAL setup** + **high write bursts** (10,000 writes/sec still only trigger 1 poll per tick).
* **Gotchas:**
  * Constant background DB CPU even when nobody is writing.
  * Latency is always tied to the poll interval.
  * Multiplexing only merges subscribers whose **GraphQL AST, variables, and role** match (only session vars / stream cursors vary via `UNNEST`).

#### 3. Supabase Realtime (WAL + Broadcast)
* **Best for:** **Event-driven apps** (chat, presence, live cursors, notifications) where sub-50ms push matters and you don't need GraphQL joins evaluated inside the subscription.
* **Gotchas:**
  * `postgres_changes` does **not** support joins or aggregations, and suffers from **per-subscriber RLS checking** at high fan-out (which is why Supabase recommends **`realtime.broadcast_changes` triggers** for scale).
  * Operational overhead of logical replication slots (unconsumed slots can retain WAL and fill disk).

#### 4. Hasura v3 / DDN (Per-Subscription NDC Polling)
* **Best for:** **Multi-source / connector-based architectures** where you want the exact same subscription mechanism across Postgres and non-Postgres NDC connectors with **zero DB triggers/WAL** and **full OpenDDS auth/plugin support**.
* **Gotchas visible in the code:**
  * **No `UNNEST` cohort multiplexing (regression vs Hasura v2):** Because NDC abstracts away SQL, v3-engine cannot batch subscribers into `UNNEST` cohorts. 1,000 subscribers means 1,000 independent Tokio `Poller` tasks hitting the NDC connector every `polling_interval_ms`.
  * **No `_stream` cursor subscriptions** and **no remote-relationship predicates** in subscriptions.
  * Constant polling load even at idle, plus extra HTTP/JSON serialization hop to the NDC agent on every tick.

---

### Bottom-Line Verdict
* If your workload is **relational GraphQL live queries** with **many concurrent subscribers on the same queries** → **Constellation's `UNNEST` cohort multiplexing** (Hasura v2's model) scales much better on the read side than Postrust's 1-query-per-subscriber wake-up or Hasura v3's 1-poller-per-subscriber NDC loop.
* If your workload has **mostly quiet tables with low-to-medium subscriber counts** and you hate constant polling CPU → **Postrust's `LISTEN/NOTIFY`** is much quieter at idle and has lower latency *(just watch out for the `row_to_json` 8 KB `NOTIFY` limit!)*.
* If you want **pure event streaming / high fan-out** without GraphQL live-query semantics → **Supabase Broadcast / WAL** wins on latency and idle cost.
* If you are already on **Hasura v3 / DDN** and need subscriptions across **arbitrary NDC connectors** with low-to-moderate subscriber counts → **Hasura v3's per-subscription NDC `Poller`** works out of the box with zero DB setup, but won't match Hasura v2 / Constellation's fan-out efficiency on Postgres.
