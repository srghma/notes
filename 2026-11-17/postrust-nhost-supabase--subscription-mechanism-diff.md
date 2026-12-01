All three projects solve PostgreSQL subscriptions in **completely different ways**—each picking a different spot on the latency / expressiveness / scalability / ops triangle:

1. **Supabase Realtime** → **Logical Replication (WAL)** *(+ optional Broadcast triggers)*
2. **Nhost Constellation** → **Multiplexed SQL Polling (`UNNEST` Cohorts)** *(no triggers, no WAL)*
3. **Postrust** → **`LISTEN`/`NOTIFY` Triggers + Slow Fallback Polling** *(wake-up signal + per-subscriber re-query)*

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

### 3-Way Architectural Comparison

| Dimension | **Supabase Realtime** (`postgres_changes`) | **Nhost Constellation** (`cohortManager`) | **Postrust** (`NotifyBroker`) |
| :--- | :--- | :--- | :--- |
| **Change Detection** | Postgres **WAL** (Logical Replication slot) | **Timed SQL polling** (`PollInterval` ticker) | **`LISTEN/NOTIFY` triggers** + slow `30s` fallback poll |
| **Query Model** | Flat single-table row events (`INSERT`/`UPDATE`/`DELETE`) | **Full GraphQL live queries** + **cursor `_stream`** | **Full GraphQL live queries** *(`_stream` not yet implemented)* |
| **Latency** | **~10–50ms** (WAL stream) | **Poll interval** (e.g. `100ms–1s`) | **~5–20ms** on triggered tables *(up to `30s` on views/untriggered joins)* |
| **Idle DB Cost** | **Zero** | **Constant** (1 query per cohort per tick) | **Near zero** (0 queries when idle if `REFRESH=0`, else 1 per sub / 30s) |
| **Batching / Fan-out** | Single WAL stream; **per-subscriber RLS SQL check** on every matching row change | **Multiplexed `UNNEST` cohorts** (100 subs → **1 SQL query**), `xxhash` diffing | **No cohort batching** — wakes `N` subscribers → **`N` separate SQL queries** |
| **DB Requirements** | `wal_level=logical`, replication slot, Postgres only | Standard SQL (**Postgres + SQLite**, works with read replicas & poolers) | Postgres `LISTEN/NOTIFY` (needs a direct persistent non-pooled connection for `PgListener`, plus triggers on tables) |
| **Serverless / Multi-node** | Stateful Elixir cluster | Stateful Go service (each instance polls independently) | Stateful Rust server (`Host::LAMBDA` & Cloudflare Worker disable subscriptions) |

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

---

### Bottom-Line Verdict
* If your workload is **relational GraphQL live queries** with **many concurrent subscribers on the same queries** → **Constellation's `UNNEST` cohort multiplexing** scales much better on the read side than Postrust's 1-query-per-subscriber wake-up.
* If your workload has **mostly quiet tables with low-to-medium subscriber counts** and you hate constant polling CPU → **Postrust's `LISTEN/NOTIFY`** is much quieter at idle and has lower latency *(just watch out for the `row_to_json` 8 KB `NOTIFY` limit!)*.
* If you want **pure event streaming / high fan-out** without GraphQL live-query semantics → **Supabase Broadcast / WAL** wins on latency and idle cost.
