import type { RepoLink } from './types';

export const doSameLinks: RepoLink[] = [
	// Move language & toolchain parallels
	{
		id: 'same-active-compiler',
		kind: 'do-same',
		sui: 'external-crates/move/crates/move-compiler',
		aptos: 'third_party/move/move-compiler-v2',
		label: 'Active Move Compiler',
		reason:
			'Sui Move 2024 compiler vs Aptos rewritten Move 2 compiler (enum/match, closures, receiver syntax).'
	},
	{
		id: 'same-move-model',
		kind: 'do-same',
		sui: 'external-crates/move/crates/move-model-2',
		aptos: 'third_party/move/move-model',
		label: 'Typed Move Semantic Model',
		reason:
			'Both provide a high-level typed AST/semantic model for static analysis, linting, and tools.'
	},
	{
		id: 'same-stackless-ir',
		kind: 'do-same',
		sui: 'external-crates/move/crates/move-stackless-bytecode-2',
		aptos: 'third_party/move/move-model/bytecode',
		label: 'Stackless Bytecode IR',
		reason:
			'Register-based stackless bytecode IR used for static analysis, prover, or decompilation.'
	},
	{
		id: 'same-compiler-tx-tests',
		kind: 'do-same',
		sui: 'external-crates/move/crates/move-compiler-transactional-tests',
		aptos: 'third_party/move/move-compiler-v2/transactional-tests',
		label: 'Compiler Transactional Tests',
		reason: 'End-to-end compile + execute tests for the active Move dialect.'
	},
	{
		id: 'same-bytecode-fuzz',
		kind: 'do-same',
		sui: 'external-crates/move/crates/bytecode-verifier-libfuzzer',
		aptos: 'third_party/move/tools/masm-smith',
		label: 'Move Bytecode Fuzzing',
		reason: 'Sui libFuzzer targets vs Aptos masm-smith structured bytecode/assembly fuzzer.'
	},
	{
		id: 'same-ir-asm',
		kind: 'do-same',
		sui: 'external-crates/move/crates/move-ir-compiler',
		aptos: 'third_party/move/tools/move-asm',
		label: 'Move Assembly / IR Compiler',
		reason: 'Low-level textual IR/assembly compiler for hand-crafted Move bytecode modules.'
	},
	{
		id: 'same-borrow-extension',
		kind: 'do-same',
		sui: 'external-crates/move/crates/move-regex-borrow-graph',
		aptos: 'third_party/move/move-borrow-graph',
		label: 'Next-Gen Borrow Graph',
		reason: 'Sui regex-based borrow graph extension vs Aptos borrow graph.'
	},
	{
		id: 'same-pkg-manifest',
		kind: 'do-same',
		sui: 'crates/sui-package-management',
		aptos: 'third_party/move/tools/move-package-manifest',
		label: 'Package Manifest & Deps',
		reason: 'Chain-aware Move.toml / Move.lock manifest management.'
	},
	{
		id: 'same-pkg-resolver',
		kind: 'do-same',
		sui: 'crates/sui-package-resolver',
		aptos: 'third_party/move/tools/move-package-resolver',
		label: 'Package Resolver',
		reason: 'Resolves Move package dependencies, git sources, and on-chain addresses.'
	},
	{
		id: 'same-linter-prettier',
		kind: 'do-same',
		sui: 'external-crates/move/tooling/prettier-move',
		aptos: 'third_party/move/tools/move-linter',
		label: 'Source Quality & Style Tooling',
		reason: 'Sui Move 2024 prettier formatter vs Aptos standalone Move linter.'
	},

	// Chain-specific Move VM & Framework integration
	{
		id: 'same-vm-adapter',
		kind: 'do-same',
		sui: 'sui-execution',
		aptos: 'aptos-move/aptos-vm',
		label: 'Chain MoveVM Execution Adapter',
		reason: 'Binds MoveVM to chain state, natives, gas, and transaction execution.'
	},
	{
		id: 'same-framework',
		kind: 'do-same',
		sui: 'crates/sui-framework',
		aptos: 'aptos-move/framework',
		label: 'System Move Framework',
		reason: 'Core on-chain Move packages (sui/std vs aptos_framework/aptos_std).'
	},
	{
		id: 'same-move-cli',
		kind: 'do-same',
		sui: 'crates/sui-move',
		aptos: 'aptos-move/cli',
		label: 'Chain Move CLI Commands',
		reason: 'Implements `sui move` and `aptos move` build/test/publish subcommands.'
	},
	{
		id: 'same-gas-schedule',
		kind: 'do-same',
		sui: 'crates/sui-cost',
		aptos: 'aptos-move/aptos-gas-schedule',
		label: 'Gas Cost Schedule',
		reason: 'Defines MoveVM bytecode/native gas tables and execution cost formulas.'
	},
	{
		id: 'same-replay',
		kind: 'do-same',
		sui: 'crates/sui-replay-2',
		aptos: 'aptos-move/replay-benchmark',
		label: 'Transaction State Replay',
		reason: 'Replays historical on-chain Move transactions locally for debugging/benchmarking.'
	},
	{
		id: 'same-chain-tx-tests',
		kind: 'do-same',
		sui: 'crates/sui-transactional-test-runner',
		aptos: 'aptos-move/aptos-transactional-test-harness',
		label: 'Chain Transactional Test Harness',
		reason: 'Full adapter-level Move transactional tests with chain object/account state.'
	},
	{
		id: 'same-genesis',
		kind: 'do-same',
		sui: 'crates/sui-genesis-builder',
		aptos: 'aptos-move/vm-genesis',
		label: 'Genesis Builder',
		reason: 'Compiles framework bytecode and constructs initial genesis state.'
	},
	{
		id: 'same-release-snapshot',
		kind: 'do-same',
		sui: 'crates/sui-framework-snapshot',
		aptos: 'aptos-move/aptos-release-builder',
		label: 'Framework Release / Bytecode Snapshot',
		reason: 'Tracks versioned system Move bytecode snapshots and upgrade releases.'
	},
	{
		id: 'same-examples',
		kind: 'do-same',
		sui: 'examples',
		aptos: 'aptos-move/move-examples',
		label: 'Move Contract Examples',
		reason: 'Reference Move smart contract packages for each chain.'
	},

	// Core Blockchain Subsystems
	{
		id: 'same-consensus',
		kind: 'do-same',
		sui: 'consensus',
		aptos: 'consensus',
		label: 'Consensus Engine',
		reason: 'Sui Mysticeti DAG consensus vs Aptos AptosBFT / Jolteon consensus.'
	},
	{
		id: 'same-executor',
		kind: 'do-same',
		sui: 'crates/sui-core',
		aptos: 'execution/executor',
		label: 'Core Block/Tx Executor',
		reason: 'Orchestrates transaction scheduling, execution, and state commitment.'
	},
	{
		id: 'same-storage',
		kind: 'do-same',
		sui: 'crates/sui-storage',
		aptos: 'storage/aptosdb',
		label: 'Persistent State Storage',
		reason: 'RocksDB-backed authenticated blockchain state and checkpoint/ledger DB.'
	},
	{
		id: 'same-network',
		kind: 'do-same',
		sui: 'crates/sui-network',
		aptos: 'network',
		label: 'P2P Networking',
		reason: 'Validator & fullnode peer-to-peer transport and state sync.'
	},
	{
		id: 'same-node',
		kind: 'do-same',
		sui: 'crates/sui-node',
		aptos: 'aptos-node',
		label: 'Node Binary',
		reason: 'Main validator and fullnode runtime entrypoint.'
	},
	{
		id: 'same-cli-bin',
		kind: 'do-same',
		sui: 'crates/sui',
		aptos: 'crates/aptos',
		label: 'Main User CLI',
		reason: 'Primary `sui` and `aptos` developer/operator CLI binary.'
	},
	{
		id: 'same-rpc-api',
		kind: 'do-same',
		sui: 'crates/sui-rpc-api',
		aptos: 'api',
		label: 'Node RPC / API Server',
		reason: 'Sui gRPC/RPC API vs Aptos REST/OpenAPI server.'
	},
	{
		id: 'same-indexer',
		kind: 'do-same',
		sui: 'crates/sui-indexer-alt',
		aptos: 'ecosystem/indexer-grpc',
		label: 'Off-chain Indexer',
		reason: 'Streams checkpoints/transactions into Postgres / indexer pipelines.'
	},
	{
		id: 'same-types',
		kind: 'do-same',
		sui: 'crates/sui-types',
		aptos: 'types',
		label: 'Chain Core Types',
		reason: 'Transactions, signatures, certificates/epochs, and chain-level primitives.'
	},
	{
		id: 'same-keys',
		kind: 'do-same',
		sui: 'crates/sui-keys',
		aptos: 'crates/aptos-keygen',
		label: 'Key Management',
		reason: 'Cryptographic keypair generation, mnemonics, and signing schemes.'
	},
	{
		id: 'same-faucet',
		kind: 'do-same',
		sui: 'crates/sui-faucet',
		aptos: 'crates/aptos-faucet',
		label: 'Testnet Faucet',
		reason: 'Dispenses devnet/testnet gas coins.'
	},
	{
		id: 'same-rosetta',
		kind: 'do-same',
		sui: 'crates/sui-rosetta',
		aptos: 'crates/aptos-rosetta',
		label: 'Rosetta API',
		reason: 'Coinbase Rosetta specification integration.'
	},
	{
		id: 'same-benchmark',
		kind: 'do-same',
		sui: 'crates/sui-benchmark',
		aptos: 'testsuite/benchmark-workloads',
		label: 'Load & Throughput Benchmarks',
		reason: 'Transaction workload generators and TPS/latency benchmarks.'
	},
	{
		id: 'same-e2e',
		kind: 'do-same',
		sui: 'crates/sui-e2e-tests',
		aptos: 'testsuite/smoke-test',
		label: 'E2E Cluster Tests',
		reason: 'Multi-validator end-to-end integration tests.'
	},
	{
		id: 'same-sdk',
		kind: 'do-same',
		sui: 'sdk',
		aptos: 'sdk',
		label: 'Client SDKs',
		reason: 'TypeScript/client libraries for interacting with the chain.'
	}
];
