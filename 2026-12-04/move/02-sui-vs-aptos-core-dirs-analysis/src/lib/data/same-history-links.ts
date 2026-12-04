import type { RepoLink } from './types';

export const sameHistoryLinks: RepoLink[] = [
	{
		id: 'hist-move-root',
		kind: 'same-history',
		sui: 'external-crates/move',
		aptos: 'third_party/move',
		label: 'move-language/move',
		reason: 'Both directly descend from the archived diem/move -> move-language/move repository.'
	},
	{
		id: 'hist-move-core-types',
		kind: 'same-history',
		sui: 'external-crates/move/crates/move-core-types',
		aptos: 'third_party/move/move-core/types',
		label: 'move-core-types',
		reason: 'Same crate: core Move types, AccountAddress, Identifier, TypeTag, MoveValue.'
	},
	{
		id: 'hist-move-binary-format',
		kind: 'same-history',
		sui: 'external-crates/move/crates/move-binary-format',
		aptos: 'third_party/move/move-binary-format',
		label: 'move-binary-format',
		reason: 'Same crate: CompiledModule, bytecode instructions, serialization/deserialization.'
	},
	{
		id: 'hist-serializer-tests',
		kind: 'same-history',
		sui: 'external-crates/move/crates/serializer-tests',
		aptos: 'third_party/move/move-binary-format/serializer-tests',
		label: 'serializer-tests',
		reason: 'Same crate: binary format round-trip property tests.'
	},
	{
		id: 'hist-move-bytecode-verifier',
		kind: 'same-history',
		sui: 'external-crates/move/crates/move-bytecode-verifier',
		aptos: 'third_party/move/move-bytecode-verifier',
		label: 'move-bytecode-verifier',
		reason: 'Same crate: static safety verification (stack, types, abilities, references).'
	},
	{
		id: 'hist-move-borrow-graph',
		kind: 'same-history',
		sui: 'external-crates/move/crates/move-borrow-graph',
		aptos: 'third_party/move/move-borrow-graph',
		label: 'move-borrow-graph',
		reason: 'Same crate: abstract borrow graph for reference exclusivity checking.'
	},
	{
		id: 'hist-verifier-tests',
		kind: 'same-history',
		sui: 'external-crates/move/crates/bytecode-verifier-tests',
		aptos: 'third_party/move/move-bytecode-verifier/bytecode-verifier-tests',
		label: 'bytecode-verifier-tests',
		reason: 'Same crate: unit test suite for bytecode verifier passes.'
	},
	{
		id: 'hist-verifier-tx-tests',
		kind: 'same-history',
		sui: 'external-crates/move/crates/bytecode-verifier-transactional-tests',
		aptos: 'third_party/move/move-bytecode-verifier/transactional-tests',
		label: 'bytecode-verifier-transactional-tests',
		reason: 'Same crate: transactional verifier test cases.'
	},
	{
		id: 'hist-invalid-mutations',
		kind: 'same-history',
		sui: 'external-crates/move/crates/invalid-mutations',
		aptos: 'third_party/move/move-bytecode-verifier/invalid-mutations',
		label: 'invalid-mutations',
		reason: 'Same crate: malformed bytecode generators for verifier fuzzing/tests.'
	},
	{
		id: 'hist-move-vm-runtime',
		kind: 'same-history',
		sui: 'external-crates/move/crates/move-vm-runtime',
		aptos: 'third_party/move/move-vm/runtime',
		label: 'move-vm-runtime',
		reason: 'Same crate: Move bytecode interpreter, loader, and runtime session.'
	},
	{
		id: 'hist-move-vm-profiler',
		kind: 'same-history',
		sui: 'external-crates/move/crates/move-vm-profiler',
		aptos: 'third_party/move/move-vm/profiler',
		label: 'move-vm-profiler',
		reason: 'Same crate: Move VM instruction/gas profiling.'
	},
	{
		id: 'hist-move-vm-tx-tests',
		kind: 'same-history',
		sui: 'external-crates/move/crates/move-vm-transactional-tests',
		aptos: 'third_party/move/move-vm/transactional-tests',
		label: 'move-vm-transactional-tests',
		reason: 'Same crate: Move VM transactional execution tests.'
	},
	{
		id: 'hist-move-stdlib',
		kind: 'same-history',
		sui: 'external-crates/move/crates/move-stdlib',
		aptos: 'third_party/move/move-stdlib',
		label: 'move-stdlib',
		reason: 'Same crate: Move standard library (vector, option, string, etc.).'
	},
	{
		id: 'hist-legacy-compiler',
		kind: 'same-history',
		sui: 'external-crates/move/crates/move-compiler',
		aptos: 'third_party/move/move-compiler-v2/legacy-move-compiler',
		label: 'move-compiler (v1 lineage)',
		reason:
			'Same origin: Sui evolved v1 move-compiler into Move 2024; Aptos kept v1 as legacy-move-compiler.'
	},
	{
		id: 'hist-move-ir-types',
		kind: 'same-history',
		sui: 'external-crates/move/crates/move-ir-types',
		aptos: 'third_party/move/move-ir/types',
		label: 'move-ir-types',
		reason: 'Same crate: Move intermediate representation AST types.'
	},
	{
		id: 'hist-source-map',
		kind: 'same-history',
		sui: 'external-crates/move/crates/move-bytecode-source-map',
		aptos: 'third_party/move/move-ir-compiler/move-bytecode-source-map',
		label: 'move-bytecode-source-map',
		reason: 'Same crate: maps bytecode offsets back to source locations.'
	},
	{
		id: 'hist-symbol-pool',
		kind: 'same-history',
		sui: 'external-crates/move/crates/move-symbol-pool',
		aptos: 'third_party/move/move-symbol-pool',
		label: 'move-symbol-pool',
		reason: 'Same crate: interned string/symbol pool used across compiler and model.'
	},
	{
		id: 'hist-cli-common',
		kind: 'same-history',
		sui: 'external-crates/move/crates/move-command-line-common',
		aptos: 'third_party/move/move-command-line-common',
		label: 'move-command-line-common',
		reason: 'Same crate: shared CLI flags, diagnostics, and file utilities.'
	},
	{
		id: 'hist-bytecode-utils',
		kind: 'same-history',
		sui: 'external-crates/move/crates/move-bytecode-utils',
		aptos: 'third_party/move/tools/move-bytecode-utils',
		label: 'move-bytecode-utils',
		reason: 'Same crate: dependency graph and layout utilities for CompiledModules.'
	},
	{
		id: 'hist-move-coverage',
		kind: 'same-history',
		sui: 'external-crates/move/crates/move-coverage',
		aptos: 'third_party/move/tools/move-coverage',
		label: 'move-coverage',
		reason: 'Same crate: bytecode execution coverage collection & reporting.'
	},
	{
		id: 'hist-move-decompiler',
		kind: 'same-history',
		sui: 'external-crates/move/crates/move-decompiler',
		aptos: 'third_party/move/tools/move-decompiler',
		label: 'move-decompiler',
		reason: 'Same origin: bytecode-to-source decompiler tooling.'
	},
	{
		id: 'hist-move-docgen',
		kind: 'same-history',
		sui: 'external-crates/move/crates/move-docgen',
		aptos: 'third_party/move/tools/move-docgen',
		label: 'move-docgen',
		reason: 'Same crate: generates markdown API docs from Move modules.'
	},
	{
		id: 'hist-move-package',
		kind: 'same-history',
		sui: 'external-crates/move/crates/move-package',
		aptos: 'third_party/move/tools/move-package',
		label: 'move-package',
		reason: 'Same crate: Move.toml manifest parsing and package compilation driver.'
	},
	{
		id: 'hist-move-unit-test',
		kind: 'same-history',
		sui: 'external-crates/move/crates/move-unit-test',
		aptos: 'third_party/move/tools/move-unit-test',
		label: 'move-unit-test',
		reason: 'Same crate: #[test] runner built on Move VM.'
	},
	{
		id: 'hist-tx-test-runner',
		kind: 'same-history',
		sui: 'external-crates/move/crates/move-transactional-test-runner',
		aptos: 'third_party/move/testing-infra/transactional-test-runner',
		label: 'move-transactional-test-runner',
		reason: 'Same crate: //# publish / //# run transactional test harness.'
	},
	{
		id: 'hist-book',
		kind: 'same-history',
		sui: 'external-crates/move/documentation/book',
		aptos: 'third_party/move/documentation/book',
		label: 'Move Book',
		reason: 'Same origin: official Move language book markdown sources.'
	},
	{
		id: 'hist-spec-doc',
		kind: 'same-history',
		sui: 'external-crates/move/documentation/spec',
		aptos: 'third_party/move/documentation/spec',
		label: 'Move Language Spec',
		reason: 'Same origin: original Move language specification docs.'
	}
];
