import type { RepoTree } from './types';

export const aptosCoreTree: RepoTree = {
	repoName: 'aptos-core',
	rootPath: '/home/srghma/projects/aptos-core',
	scannedAt: '2026-12-04T15:33:10.856Z',
	dirCount: 3257,
	root: {
		name: 'aptos-core',
		path: '',
		children: [
			{
				name: '.assets',
				path: '.assets',
				children: []
			},
			{
				name: '.cargo',
				path: '.cargo',
				children: []
			},
			{
				name: '.config',
				path: '.config',
				children: []
			},
			{
				name: '.cursor',
				path: '.cursor',
				children: [
					{
						name: 'skills',
						path: '.cursor/skills',
						children: [
							{
								name: 'aptos-cli-release',
								path: '.cursor/skills/aptos-cli-release',
								children: []
							},
							{
								name: 'rebase-framework',
								path: '.cursor/skills/rebase-framework',
								children: []
							},
							{
								name: 'verex-smoke',
								path: '.cursor/skills/verex-smoke',
								children: []
							}
						]
					}
				]
			},
			{
				name: '.github',
				path: '.github',
				children: [
					{
						name: 'actions',
						path: '.github/actions',
						children: [
							{
								name: 'buildx-setup',
								path: '.github/actions/buildx-setup',
								children: []
							},
							{
								name: 'cli-rust-setup',
								path: '.github/actions/cli-rust-setup',
								children: []
							},
							{
								name: 'determine-or-use-target-branch-and-get-last-released-image',
								path: '.github/actions/determine-or-use-target-branch-and-get-last-released-image',
								children: []
							},
							{
								name: 'docker-setup',
								path: '.github/actions/docker-setup',
								children: []
							},
							{
								name: 'e2e-test-determinator',
								path: '.github/actions/e2e-test-determinator',
								children: []
							},
							{
								name: 'file-change-determinator',
								path: '.github/actions/file-change-determinator',
								children: []
							},
							{
								name: 'fullnode-sync',
								path: '.github/actions/fullnode-sync',
								children: []
							},
							{
								name: 'general-lints',
								path: '.github/actions/general-lints',
								children: []
							},
							{
								name: 'get-latest-cli',
								path: '.github/actions/get-latest-cli',
								children: []
							},
							{
								name: 'get-latest-docker-image-tag',
								path: '.github/actions/get-latest-docker-image-tag',
								children: []
							},
							{
								name: 'install-grpcurl',
								path: '.github/actions/install-grpcurl',
								children: []
							},
							{
								name: 'lint-test-classifier',
								path: '.github/actions/lint-test-classifier',
								children: []
							},
							{
								name: 'move-prover-setup',
								path: '.github/actions/move-prover-setup',
								children: []
							},
							{
								name: 'nightly-test-summary',
								path: '.github/actions/nightly-test-summary',
								children: []
							},
							{
								name: 'python-setup',
								path: '.github/actions/python-setup',
								children: []
							},
							{
								name: 'release-aptos-node',
								path: '.github/actions/release-aptos-node',
								children: []
							},
							{
								name: 'run-faucet-tests',
								path: '.github/actions/run-faucet-tests',
								children: []
							},
							{
								name: 'run-rust-client-tests',
								path: '.github/actions/run-rust-client-tests',
								children: []
							},
							{
								name: 'rust-batch-encryption',
								path: '.github/actions/rust-batch-encryption',
								children: []
							},
							{
								name: 'rust-check-merge-base',
								path: '.github/actions/rust-check-merge-base',
								children: []
							},
							{
								name: 'rust-doc-tests',
								path: '.github/actions/rust-doc-tests',
								children: []
							},
							{
								name: 'rust-lints',
								path: '.github/actions/rust-lints',
								children: []
							},
							{
								name: 'rust-prebuilt-setup',
								path: '.github/actions/rust-prebuilt-setup',
								children: []
							},
							{
								name: 'rust-setup',
								path: '.github/actions/rust-setup',
								children: []
							},
							{
								name: 'rust-targeted-unit-tests',
								path: '.github/actions/rust-targeted-unit-tests',
								children: []
							},
							{
								name: 'rust-unit-tests',
								path: '.github/actions/rust-unit-tests',
								children: []
							},
							{
								name: 'test-target-determinator',
								path: '.github/actions/test-target-determinator',
								children: []
							},
							{
								name: 'wait-images-ci',
								path: '.github/actions/wait-images-ci',
								children: []
							}
						]
					},
					{
						name: 'ISSUE_TEMPLATE',
						path: '.github/ISSUE_TEMPLATE',
						children: []
					},
					{
						name: 'linters',
						path: '.github/linters',
						children: [
							{
								name: 'semgrep',
								path: '.github/linters/semgrep',
								children: []
							}
						]
					},
					{
						name: 'scripts',
						path: '.github/scripts',
						children: []
					},
					{
						name: 'ts-tasks',
						path: '.github/ts-tasks',
						children: []
					},
					{
						name: 'workflows',
						path: '.github/workflows',
						children: []
					}
				]
			},
			{
				name: 'api',
				path: 'api',
				crateNames: ['aptos-api'],
				children: [
					{
						name: 'doc',
						path: 'api/doc',
						children: []
					},
					{
						name: 'fuzzing',
						path: 'api/fuzzing',
						children: [
							{
								name: 'configs',
								path: 'api/fuzzing/configs',
								children: []
							}
						]
					},
					{
						name: 'goldens',
						path: 'api/goldens',
						children: []
					},
					{
						name: 'move-test-package',
						path: 'api/move-test-package',
						children: [
							{
								name: 'sources',
								path: 'api/move-test-package/sources',
								children: []
							}
						]
					},
					{
						name: 'openapi-spec-generator',
						path: 'api/openapi-spec-generator',
						crateNames: ['aptos-openapi-spec-generator'],
						children: [
							{
								name: 'src',
								path: 'api/openapi-spec-generator/src',
								children: []
							}
						]
					},
					{
						name: 'src',
						path: 'api/src',
						children: [
							{
								name: 'tests',
								path: 'api/src/tests',
								children: [
									{
										name: 'move',
										path: 'api/src/tests/move',
										children: [
											{
												name: 'pack_abi',
												path: 'api/src/tests/move/pack_abi',
												children: [
													{
														name: 'sources',
														path: 'api/src/tests/move/pack_abi/sources',
														children: []
													}
												]
											},
											{
												name: 'pack_counter',
												path: 'api/src/tests/move/pack_counter',
												children: [
													{
														name: 'sources',
														path: 'api/src/tests/move/pack_counter/sources',
														children: []
													}
												]
											},
											{
												name: 'pack_exceed_limit',
												path: 'api/src/tests/move/pack_exceed_limit',
												children: [
													{
														name: 'sources',
														path: 'api/src/tests/move/pack_exceed_limit/sources',
														children: []
													}
												]
											},
											{
												name: 'pack_function_values',
												path: 'api/src/tests/move/pack_function_values',
												children: [
													{
														name: 'sources',
														path: 'api/src/tests/move/pack_function_values/sources',
														children: []
													}
												]
											},
											{
												name: 'pack_function_values_with_struct',
												path: 'api/src/tests/move/pack_function_values_with_struct',
												children: [
													{
														name: 'sources',
														path: 'api/src/tests/move/pack_function_values_with_struct/sources',
														children: []
													}
												]
											},
											{
												name: 'pack_nested_values',
												path: 'api/src/tests/move/pack_nested_values',
												children: [
													{
														name: 'sources',
														path: 'api/src/tests/move/pack_nested_values/sources',
														children: []
													}
												]
											},
											{
												name: 'pack_rand',
												path: 'api/src/tests/move/pack_rand',
												children: [
													{
														name: 'sources',
														path: 'api/src/tests/move/pack_rand/sources',
														children: []
													}
												]
											},
											{
												name: 'pack_string_resource',
												path: 'api/src/tests/move/pack_string_resource',
												children: [
													{
														name: 'sources',
														path: 'api/src/tests/move/pack_string_resource/sources',
														children: []
													}
												]
											},
											{
												name: 'pack_token_objects',
												path: 'api/src/tests/move/pack_token_objects',
												children: [
													{
														name: 'sources',
														path: 'api/src/tests/move/pack_token_objects/sources',
														children: []
													}
												]
											},
											{
												name: 'pack_token_v1',
												path: 'api/src/tests/move/pack_token_v1',
												children: [
													{
														name: 'sources',
														path: 'api/src/tests/move/pack_token_v1/sources',
														children: []
													}
												]
											},
											{
												name: 'public_struct_enum_test',
												path: 'api/src/tests/move/public_struct_enum_test',
												children: [
													{
														name: 'sources',
														path: 'api/src/tests/move/public_struct_enum_test/sources',
														children: []
													}
												]
											},
											{
												name: 'test_option',
												path: 'api/src/tests/move/test_option',
												children: [
													{
														name: 'sources',
														path: 'api/src/tests/move/test_option/sources',
														children: []
													}
												]
											}
										]
									}
								]
							}
						]
					},
					{
						name: 'test-context',
						path: 'api/test-context',
						crateNames: ['aptos-api-test-context'],
						children: [
							{
								name: 'move',
								path: 'api/test-context/move',
								children: [
									{
										name: 'sources',
										path: 'api/test-context/move/sources',
										children: []
									}
								]
							},
							{
								name: 'src',
								path: 'api/test-context/src',
								children: []
							}
						]
					},
					{
						name: 'types',
						path: 'api/types',
						crateNames: ['aptos-api-types'],
						children: [
							{
								name: 'src',
								path: 'api/types/src',
								children: []
							}
						]
					}
				]
			},
			{
				name: 'aptos-move',
				path: 'aptos-move',
				children: [
					{
						name: 'aptos-abstract-gas-usage',
						path: 'aptos-move/aptos-abstract-gas-usage',
						crateNames: ['aptos-abstract-gas-usage'],
						children: [
							{
								name: 'src',
								path: 'aptos-move/aptos-abstract-gas-usage/src',
								children: []
							}
						]
					},
					{
						name: 'aptos-aggregator',
						path: 'aptos-move/aptos-aggregator',
						crateNames: ['aptos-aggregator'],
						children: [
							{
								name: 'src',
								path: 'aptos-move/aptos-aggregator/src',
								children: [
									{
										name: 'tests',
										path: 'aptos-move/aptos-aggregator/src/tests',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'aptos-debugger',
						path: 'aptos-move/aptos-debugger',
						crateNames: ['aptos-move-debugger', 'remote-gas-profiler'],
						children: [
							{
								name: 'src',
								path: 'aptos-move/aptos-debugger/src',
								children: [
									{
										name: 'bin',
										path: 'aptos-move/aptos-debugger/src/bin',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'aptos-e2e-comparison-testing',
						path: 'aptos-move/aptos-e2e-comparison-testing',
						crateNames: ['aptos-comparison-testing'],
						children: [
							{
								name: 'dump-format',
								path: 'aptos-move/aptos-e2e-comparison-testing/dump-format',
								crateNames: ['aptos-comparison-testing-dump-format'],
								children: [
									{
										name: 'src',
										path: 'aptos-move/aptos-e2e-comparison-testing/dump-format/src',
										children: []
									}
								]
							},
							{
								name: 'src',
								path: 'aptos-move/aptos-e2e-comparison-testing/src',
								children: []
							},
							{
								name: 'test-data-mainnet-10m-15',
								path: 'aptos-move/aptos-e2e-comparison-testing/test-data-mainnet-10m-15',
								children: [
									{
										name: 'rocks_txn_idx_db',
										path: 'aptos-move/aptos-e2e-comparison-testing/test-data-mainnet-10m-15/rocks_txn_idx_db',
										children: []
									},
									{
										name: 'state_data',
										path: 'aptos-move/aptos-e2e-comparison-testing/test-data-mainnet-10m-15/state_data',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'aptos-gas-algebra',
						path: 'aptos-move/aptos-gas-algebra',
						crateNames: ['aptos-gas-algebra'],
						children: [
							{
								name: 'src',
								path: 'aptos-move/aptos-gas-algebra/src',
								children: []
							}
						]
					},
					{
						name: 'aptos-gas-calibration',
						path: 'aptos-move/aptos-gas-calibration',
						crateNames: ['aptos-gas-calibration'],
						children: [
							{
								name: 'samples',
								path: 'aptos-move/aptos-gas-calibration/samples',
								children: [
									{
										name: 'empty',
										path: 'aptos-move/aptos-gas-calibration/samples/empty',
										children: [
											{
												name: 'sources',
												path: 'aptos-move/aptos-gas-calibration/samples/empty/sources',
												children: []
											}
										]
									}
								]
							},
							{
								name: 'samples_masm',
								path: 'aptos-move/aptos-gas-calibration/samples_masm',
								children: [
									{
										name: 'bootstrap',
										path: 'aptos-move/aptos-gas-calibration/samples_masm/bootstrap',
										children: []
									},
									{
										name: 'borrow',
										path: 'aptos-move/aptos-gas-calibration/samples_masm/borrow',
										children: []
									},
									{
										name: 'branch',
										path: 'aptos-move/aptos-gas-calibration/samples_masm/branch',
										children: []
									},
									{
										name: 'cast',
										path: 'aptos-move/aptos-gas-calibration/samples_masm/cast',
										children: []
									},
									{
										name: 'function',
										path: 'aptos-move/aptos-gas-calibration/samples_masm/function',
										children: []
									},
									{
										name: 'generics',
										path: 'aptos-move/aptos-gas-calibration/samples_masm/generics',
										children: []
									},
									{
										name: 'global-operations',
										path: 'aptos-move/aptos-gas-calibration/samples_masm/global-operations',
										children: []
									},
									{
										name: 'global-operations-generic',
										path: 'aptos-move/aptos-gas-calibration/samples_masm/global-operations-generic',
										children: []
									},
									{
										name: 'ld',
										path: 'aptos-move/aptos-gas-calibration/samples_masm/ld',
										children: []
									},
									{
										name: 'operations',
										path: 'aptos-move/aptos-gas-calibration/samples_masm/operations',
										children: []
									},
									{
										name: 'operations-bool',
										path: 'aptos-move/aptos-gas-calibration/samples_masm/operations-bool',
										children: []
									},
									{
										name: 'struct',
										path: 'aptos-move/aptos-gas-calibration/samples_masm/struct',
										children: []
									},
									{
										name: 'vector',
										path: 'aptos-move/aptos-gas-calibration/samples_masm/vector',
										children: []
									}
								]
							},
							{
								name: 'src',
								path: 'aptos-move/aptos-gas-calibration/src',
								children: []
							}
						]
					},
					{
						name: 'aptos-gas-meter',
						path: 'aptos-move/aptos-gas-meter',
						crateNames: ['aptos-gas-meter'],
						children: [
							{
								name: 'src',
								path: 'aptos-move/aptos-gas-meter/src',
								children: []
							}
						]
					},
					{
						name: 'aptos-gas-profiling',
						path: 'aptos-move/aptos-gas-profiling',
						crateNames: ['aptos-gas-profiling'],
						children: [
							{
								name: 'src',
								path: 'aptos-move/aptos-gas-profiling/src',
								children: []
							},
							{
								name: 'templates',
								path: 'aptos-move/aptos-gas-profiling/templates',
								children: []
							}
						]
					},
					{
						name: 'aptos-gas-schedule',
						path: 'aptos-move/aptos-gas-schedule',
						crateNames: ['aptos-gas-schedule'],
						children: [
							{
								name: 'src',
								path: 'aptos-move/aptos-gas-schedule/src',
								children: [
									{
										name: 'gas_schedule',
										path: 'aptos-move/aptos-gas-schedule/src/gas_schedule',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'aptos-gas-schedule-updator',
						path: 'aptos-move/aptos-gas-schedule-updator',
						crateNames: ['aptos-gas-schedule-updator'],
						children: [
							{
								name: 'src',
								path: 'aptos-move/aptos-gas-schedule-updator/src',
								children: []
							},
							{
								name: 'tests',
								path: 'aptos-move/aptos-gas-schedule-updator/tests',
								children: []
							}
						]
					},
					{
						name: 'aptos-governance-bundle',
						path: 'aptos-move/aptos-governance-bundle',
						crateNames: ['aptos-governance-bundle'],
						children: [
							{
								name: 'src',
								path: 'aptos-move/aptos-governance-bundle/src',
								children: []
							}
						]
					},
					{
						name: 'aptos-keyless-validation',
						path: 'aptos-move/aptos-keyless-validation',
						crateNames: ['aptos-keyless-validation'],
						children: [
							{
								name: 'src',
								path: 'aptos-move/aptos-keyless-validation/src',
								children: []
							}
						]
					},
					{
						name: 'aptos-memory-usage-tracker',
						path: 'aptos-move/aptos-memory-usage-tracker',
						crateNames: ['aptos-memory-usage-tracker'],
						children: [
							{
								name: 'src',
								path: 'aptos-move/aptos-memory-usage-tracker/src',
								children: []
							}
						]
					},
					{
						name: 'aptos-native-interface',
						path: 'aptos-move/aptos-native-interface',
						crateNames: ['aptos-native-interface'],
						children: [
							{
								name: 'src',
								path: 'aptos-move/aptos-native-interface/src',
								children: []
							}
						]
					},
					{
						name: 'aptos-release-builder',
						path: 'aptos-move/aptos-release-builder',
						crateNames: ['aptos-release-builder'],
						children: [
							{
								name: 'data',
								path: 'aptos-move/aptos-release-builder/data',
								children: [
									{
										name: 'example_output',
										path: 'aptos-move/aptos-release-builder/data/example_output',
										children: []
									},
									{
										name: 'example_proposals',
										path: 'aptos-move/aptos-release-builder/data/example_proposals',
										children: []
									},
									{
										name: 'example-release-with-randomness-framework',
										path: 'aptos-move/aptos-release-builder/data/example-release-with-randomness-framework',
										children: []
									},
									{
										name: 'proposals',
										path: 'aptos-move/aptos-release-builder/data/proposals',
										children: []
									}
								]
							},
							{
								name: 'src',
								path: 'aptos-move/aptos-release-builder/src',
								children: [
									{
										name: 'components',
										path: 'aptos-move/aptos-release-builder/src/components',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'aptos-release-tool',
						path: 'aptos-move/aptos-release-tool',
						crateNames: ['aptos-release-tool'],
						children: [
							{
								name: 'data',
								path: 'aptos-move/aptos-release-tool/data',
								children: []
							},
							{
								name: 'src',
								path: 'aptos-move/aptos-release-tool/src',
								children: [
									{
										name: 'commands',
										path: 'aptos-move/aptos-release-tool/src/commands',
										children: []
									}
								]
							},
							{
								name: 'tests',
								path: 'aptos-move/aptos-release-tool/tests',
								children: [
									{
										name: 'data',
										path: 'aptos-move/aptos-release-tool/tests/data',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'aptos-resource-viewer',
						path: 'aptos-move/aptos-resource-viewer',
						crateNames: ['aptos-resource-viewer'],
						children: [
							{
								name: 'src',
								path: 'aptos-move/aptos-resource-viewer/src',
								children: []
							}
						]
					},
					{
						name: 'aptos-sdk-builder',
						path: 'aptos-move/aptos-sdk-builder',
						crateNames: ['aptos-sdk-builder'],
						children: [
							{
								name: 'examples',
								path: 'aptos-move/aptos-sdk-builder/examples',
								children: [
									{
										name: 'golang',
										path: 'aptos-move/aptos-sdk-builder/examples/golang',
										children: []
									},
									{
										name: 'rust',
										path: 'aptos-move/aptos-sdk-builder/examples/rust',
										children: []
									}
								]
							},
							{
								name: 'src',
								path: 'aptos-move/aptos-sdk-builder/src',
								children: []
							},
							{
								name: 'tests',
								path: 'aptos-move/aptos-sdk-builder/tests',
								children: []
							}
						]
					},
					{
						name: 'aptos-transaction-benchmarks',
						path: 'aptos-move/aptos-transaction-benchmarks',
						crateNames: ['aptos-transaction-benchmarks', 'transaction_benches'],
						children: [
							{
								name: 'benches',
								path: 'aptos-move/aptos-transaction-benchmarks/benches',
								children: []
							},
							{
								name: 'src',
								path: 'aptos-move/aptos-transaction-benchmarks/src',
								children: []
							}
						]
					},
					{
						name: 'aptos-transaction-simulation',
						path: 'aptos-move/aptos-transaction-simulation',
						crateNames: ['aptos-transaction-simulation'],
						children: [
							{
								name: 'src',
								path: 'aptos-move/aptos-transaction-simulation/src',
								children: []
							}
						]
					},
					{
						name: 'aptos-transaction-simulation-session',
						path: 'aptos-move/aptos-transaction-simulation-session',
						crateNames: ['aptos-transaction-simulation-session'],
						children: [
							{
								name: 'examples',
								path: 'aptos-move/aptos-transaction-simulation-session/examples',
								children: []
							},
							{
								name: 'src',
								path: 'aptos-move/aptos-transaction-simulation-session/src',
								children: []
							},
							{
								name: 'tests',
								path: 'aptos-move/aptos-transaction-simulation-session/tests',
								children: []
							}
						]
					},
					{
						name: 'aptos-transactional-test-harness',
						path: 'aptos-move/aptos-transactional-test-harness',
						crateNames: ['aptos-transactional-test-harness', 'tests'],
						children: [
							{
								name: 'src',
								path: 'aptos-move/aptos-transactional-test-harness/src',
								children: []
							},
							{
								name: 'tests',
								path: 'aptos-move/aptos-transactional-test-harness/tests',
								children: [
									{
										name: 'aptos_test_harness',
										path: 'aptos-move/aptos-transactional-test-harness/tests/aptos_test_harness',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'aptos-validator-interface',
						path: 'aptos-move/aptos-validator-interface',
						crateNames: ['aptos-validator-interface'],
						children: [
							{
								name: 'src',
								path: 'aptos-move/aptos-validator-interface/src',
								children: []
							}
						]
					},
					{
						name: 'aptos-vm',
						path: 'aptos-move/aptos-vm',
						crateNames: ['aptos-vm'],
						children: [
							{
								name: 'src',
								path: 'aptos-move/aptos-vm/src',
								children: [
									{
										name: 'block_executor',
										path: 'aptos-move/aptos-vm/src/block_executor',
										children: []
									},
									{
										name: 'move_vm_ext',
										path: 'aptos-move/aptos-vm/src/move_vm_ext',
										children: [
											{
												name: 'session',
												path: 'aptos-move/aptos-vm/src/move_vm_ext/session',
												children: [
													{
														name: 'user_transaction_sessions',
														path: 'aptos-move/aptos-vm/src/move_vm_ext/session/user_transaction_sessions',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'sharded_block_executor',
										path: 'aptos-move/aptos-vm/src/sharded_block_executor',
										children: []
									},
									{
										name: 'validator_txns',
										path: 'aptos-move/aptos-vm/src/validator_txns',
										children: []
									},
									{
										name: 'verifier',
										path: 'aptos-move/aptos-vm/src/verifier',
										children: []
									}
								]
							},
							{
								name: 'tests',
								path: 'aptos-move/aptos-vm/tests',
								children: []
							}
						]
					},
					{
						name: 'aptos-vm-benchmarks',
						path: 'aptos-move/aptos-vm-benchmarks',
						crateNames: ['aptos-vm-benchmarks'],
						children: [
							{
								name: 'samples',
								path: 'aptos-move/aptos-vm-benchmarks/samples',
								children: [
									{
										name: 'add-numbers',
										path: 'aptos-move/aptos-vm-benchmarks/samples/add-numbers',
										children: [
											{
												name: 'sources',
												path: 'aptos-move/aptos-vm-benchmarks/samples/add-numbers/sources',
												children: []
											}
										]
									},
									{
										name: 'do-nothing',
										path: 'aptos-move/aptos-vm-benchmarks/samples/do-nothing',
										children: [
											{
												name: 'sources',
												path: 'aptos-move/aptos-vm-benchmarks/samples/do-nothing/sources',
												children: []
											}
										]
									}
								]
							},
							{
								name: 'src',
								path: 'aptos-move/aptos-vm-benchmarks/src',
								children: []
							}
						]
					},
					{
						name: 'aptos-vm-environment',
						path: 'aptos-move/aptos-vm-environment',
						crateNames: ['aptos-vm-environment'],
						children: [
							{
								name: 'src',
								path: 'aptos-move/aptos-vm-environment/src',
								children: []
							}
						]
					},
					{
						name: 'aptos-vm-logging',
						path: 'aptos-move/aptos-vm-logging',
						crateNames: ['aptos-vm-logging'],
						children: [
							{
								name: 'src',
								path: 'aptos-move/aptos-vm-logging/src',
								children: []
							}
						]
					},
					{
						name: 'aptos-vm-profiling',
						path: 'aptos-move/aptos-vm-profiling',
						crateNames: ['aptos-vm-profiling', 'main', 'run-move', 'run-aptos-p2p'],
						children: [
							{
								name: 'move',
								path: 'aptos-move/aptos-vm-profiling/move',
								children: [
									{
										name: 'bcs',
										path: 'aptos-move/aptos-vm-profiling/move/bcs',
										children: []
									},
									{
										name: 'call',
										path: 'aptos-move/aptos-vm-profiling/move/call',
										children: []
									},
									{
										name: 'eq',
										path: 'aptos-move/aptos-vm-profiling/move/eq',
										children: []
									},
									{
										name: 'global',
										path: 'aptos-move/aptos-vm-profiling/move/global',
										children: []
									},
									{
										name: 'hash',
										path: 'aptos-move/aptos-vm-profiling/move/hash',
										children: []
									},
									{
										name: 'ld_const',
										path: 'aptos-move/aptos-vm-profiling/move/ld_const',
										children: []
									},
									{
										name: 'struct',
										path: 'aptos-move/aptos-vm-profiling/move/struct',
										children: []
									},
									{
										name: 'subst_ty',
										path: 'aptos-move/aptos-vm-profiling/move/subst_ty',
										children: []
									},
									{
										name: 'table',
										path: 'aptos-move/aptos-vm-profiling/move/table',
										children: []
									},
									{
										name: 'vector',
										path: 'aptos-move/aptos-vm-profiling/move/vector',
										children: []
									}
								]
							},
							{
								name: 'src',
								path: 'aptos-move/aptos-vm-profiling/src',
								children: [
									{
										name: 'bins',
										path: 'aptos-move/aptos-vm-profiling/src/bins',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'aptos-vm-types',
						path: 'aptos-move/aptos-vm-types',
						crateNames: ['aptos-vm-types'],
						children: [
							{
								name: 'src',
								path: 'aptos-move/aptos-vm-types/src',
								children: [
									{
										name: 'module_and_script_storage',
										path: 'aptos-move/aptos-vm-types/src/module_and_script_storage',
										children: []
									},
									{
										name: 'storage',
										path: 'aptos-move/aptos-vm-types/src/storage',
										children: []
									},
									{
										name: 'tests',
										path: 'aptos-move/aptos-vm-types/src/tests',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'aptos-workspace-server',
						path: 'aptos-move/aptos-workspace-server',
						crateNames: ['aptos-workspace-server'],
						children: [
							{
								name: 'src',
								path: 'aptos-move/aptos-workspace-server/src',
								children: [
									{
										name: 'services',
										path: 'aptos-move/aptos-workspace-server/src/services',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'block-executor',
						path: 'aptos-move/block-executor',
						crateNames: ['aptos-block-executor', 'scheduler_benches'],
						children: [
							{
								name: '.cargo',
								path: 'aptos-move/block-executor/.cargo',
								children: []
							},
							{
								name: 'benches',
								path: 'aptos-move/block-executor/benches',
								children: []
							},
							{
								name: 'src',
								path: 'aptos-move/block-executor/src',
								children: [
									{
										name: 'combinatorial_tests',
										path: 'aptos-move/block-executor/src/combinatorial_tests',
										children: []
									},
									{
										name: 'mono_move',
										path: 'aptos-move/block-executor/src/mono_move',
										children: []
									},
									{
										name: 'txn_provider',
										path: 'aptos-move/block-executor/src/txn_provider',
										children: []
									},
									{
										name: 'unit_tests',
										path: 'aptos-move/block-executor/src/unit_tests',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'cli',
						path: 'aptos-move/cli',
						crateNames: ['aptos-move-cli', 'move'],
						children: [
							{
								name: 'src',
								path: 'aptos-move/cli/src',
								children: [
									{
										name: 'aptos_dep_example',
										path: 'aptos-move/cli/src/aptos_dep_example',
										children: [
											{
												name: 'pack1',
												path: 'aptos-move/cli/src/aptos_dep_example/pack1',
												children: [
													{
														name: 'sources',
														path: 'aptos-move/cli/src/aptos_dep_example/pack1/sources',
														children: []
													}
												]
											},
											{
												name: 'pack2',
												path: 'aptos-move/cli/src/aptos_dep_example/pack2',
												children: [
													{
														name: 'sources',
														path: 'aptos-move/cli/src/aptos_dep_example/pack2/sources',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'exchange',
										path: 'aptos-move/cli/src/exchange',
										children: []
									},
									{
										name: 'tests',
										path: 'aptos-move/cli/src/tests',
										children: [
											{
												name: 'build_publish_payload',
												path: 'aptos-move/cli/src/tests/build_publish_payload',
												children: []
											},
											{
												name: 'clean',
												path: 'aptos-move/cli/src/tests/clean',
												children: []
											},
											{
												name: 'common',
												path: 'aptos-move/cli/src/tests/common',
												children: []
											},
											{
												name: 'compile',
												path: 'aptos-move/cli/src/tests/compile',
												children: []
											},
											{
												name: 'compile_script',
												path: 'aptos-move/cli/src/tests/compile_script',
												children: []
											},
											{
												name: 'decompile',
												path: 'aptos-move/cli/src/tests/decompile',
												children: []
											},
											{
												name: 'disassemble',
												path: 'aptos-move/cli/src/tests/disassemble',
												children: []
											},
											{
												name: 'document',
												path: 'aptos-move/cli/src/tests/document',
												children: []
											},
											{
												name: 'fmt_cmd',
												path: 'aptos-move/cli/src/tests/fmt_cmd',
												children: []
											},
											{
												name: 'init',
												path: 'aptos-move/cli/src/tests/init',
												children: []
											},
											{
												name: 'lint',
												path: 'aptos-move/cli/src/tests/lint',
												children: []
											},
											{
												name: 'prove',
												path: 'aptos-move/cli/src/tests/prove',
												children: []
											},
											{
												name: 'publish',
												path: 'aptos-move/cli/src/tests/publish',
												children: []
											},
											{
												name: 'show',
												path: 'aptos-move/cli/src/tests/show',
												children: []
											},
											{
												name: 'test_cmd',
												path: 'aptos-move/cli/src/tests/test_cmd',
												children: []
											},
											{
												name: 'view',
												path: 'aptos-move/cli/src/tests/view',
												children: []
											}
										]
									}
								]
							}
						]
					},
					{
						name: 'e2e-benchmark',
						path: 'aptos-move/e2e-benchmark',
						crateNames: ['aptos-move-e2e-benchmark'],
						children: [
							{
								name: 'data',
								path: 'aptos-move/e2e-benchmark/data',
								children: []
							},
							{
								name: 'src',
								path: 'aptos-move/e2e-benchmark/src',
								children: [
									{
										name: 'bin',
										path: 'aptos-move/e2e-benchmark/src/bin',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'e2e-move-test-harness',
						path: 'aptos-move/e2e-move-test-harness',
						crateNames: ['aptos-move-e2e-test-harness'],
						children: [
							{
								name: 'src',
								path: 'aptos-move/e2e-move-test-harness/src',
								children: []
							}
						]
					},
					{
						name: 'e2e-move-tests',
						path: 'aptos-move/e2e-move-tests',
						crateNames: ['e2e-move-tests'],
						children: [
							{
								name: 'proptest-regressions',
								path: 'aptos-move/e2e-move-tests/proptest-regressions',
								children: [
									{
										name: 'tests',
										path: 'aptos-move/e2e-move-tests/proptest-regressions/tests',
										children: []
									}
								]
							},
							{
								name: 'src',
								path: 'aptos-move/e2e-move-tests/src',
								children: [
									{
										name: 'tests',
										path: 'aptos-move/e2e-move-tests/src/tests',
										children: [
											{
												name: 'aggregator_v2.data',
												path: 'aptos-move/e2e-move-tests/src/tests/aggregator_v2.data',
												children: [
													{
														name: 'function_values',
														path: 'aptos-move/e2e-move-tests/src/tests/aggregator_v2.data/function_values',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/aggregator_v2.data/function_values/sources',
																children: []
															}
														]
													},
													{
														name: 'pack',
														path: 'aptos-move/e2e-move-tests/src/tests/aggregator_v2.data/pack',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/aggregator_v2.data/pack/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'aggregator.data',
												path: 'aptos-move/e2e-move-tests/src/tests/aggregator.data',
												children: [
													{
														name: 'pack',
														path: 'aptos-move/e2e-move-tests/src/tests/aggregator.data/pack',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/aggregator.data/pack/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'any.data',
												path: 'aptos-move/e2e-move-tests/src/tests/any.data',
												children: [
													{
														name: 'pack',
														path: 'aptos-move/e2e-move-tests/src/tests/any.data/pack',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/any.data/pack/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'bcs.data',
												path: 'aptos-move/e2e-move-tests/src/tests/bcs.data',
												children: [
													{
														name: 'function-values',
														path: 'aptos-move/e2e-move-tests/src/tests/bcs.data/function-values',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/bcs.data/function-values/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'chain_id.data',
												path: 'aptos-move/e2e-move-tests/src/tests/chain_id.data',
												children: [
													{
														name: 'pack',
														path: 'aptos-move/e2e-move-tests/src/tests/chain_id.data/pack',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/chain_id.data/pack/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'cmp_generic.data',
												path: 'aptos-move/e2e-move-tests/src/tests/cmp_generic.data',
												children: [
													{
														name: 'pack',
														path: 'aptos-move/e2e-move-tests/src/tests/cmp_generic.data/pack',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/cmp_generic.data/pack/sources',
																children: []
															}
														]
													},
													{
														name: 'script',
														path: 'aptos-move/e2e-move-tests/src/tests/cmp_generic.data/script',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/cmp_generic.data/script/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'code_publishing.data',
												path: 'aptos-move/e2e-move-tests/src/tests/code_publishing.data',
												children: [
													{
														name: 'pack_compat_first_not_second',
														path: 'aptos-move/e2e-move-tests/src/tests/code_publishing.data/pack_compat_first_not_second',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/code_publishing.data/pack_compat_first_not_second/sources',
																children: []
															}
														]
													},
													{
														name: 'pack_init_module_code_publish',
														path: 'aptos-move/e2e-move-tests/src/tests/code_publishing.data/pack_init_module_code_publish',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/code_publishing.data/pack_init_module_code_publish/sources',
																children: []
															}
														]
													},
													{
														name: 'pack_init_module_failed',
														path: 'aptos-move/e2e-move-tests/src/tests/code_publishing.data/pack_init_module_failed',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/code_publishing.data/pack_init_module_failed/sources',
																children: []
															}
														]
													},
													{
														name: 'pack_init_module_second_attempt',
														path: 'aptos-move/e2e-move-tests/src/tests/code_publishing.data/pack_init_module_second_attempt',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/code_publishing.data/pack_init_module_second_attempt/sources',
																children: []
															}
														]
													},
													{
														name: 'pack_initial',
														path: 'aptos-move/e2e-move-tests/src/tests/code_publishing.data/pack_initial',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/code_publishing.data/pack_initial/sources',
																children: []
															}
														]
													},
													{
														name: 'pack_initial_arbitrary',
														path: 'aptos-move/e2e-move-tests/src/tests/code_publishing.data/pack_initial_arbitrary',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/code_publishing.data/pack_initial_arbitrary/sources',
																children: []
															}
														]
													},
													{
														name: 'pack_initial_immutable',
														path: 'aptos-move/e2e-move-tests/src/tests/code_publishing.data/pack_initial_immutable',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/code_publishing.data/pack_initial_immutable/sources',
																children: []
															}
														]
													},
													{
														name: 'pack_large',
														path: 'aptos-move/e2e-move-tests/src/tests/code_publishing.data/pack_large',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/code_publishing.data/pack_large/sources',
																children: []
															}
														]
													},
													{
														name: 'pack_large_upgrade',
														path: 'aptos-move/e2e-move-tests/src/tests/code_publishing.data/pack_large_upgrade',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/code_publishing.data/pack_large_upgrade/sources',
																children: []
															}
														]
													},
													{
														name: 'pack_native',
														path: 'aptos-move/e2e-move-tests/src/tests/code_publishing.data/pack_native',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/code_publishing.data/pack_native/sources',
																children: []
															}
														]
													},
													{
														name: 'pack_native_entry',
														path: 'aptos-move/e2e-move-tests/src/tests/code_publishing.data/pack_native_entry',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/code_publishing.data/pack_native_entry/sources',
																children: []
															}
														]
													},
													{
														name: 'pack_native_system',
														path: 'aptos-move/e2e-move-tests/src/tests/code_publishing.data/pack_native_system',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/code_publishing.data/pack_native_system/sources',
																children: []
															}
														]
													},
													{
														name: 'pack_native_system_entry',
														path: 'aptos-move/e2e-move-tests/src/tests/code_publishing.data/pack_native_system_entry',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/code_publishing.data/pack_native_system_entry/sources',
																children: []
															}
														]
													},
													{
														name: 'pack_other_name',
														path: 'aptos-move/e2e-move-tests/src/tests/code_publishing.data/pack_other_name',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/code_publishing.data/pack_other_name/sources',
																children: []
															}
														]
													},
													{
														name: 'pack_stdlib',
														path: 'aptos-move/e2e-move-tests/src/tests/code_publishing.data/pack_stdlib',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/code_publishing.data/pack_stdlib/sources',
																children: [
																	{
																		name: 'configs',
																		path: 'aptos-move/e2e-move-tests/src/tests/code_publishing.data/pack_stdlib/sources/configs',
																		children: []
																	}
																]
															}
														]
													},
													{
														name: 'pack_stdlib_incompat',
														path: 'aptos-move/e2e-move-tests/src/tests/code_publishing.data/pack_stdlib_incompat',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/code_publishing.data/pack_stdlib_incompat/sources',
																children: [
																	{
																		name: 'configs',
																		path: 'aptos-move/e2e-move-tests/src/tests/code_publishing.data/pack_stdlib_incompat/sources/configs',
																		children: []
																	}
																]
															}
														]
													},
													{
														name: 'pack_upgrade_compat',
														path: 'aptos-move/e2e-move-tests/src/tests/code_publishing.data/pack_upgrade_compat',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/code_publishing.data/pack_upgrade_compat/sources',
																children: []
															}
														]
													},
													{
														name: 'pack_upgrade_incompat',
														path: 'aptos-move/e2e-move-tests/src/tests/code_publishing.data/pack_upgrade_incompat',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/code_publishing.data/pack_upgrade_incompat/sources',
																children: []
															}
														]
													},
													{
														name: 'pack_upgrade_incompat_arbitrary',
														path: 'aptos-move/e2e-move-tests/src/tests/code_publishing.data/pack_upgrade_incompat_arbitrary',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/code_publishing.data/pack_upgrade_incompat_arbitrary/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'common.data',
												path: 'aptos-move/e2e-move-tests/src/tests/common.data',
												children: [
													{
														name: 'do_nothing',
														path: 'aptos-move/e2e-move-tests/src/tests/common.data/do_nothing',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/common.data/do_nothing/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'constructor_args.data',
												path: 'aptos-move/e2e-move-tests/src/tests/constructor_args.data',
												children: [
													{
														name: 'pack',
														path: 'aptos-move/e2e-move-tests/src/tests/constructor_args.data/pack',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/constructor_args.data/pack/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'cryptoalgebra.data',
												path: 'aptos-move/e2e-move-tests/src/tests/cryptoalgebra.data',
												children: [
													{
														name: 'p',
														path: 'aptos-move/e2e-move-tests/src/tests/cryptoalgebra.data/p',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/cryptoalgebra.data/p/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'dependencies.data',
												path: 'aptos-move/e2e-move-tests/src/tests/dependencies.data',
												children: [
													{
														name: 'p1',
														path: 'aptos-move/e2e-move-tests/src/tests/dependencies.data/p1',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/dependencies.data/p1/sources',
																children: []
															}
														]
													},
													{
														name: 'p2',
														path: 'aptos-move/e2e-move-tests/src/tests/dependencies.data/p2',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/dependencies.data/p2/sources',
																children: []
															}
														]
													},
													{
														name: 'p3',
														path: 'aptos-move/e2e-move-tests/src/tests/dependencies.data/p3',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/dependencies.data/p3/sources',
																children: []
															}
														]
													},
													{
														name: 'p4',
														path: 'aptos-move/e2e-move-tests/src/tests/dependencies.data/p4',
														children: [
															{
																name: 'scripts',
																path: 'aptos-move/e2e-move-tests/src/tests/dependencies.data/p4/scripts',
																children: []
															},
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/dependencies.data/p4/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'error_map.data',
												path: 'aptos-move/e2e-move-tests/src/tests/error_map.data',
												children: [
													{
														name: 'pack',
														path: 'aptos-move/e2e-move-tests/src/tests/error_map.data/pack',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/error_map.data/pack/sources',
																children: []
															}
														]
													},
													{
														name: 'pack_assert',
														path: 'aptos-move/e2e-move-tests/src/tests/error_map.data/pack_assert',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/error_map.data/pack_assert/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'federated_keyless_init_config.data',
												path: 'aptos-move/e2e-move-tests/src/tests/federated_keyless_init_config.data',
												children: [
													{
														name: 'pack',
														path: 'aptos-move/e2e-move-tests/src/tests/federated_keyless_init_config.data/pack',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/federated_keyless_init_config.data/pack/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'friends.data',
												path: 'aptos-move/e2e-move-tests/src/tests/friends.data',
												children: [
													{
														name: 'p1',
														path: 'aptos-move/e2e-move-tests/src/tests/friends.data/p1',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/friends.data/p1/sources',
																children: []
															}
														]
													},
													{
														name: 'p2',
														path: 'aptos-move/e2e-move-tests/src/tests/friends.data/p2',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/friends.data/p2/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'gas_bench_public_struct.data',
												path: 'aptos-move/e2e-move-tests/src/tests/gas_bench_public_struct.data',
												children: [
													{
														name: 'pack',
														path: 'aptos-move/e2e-move-tests/src/tests/gas_bench_public_struct.data/pack',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/gas_bench_public_struct.data/pack/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'gas_profiling.data',
												path: 'aptos-move/e2e-move-tests/src/tests/gas_profiling.data',
												children: [
													{
														name: 'pack',
														path: 'aptos-move/e2e-move-tests/src/tests/gas_profiling.data/pack',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/gas_profiling.data/pack/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'hot_state.data',
												path: 'aptos-move/e2e-move-tests/src/tests/hot_state.data',
												children: [
													{
														name: 'pack',
														path: 'aptos-move/e2e-move-tests/src/tests/hot_state.data/pack',
														children: [
															{
																name: 'scripts',
																path: 'aptos-move/e2e-move-tests/src/tests/hot_state.data/pack/scripts',
																children: []
															},
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/hot_state.data/pack/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'infinite_loop.data',
												path: 'aptos-move/e2e-move-tests/src/tests/infinite_loop.data',
												children: [
													{
														name: 'empty_loop',
														path: 'aptos-move/e2e-move-tests/src/tests/infinite_loop.data/empty_loop',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/infinite_loop.data/empty_loop/sources',
																children: []
															}
														]
													},
													{
														name: 'empty_loop_script',
														path: 'aptos-move/e2e-move-tests/src/tests/infinite_loop.data/empty_loop_script',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/infinite_loop.data/empty_loop_script/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'init_module.data',
												path: 'aptos-move/e2e-move-tests/src/tests/init_module.data',
												children: [
													{
														name: 'many_arguments',
														path: 'aptos-move/e2e-move-tests/src/tests/init_module.data/many_arguments',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/init_module.data/many_arguments/sources',
																children: []
															}
														]
													},
													{
														name: 'no_arguments',
														path: 'aptos-move/e2e-move-tests/src/tests/init_module.data/no_arguments',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/init_module.data/no_arguments/sources',
																children: []
															}
														]
													},
													{
														name: 'non_private',
														path: 'aptos-move/e2e-move-tests/src/tests/init_module.data/non_private',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/init_module.data/non_private/sources',
																children: []
															}
														]
													},
													{
														name: 'pack',
														path: 'aptos-move/e2e-move-tests/src/tests/init_module.data/pack',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/init_module.data/pack/sources',
																children: []
															}
														]
													},
													{
														name: 'pack_initial',
														path: 'aptos-move/e2e-move-tests/src/tests/init_module.data/pack_initial',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/init_module.data/pack_initial/sources',
																children: []
															}
														]
													},
													{
														name: 'returns_values',
														path: 'aptos-move/e2e-move-tests/src/tests/init_module.data/returns_values',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/init_module.data/returns_values/sources',
																children: []
															}
														]
													},
													{
														name: 'type_arguments',
														path: 'aptos-move/e2e-move-tests/src/tests/init_module.data/type_arguments',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/init_module.data/type_arguments/sources',
																children: []
															}
														]
													},
													{
														name: 'wrong_arguments',
														path: 'aptos-move/e2e-move-tests/src/tests/init_module.data/wrong_arguments',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/init_module.data/wrong_arguments/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'keyless_new_vk.data',
												path: 'aptos-move/e2e-move-tests/src/tests/keyless_new_vk.data',
												children: [
													{
														name: 'pack',
														path: 'aptos-move/e2e-move-tests/src/tests/keyless_new_vk.data/pack',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/keyless_new_vk.data/pack/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'keyless_setup.data',
												path: 'aptos-move/e2e-move-tests/src/tests/keyless_setup.data',
												children: [
													{
														name: 'pack',
														path: 'aptos-move/e2e-move-tests/src/tests/keyless_setup.data/pack',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/keyless_setup.data/pack/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'large_package_publishing.data',
												path: 'aptos-move/e2e-move-tests/src/tests/large_package_publishing.data',
												children: [
													{
														name: 'large_pack_upgrade_incompat',
														path: 'aptos-move/e2e-move-tests/src/tests/large_package_publishing.data/large_pack_upgrade_incompat',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/large_package_publishing.data/large_pack_upgrade_incompat/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'layout_caches.data',
												path: 'aptos-move/e2e-move-tests/src/tests/layout_caches.data',
												children: [
													{
														name: 'p1',
														path: 'aptos-move/e2e-move-tests/src/tests/layout_caches.data/p1',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/layout_caches.data/p1/sources',
																children: []
															}
														]
													},
													{
														name: 'p2',
														path: 'aptos-move/e2e-move-tests/src/tests/layout_caches.data/p2',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/layout_caches.data/p2/sources',
																children: []
															}
														]
													},
													{
														name: 'p3',
														path: 'aptos-move/e2e-move-tests/src/tests/layout_caches.data/p3',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/layout_caches.data/p3/sources',
																children: []
															}
														]
													},
													{
														name: 'p3_upgraded',
														path: 'aptos-move/e2e-move-tests/src/tests/layout_caches.data/p3_upgraded',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/layout_caches.data/p3_upgraded/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'macros.data',
												path: 'aptos-move/e2e-move-tests/src/tests/macros.data',
												children: [
													{
														name: 'pack',
														path: 'aptos-move/e2e-move-tests/src/tests/macros.data/pack',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/macros.data/pack/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'max_loop_depth.data',
												path: 'aptos-move/e2e-move-tests/src/tests/max_loop_depth.data',
												children: [
													{
														name: 'pack-bad',
														path: 'aptos-move/e2e-move-tests/src/tests/max_loop_depth.data/pack-bad',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/max_loop_depth.data/pack-bad/sources',
																children: []
															}
														]
													},
													{
														name: 'pack-good',
														path: 'aptos-move/e2e-move-tests/src/tests/max_loop_depth.data/pack-good',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/max_loop_depth.data/pack-good/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'memory_quota.data',
												path: 'aptos-move/e2e-move-tests/src/tests/memory_quota.data',
												children: [
													{
														name: 'clone_vec',
														path: 'aptos-move/e2e-move-tests/src/tests/memory_quota.data/clone_vec',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/memory_quota.data/clone_vec/sources',
																children: []
															}
														]
													},
													{
														name: 'nested_struct',
														path: 'aptos-move/e2e-move-tests/src/tests/memory_quota.data/nested_struct',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/memory_quota.data/nested_struct/sources',
																children: []
															}
														]
													},
													{
														name: 'table_and_vec',
														path: 'aptos-move/e2e-move-tests/src/tests/memory_quota.data/table_and_vec',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/memory_quota.data/table_and_vec/sources',
																children: []
															}
														]
													},
													{
														name: 'vec_push_u128',
														path: 'aptos-move/e2e-move-tests/src/tests/memory_quota.data/vec_push_u128',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/memory_quota.data/vec_push_u128/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'native_collateral.data',
												path: 'aptos-move/e2e-move-tests/src/tests/native_collateral.data',
												children: [
													{
														name: 'pack',
														path: 'aptos-move/e2e-move-tests/src/tests/native_collateral.data/pack',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/native_collateral.data/pack/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'object_code_deployment.data',
												path: 'aptos-move/e2e-move-tests/src/tests/object_code_deployment.data',
												children: [
													{
														name: 'pack_immutable_deps',
														path: 'aptos-move/e2e-move-tests/src/tests/object_code_deployment.data/pack_immutable_deps',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/object_code_deployment.data/pack_immutable_deps/sources',
																children: []
															}
														]
													},
													{
														name: 'pack_initial',
														path: 'aptos-move/e2e-move-tests/src/tests/object_code_deployment.data/pack_initial',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/object_code_deployment.data/pack_initial/sources',
																children: []
															}
														]
													},
													{
														name: 'pack_initial_immutable',
														path: 'aptos-move/e2e-move-tests/src/tests/object_code_deployment.data/pack_initial_immutable',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/object_code_deployment.data/pack_initial_immutable/sources',
																children: []
															}
														]
													},
													{
														name: 'pack_mutable_deps',
														path: 'aptos-move/e2e-move-tests/src/tests/object_code_deployment.data/pack_mutable_deps',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/object_code_deployment.data/pack_mutable_deps/sources',
																children: []
															}
														]
													},
													{
														name: 'pack_other_name',
														path: 'aptos-move/e2e-move-tests/src/tests/object_code_deployment.data/pack_other_name',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/object_code_deployment.data/pack_other_name/sources',
																children: []
															}
														]
													},
													{
														name: 'pack_upgrade_compat',
														path: 'aptos-move/e2e-move-tests/src/tests/object_code_deployment.data/pack_upgrade_compat',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/object_code_deployment.data/pack_upgrade_compat/sources',
																children: []
															}
														]
													},
													{
														name: 'pack_upgrade_incompat',
														path: 'aptos-move/e2e-move-tests/src/tests/object_code_deployment.data/pack_upgrade_incompat',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/object_code_deployment.data/pack_upgrade_incompat/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'paranoid_type_check_cost.data',
												path: 'aptos-move/e2e-move-tests/src/tests/paranoid_type_check_cost.data',
												children: [
													{
														name: 'pack',
														path: 'aptos-move/e2e-move-tests/src/tests/paranoid_type_check_cost.data/pack',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/paranoid_type_check_cost.data/pack/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'paranoid_type_check_scaling.data',
												path: 'aptos-move/e2e-move-tests/src/tests/paranoid_type_check_scaling.data',
												children: [
													{
														name: 'pack',
														path: 'aptos-move/e2e-move-tests/src/tests/paranoid_type_check_scaling.data/pack',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/paranoid_type_check_scaling.data/pack/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'per_category_gas_limits.data',
												path: 'aptos-move/e2e-move-tests/src/tests/per_category_gas_limits.data',
												children: [
													{
														name: 'test',
														path: 'aptos-move/e2e-move-tests/src/tests/per_category_gas_limits.data/test',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/per_category_gas_limits.data/test/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'public_enum.data',
												path: 'aptos-move/e2e-move-tests/src/tests/public_enum.data',
												children: [
													{
														name: 'ops',
														path: 'aptos-move/e2e-move-tests/src/tests/public_enum.data/ops',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/public_enum.data/ops/sources',
																children: []
															}
														]
													},
													{
														name: 'test_package',
														path: 'aptos-move/e2e-move-tests/src/tests/public_enum.data/test_package',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/public_enum.data/test_package/sources',
																children: []
															}
														]
													},
													{
														name: 'upgraded_test_package',
														path: 'aptos-move/e2e-move-tests/src/tests/public_enum.data/upgraded_test_package',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/public_enum.data/upgraded_test_package/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'public_struct_args.data',
												path: 'aptos-move/e2e-move-tests/src/tests/public_struct_args.data',
												children: [
													{
														name: 'negative_generic_private',
														path: 'aptos-move/e2e-move-tests/src/tests/public_struct_args.data/negative_generic_private',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/public_struct_args.data/negative_generic_private/sources',
																children: []
															}
														]
													},
													{
														name: 'negative_key',
														path: 'aptos-move/e2e-move-tests/src/tests/public_struct_args.data/negative_key',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/public_struct_args.data/negative_key/sources',
																children: []
															}
														]
													},
													{
														name: 'negative_nocopy',
														path: 'aptos-move/e2e-move-tests/src/tests/public_struct_args.data/negative_nocopy',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/public_struct_args.data/negative_nocopy/sources',
																children: []
															}
														]
													},
													{
														name: 'negative_phantom_option',
														path: 'aptos-move/e2e-move-tests/src/tests/public_struct_args.data/negative_phantom_option',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/public_struct_args.data/negative_phantom_option/sources',
																children: []
															}
														]
													},
													{
														name: 'negative_private',
														path: 'aptos-move/e2e-move-tests/src/tests/public_struct_args.data/negative_private',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/public_struct_args.data/negative_private/sources',
																children: []
															}
														]
													},
													{
														name: 'option_in_wrapper',
														path: 'aptos-move/e2e-move-tests/src/tests/public_struct_args.data/option_in_wrapper',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/public_struct_args.data/option_in_wrapper/sources',
																children: []
															}
														]
													},
													{
														name: 'option_private_type',
														path: 'aptos-move/e2e-move-tests/src/tests/public_struct_args.data/option_private_type',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/public_struct_args.data/option_private_type/sources',
																children: []
															}
														]
													},
													{
														name: 'pack',
														path: 'aptos-move/e2e-move-tests/src/tests/public_struct_args.data/pack',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/public_struct_args.data/pack/sources',
																children: []
															}
														]
													},
													{
														name: 'pair_type_params',
														path: 'aptos-move/e2e-move-tests/src/tests/public_struct_args.data/pair_type_params',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/public_struct_args.data/pair_type_params/sources',
																children: []
															}
														]
													},
													{
														name: 'phantom_validation',
														path: 'aptos-move/e2e-move-tests/src/tests/public_struct_args.data/phantom_validation',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/public_struct_args.data/phantom_validation/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'randomness_unsafe_public_entry.data',
												path: 'aptos-move/e2e-move-tests/src/tests/randomness_unsafe_public_entry.data',
												children: [
													{
														name: 'pack',
														path: 'aptos-move/e2e-move-tests/src/tests/randomness_unsafe_public_entry.data/pack',
														children: [
															{
																name: 'scripts',
																path: 'aptos-move/e2e-move-tests/src/tests/randomness_unsafe_public_entry.data/pack/scripts',
																children: []
															},
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/randomness_unsafe_public_entry.data/pack/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'randomness_unsafe_public.data',
												path: 'aptos-move/e2e-move-tests/src/tests/randomness_unsafe_public.data',
												children: [
													{
														name: 'pack',
														path: 'aptos-move/e2e-move-tests/src/tests/randomness_unsafe_public.data/pack',
														children: [
															{
																name: 'scripts',
																path: 'aptos-move/e2e-move-tests/src/tests/randomness_unsafe_public.data/pack/scripts',
																children: []
															},
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/randomness_unsafe_public.data/pack/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'randomness.data',
												path: 'aptos-move/e2e-move-tests/src/tests/randomness.data',
												children: [
													{
														name: 'invalid_pack_non_entry',
														path: 'aptos-move/e2e-move-tests/src/tests/randomness.data/invalid_pack_non_entry',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/randomness.data/invalid_pack_non_entry/sources',
																children: []
															}
														]
													},
													{
														name: 'invalid_pack_public_entry',
														path: 'aptos-move/e2e-move-tests/src/tests/randomness.data/invalid_pack_public_entry',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/randomness.data/invalid_pack_public_entry/sources',
																children: []
															}
														]
													},
													{
														name: 'pack',
														path: 'aptos-move/e2e-move-tests/src/tests/randomness.data/pack',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/randomness.data/pack/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'remote_state.data',
												path: 'aptos-move/e2e-move-tests/src/tests/remote_state.data',
												children: [
													{
														name: 'test_package',
														path: 'aptos-move/e2e-move-tests/src/tests/remote_state.data/test_package',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/remote_state.data/test_package/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'resource_groups.data',
												path: 'aptos-move/e2e-move-tests/src/tests/resource_groups.data',
												children: [
													{
														name: 'pack',
														path: 'aptos-move/e2e-move-tests/src/tests/resource_groups.data/pack',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/resource_groups.data/pack/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'script_with_object_param.data',
												path: 'aptos-move/e2e-move-tests/src/tests/script_with_object_param.data',
												children: [
													{
														name: 'pack',
														path: 'aptos-move/e2e-move-tests/src/tests/script_with_object_param.data/pack',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/script_with_object_param.data/pack/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'script_with_signer.data',
												path: 'aptos-move/e2e-move-tests/src/tests/script_with_signer.data',
												children: [
													{
														name: 'pack',
														path: 'aptos-move/e2e-move-tests/src/tests/script_with_signer.data/pack',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/script_with_signer.data/pack/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'script_with_ty_param.data',
												path: 'aptos-move/e2e-move-tests/src/tests/script_with_ty_param.data',
												children: [
													{
														name: 'pack',
														path: 'aptos-move/e2e-move-tests/src/tests/script_with_ty_param.data/pack',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/script_with_ty_param.data/pack/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'session.data',
												path: 'aptos-move/e2e-move-tests/src/tests/session.data',
												children: [
													{
														name: 'pack',
														path: 'aptos-move/e2e-move-tests/src/tests/session.data/pack',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/session.data/pack/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'smart_data_structures.data',
												path: 'aptos-move/e2e-move-tests/src/tests/smart_data_structures.data',
												children: [
													{
														name: 'sources',
														path: 'aptos-move/e2e-move-tests/src/tests/smart_data_structures.data/sources',
														children: []
													}
												]
											},
											{
												name: 'stake.data',
												path: 'aptos-move/e2e-move-tests/src/tests/stake.data',
												children: [
													{
														name: 'update_rewards_config',
														path: 'aptos-move/e2e-move-tests/src/tests/stake.data/update_rewards_config',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/stake.data/update_rewards_config/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'storage_refund.data',
												path: 'aptos-move/e2e-move-tests/src/tests/storage_refund.data',
												children: [
													{
														name: 'pack',
														path: 'aptos-move/e2e-move-tests/src/tests/storage_refund.data/pack',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/storage_refund.data/pack/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'string_args.data',
												path: 'aptos-move/e2e-move-tests/src/tests/string_args.data',
												children: [
													{
														name: 'pack',
														path: 'aptos-move/e2e-move-tests/src/tests/string_args.data/pack',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/string_args.data/pack/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'string_utils.data',
												path: 'aptos-move/e2e-move-tests/src/tests/string_utils.data',
												children: [
													{
														name: 'pack',
														path: 'aptos-move/e2e-move-tests/src/tests/string_utils.data/pack',
														children: [
															{
																name: 'scripts',
																path: 'aptos-move/e2e-move-tests/src/tests/string_utils.data/pack/scripts',
																children: []
															},
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/string_utils.data/pack/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'test_option.data',
												path: 'aptos-move/e2e-move-tests/src/tests/test_option.data',
												children: [
													{
														name: 'sources',
														path: 'aptos-move/e2e-move-tests/src/tests/test_option.data/sources',
														children: []
													}
												]
											},
											{
												name: 'too_large.data',
												path: 'aptos-move/e2e-move-tests/src/tests/too_large.data',
												children: [
													{
														name: 'pack',
														path: 'aptos-move/e2e-move-tests/src/tests/too_large.data/pack',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/too_large.data/pack/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'tracing.data',
												path: 'aptos-move/e2e-move-tests/src/tests/tracing.data',
												children: [
													{
														name: 'p1',
														path: 'aptos-move/e2e-move-tests/src/tests/tracing.data/p1',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/tracing.data/p1/sources',
																children: []
															}
														]
													},
													{
														name: 'p1_v2',
														path: 'aptos-move/e2e-move-tests/src/tests/tracing.data/p1_v2',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/tracing.data/p1_v2/sources',
																children: []
															}
														]
													},
													{
														name: 'p2',
														path: 'aptos-move/e2e-move-tests/src/tests/tracing.data/p2',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/tracing.data/p2/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'transaction_context.data',
												path: 'aptos-move/e2e-move-tests/src/tests/transaction_context.data',
												children: [
													{
														name: 'pack',
														path: 'aptos-move/e2e-move-tests/src/tests/transaction_context.data/pack',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/transaction_context.data/pack/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'transaction_limits.data',
												path: 'aptos-move/e2e-move-tests/src/tests/transaction_limits.data',
												children: [
													{
														name: 'pack',
														path: 'aptos-move/e2e-move-tests/src/tests/transaction_limits.data/pack',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/transaction_limits.data/pack/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'type_too_large.data',
												path: 'aptos-move/e2e-move-tests/src/tests/type_too_large.data',
												children: [
													{
														name: 'type_too_large',
														path: 'aptos-move/e2e-move-tests/src/tests/type_too_large.data/type_too_large',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/type_too_large.data/type_too_large/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'vote.data',
												path: 'aptos-move/e2e-move-tests/src/tests/vote.data',
												children: [
													{
														name: 'enable_partial_governance_voting',
														path: 'aptos-move/e2e-move-tests/src/tests/vote.data/enable_partial_governance_voting',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/e2e-move-tests/src/tests/vote.data/enable_partial_governance_voting/sources',
																children: []
															}
														]
													}
												]
											}
										]
									}
								]
							},
							{
								name: 'tests',
								path: 'aptos-move/e2e-move-tests/tests',
								children: []
							}
						]
					},
					{
						name: 'e2e-tests',
						path: 'aptos-move/e2e-tests',
						crateNames: ['aptos-language-e2e-tests'],
						children: [
							{
								name: 'goldens',
								path: 'aptos-move/e2e-tests/goldens',
								children: []
							},
							{
								name: 'src',
								path: 'aptos-move/e2e-tests/src',
								children: [
									{
										name: 'account_universe',
										path: 'aptos-move/e2e-tests/src/account_universe',
										children: []
									},
									{
										name: 'execution_strategies',
										path: 'aptos-move/e2e-tests/src/execution_strategies',
										children: []
									},
									{
										name: 'loader',
										path: 'aptos-move/e2e-tests/src/loader',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'e2e-testsuite',
						path: 'aptos-move/e2e-testsuite',
						crateNames: ['language-e2e-testsuite'],
						children: [
							{
								name: 'src',
								path: 'aptos-move/e2e-testsuite/src',
								children: [
									{
										name: 'tests',
										path: 'aptos-move/e2e-testsuite/src/tests',
										children: [
											{
												name: 'account_universe',
												path: 'aptos-move/e2e-testsuite/src/tests/account_universe',
												children: []
											}
										]
									}
								]
							}
						]
					},
					{
						name: 'flow',
						path: 'aptos-move/flow',
						crateNames: ['aptos-move-flow', 'move-flow'],
						children: [
							{
								name: 'cont',
								path: 'aptos-move/flow/cont',
								children: [
									{
										name: 'agents',
										path: 'aptos-move/flow/cont/agents',
										children: []
									},
									{
										name: 'hooks',
										path: 'aptos-move/flow/cont/hooks',
										children: []
									},
									{
										name: 'skills',
										path: 'aptos-move/flow/cont/skills',
										children: [
											{
												name: 'move',
												path: 'aptos-move/flow/cont/skills/move',
												children: []
											},
											{
												name: 'move-check',
												path: 'aptos-move/flow/cont/skills/move-check',
												children: []
											},
											{
												name: 'move-inf',
												path: 'aptos-move/flow/cont/skills/move-inf',
												children: []
											},
											{
												name: 'move-init',
												path: 'aptos-move/flow/cont/skills/move-init',
												children: []
											},
											{
												name: 'move-prove',
												path: 'aptos-move/flow/cont/skills/move-prove',
												children: []
											},
											{
												name: 'move-replay',
												path: 'aptos-move/flow/cont/skills/move-replay',
												children: []
											},
											{
												name: 'move-test',
												path: 'aptos-move/flow/cont/skills/move-test',
												children: []
											}
										]
									},
									{
										name: 'templates',
										path: 'aptos-move/flow/cont/templates',
										children: []
									}
								]
							},
							{
								name: 'evaluation',
								path: 'aptos-move/flow/evaluation',
								children: [
									{
										name: 'spec-inference',
										path: 'aptos-move/flow/evaluation/spec-inference',
										children: [
											{
												name: 'analysis',
												path: 'aptos-move/flow/evaluation/spec-inference/analysis',
												children: []
											},
											{
												name: 'config',
												path: 'aptos-move/flow/evaluation/spec-inference/config',
												children: []
											},
											{
												name: 'corpus-v1.2',
												path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2',
												children: [
													{
														name: 'framework',
														path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/framework',
														children: [
															{
																name: 'sources',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/framework/sources',
																children: [
																	{
																		name: 'AptosExperimental',
																		path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/framework/sources/AptosExperimental',
																		children: [
																			{
																				name: 'trading',
																				path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/framework/sources/AptosExperimental/trading',
																				children: [
																					{
																						name: 'market',
																						path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/framework/sources/AptosExperimental/trading/market',
																						children: []
																					},
																					{
																						name: 'order_book',
																						path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/framework/sources/AptosExperimental/trading/order_book',
																						children: []
																					},
																					{
																						name: 'position',
																						path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/framework/sources/AptosExperimental/trading/position',
																						children: []
																					}
																				]
																			}
																		]
																	},
																	{
																		name: 'AptosFramework',
																		path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/framework/sources/AptosFramework',
																		children: [
																			{
																				name: 'account',
																				path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/framework/sources/AptosFramework/account',
																				children: []
																			},
																			{
																				name: 'aggregator',
																				path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/framework/sources/AptosFramework/aggregator',
																				children: []
																			},
																			{
																				name: 'aggregator_v2',
																				path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/framework/sources/AptosFramework/aggregator_v2',
																				children: []
																			},
																			{
																				name: 'confidential_asset',
																				path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/framework/sources/AptosFramework/confidential_asset',
																				children: [
																					{
																						name: 'sigma_protocols',
																						path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/framework/sources/AptosFramework/confidential_asset/sigma_protocols',
																						children: [
																							{
																								name: 'proofs',
																								path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/framework/sources/AptosFramework/confidential_asset/sigma_protocols/proofs',
																								children: []
																							}
																						]
																					}
																				]
																			},
																			{
																				name: 'configs',
																				path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/framework/sources/AptosFramework/configs',
																				children: []
																			},
																			{
																				name: 'datastructures',
																				path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/framework/sources/AptosFramework/datastructures',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'AptosStdlib',
																		path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/framework/sources/AptosStdlib',
																		children: [
																			{
																				name: 'cryptography',
																				path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/framework/sources/AptosStdlib/cryptography',
																				children: []
																			},
																			{
																				name: 'data_structures',
																				path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/framework/sources/AptosStdlib/data_structures',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'AptosTrading',
																		path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/framework/sources/AptosTrading',
																		children: [
																			{
																				name: 'orders',
																				path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/framework/sources/AptosTrading/orders',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'MoveStdlib',
																		path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/framework/sources/MoveStdlib',
																		children: [
																			{
																				name: 'configs',
																				path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/framework/sources/MoveStdlib/configs',
																				children: []
																			}
																		]
																	}
																]
															}
														]
													},
													{
														name: 'metadata',
														path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/metadata',
														children: [
															{
																name: 'mutation-validation-005',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/metadata/mutation-validation-005',
																children: []
															}
														]
													},
													{
														name: 'mutant-specs',
														path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/mutant-specs',
														children: []
													},
													{
														name: 'mutants',
														path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/mutants',
														children: [
															{
																name: 'AF-account-025',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/mutants/AF-account-025',
																children: []
															},
															{
																name: 'AF-account-036',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/mutants/AF-account-036',
																children: []
															},
															{
																name: 'AF-aptos-coin-010',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/mutants/AF-aptos-coin-010',
																children: []
															},
															{
																name: 'AF-aptos-governance-034',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/mutants/AF-aptos-governance-034',
																children: []
															},
															{
																name: 'AF-code-017',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/mutants/AF-code-017',
																children: []
															},
															{
																name: 'AF-coin-003',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/mutants/AF-coin-003',
																children: []
															},
															{
																name: 'AF-epoch-timeout-config-007',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/mutants/AF-epoch-timeout-config-007',
																children: []
															},
															{
																name: 'AF-gas-schedule-002',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/mutants/AF-gas-schedule-002',
																children: []
															},
															{
																name: 'AF-multisig-account-015',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/mutants/AF-multisig-account-015',
																children: []
															},
															{
																name: 'AF-multisig-account-067',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/mutants/AF-multisig-account-067',
																children: []
															},
															{
																name: 'AF-stake-004',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/mutants/AF-stake-004',
																children: []
															},
															{
																name: 'AF-transaction-fee-010',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/mutants/AF-transaction-fee-010',
																children: []
															},
															{
																name: 'AF-vesting-042',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/mutants/AF-vesting-042',
																children: []
															},
															{
																name: 'AX-bulk-order-book-009',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/mutants/AX-bulk-order-book-009',
																children: []
															},
															{
																name: 'AX-dead-mans-switch-operations-001',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/mutants/AX-dead-mans-switch-operations-001',
																children: []
															},
															{
																name: 'AX-native-position-types-005',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/mutants/AX-native-position-types-005',
																children: []
															},
															{
																name: 'AX-order-book-006',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/mutants/AX-order-book-006',
																children: []
															},
															{
																name: 'AX-pending-order-book-index-006',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/mutants/AX-pending-order-book-index-006',
																children: []
															},
															{
																name: 'AX-price-time-index-014',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/mutants/AX-price-time-index-014',
																children: []
															},
															{
																name: 'AX-trading-native-capability-010',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/mutants/AX-trading-native-capability-010',
																children: []
															}
														]
													},
													{
														name: 'mutants-scoring',
														path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/mutants-scoring',
														children: [
															{
																name: 'AF-account-025',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/mutants-scoring/AF-account-025',
																children: []
															},
															{
																name: 'AF-account-036',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/mutants-scoring/AF-account-036',
																children: []
															},
															{
																name: 'AF-aptos-coin-010',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/mutants-scoring/AF-aptos-coin-010',
																children: []
															},
															{
																name: 'AF-aptos-governance-034',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/mutants-scoring/AF-aptos-governance-034',
																children: []
															},
															{
																name: 'AF-code-017',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/mutants-scoring/AF-code-017',
																children: []
															},
															{
																name: 'AF-coin-003',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/mutants-scoring/AF-coin-003',
																children: []
															},
															{
																name: 'AF-epoch-timeout-config-007',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/mutants-scoring/AF-epoch-timeout-config-007',
																children: []
															},
															{
																name: 'AF-gas-schedule-002',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/mutants-scoring/AF-gas-schedule-002',
																children: []
															},
															{
																name: 'AF-multisig-account-015',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/mutants-scoring/AF-multisig-account-015',
																children: []
															},
															{
																name: 'AF-multisig-account-067',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/mutants-scoring/AF-multisig-account-067',
																children: []
															},
															{
																name: 'AF-stake-004',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/mutants-scoring/AF-stake-004',
																children: []
															},
															{
																name: 'AF-transaction-fee-010',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/mutants-scoring/AF-transaction-fee-010',
																children: []
															},
															{
																name: 'AF-vesting-042',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/mutants-scoring/AF-vesting-042',
																children: []
															},
															{
																name: 'AX-bulk-order-book-009',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/mutants-scoring/AX-bulk-order-book-009',
																children: []
															},
															{
																name: 'AX-dead-mans-switch-operations-001',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/mutants-scoring/AX-dead-mans-switch-operations-001',
																children: []
															},
															{
																name: 'AX-native-position-types-005',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/mutants-scoring/AX-native-position-types-005',
																children: []
															},
															{
																name: 'AX-order-book-006',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/mutants-scoring/AX-order-book-006',
																children: []
															},
															{
																name: 'AX-pending-order-book-index-006',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/mutants-scoring/AX-pending-order-book-index-006',
																children: []
															},
															{
																name: 'AX-price-time-index-014',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/mutants-scoring/AX-price-time-index-014',
																children: []
															},
															{
																name: 'AX-trading-native-capability-010',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/mutants-scoring/AX-trading-native-capability-010',
																children: []
															}
														]
													},
													{
														name: 'patches',
														path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/patches',
														children: []
													},
													{
														name: 'samples',
														path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/samples',
														children: [
															{
																name: 'AF-account-025',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/samples/AF-account-025',
																children: []
															},
															{
																name: 'AF-account-036',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/samples/AF-account-036',
																children: []
															},
															{
																name: 'AF-aptos-coin-010',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/samples/AF-aptos-coin-010',
																children: []
															},
															{
																name: 'AF-aptos-governance-034',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/samples/AF-aptos-governance-034',
																children: []
															},
															{
																name: 'AF-code-017',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/samples/AF-code-017',
																children: []
															},
															{
																name: 'AF-coin-003',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/samples/AF-coin-003',
																children: []
															},
															{
																name: 'AF-epoch-timeout-config-007',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/samples/AF-epoch-timeout-config-007',
																children: []
															},
															{
																name: 'AF-gas-schedule-002',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/samples/AF-gas-schedule-002',
																children: []
															},
															{
																name: 'AF-multisig-account-015',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/samples/AF-multisig-account-015',
																children: []
															},
															{
																name: 'AF-multisig-account-067',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/samples/AF-multisig-account-067',
																children: []
															},
															{
																name: 'AF-stake-004',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/samples/AF-stake-004',
																children: []
															},
															{
																name: 'AF-transaction-fee-010',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/samples/AF-transaction-fee-010',
																children: []
															},
															{
																name: 'AF-vesting-042',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/samples/AF-vesting-042',
																children: []
															},
															{
																name: 'AX-bulk-order-book-009',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/samples/AX-bulk-order-book-009',
																children: []
															},
															{
																name: 'AX-dead-mans-switch-operations-001',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/samples/AX-dead-mans-switch-operations-001',
																children: []
															},
															{
																name: 'AX-native-position-types-005',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/samples/AX-native-position-types-005',
																children: []
															},
															{
																name: 'AX-order-book-006',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/samples/AX-order-book-006',
																children: []
															},
															{
																name: 'AX-pending-order-book-index-006',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/samples/AX-pending-order-book-index-006',
																children: []
															},
															{
																name: 'AX-price-time-index-014',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/samples/AX-price-time-index-014',
																children: []
															},
															{
																name: 'AX-trading-native-capability-010',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/samples/AX-trading-native-capability-010',
																children: []
															}
														]
													},
													{
														name: 'screening',
														path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/screening',
														children: [
															{
																name: 'results',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/screening/results',
																children: []
															},
															{
																name: 'state-label-repair-005',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/screening/state-label-repair-005',
																children: [
																	{
																		name: 'results',
																		path: 'aptos-move/flow/evaluation/spec-inference/corpus-v1.2/screening/state-label-repair-005/results',
																		children: []
																	}
																]
															}
														]
													}
												]
											},
											{
												name: 'corpus-v3.2',
												path: 'aptos-move/flow/evaluation/spec-inference/corpus-v3.2',
												children: [
													{
														name: 'blockers',
														path: 'aptos-move/flow/evaluation/spec-inference/corpus-v3.2/blockers',
														children: []
													},
													{
														name: 'metadata',
														path: 'aptos-move/flow/evaluation/spec-inference/corpus-v3.2/metadata',
														children: []
													},
													{
														name: 'mutant-specs',
														path: 'aptos-move/flow/evaluation/spec-inference/corpus-v3.2/mutant-specs',
														children: []
													},
													{
														name: 'mutants',
														path: 'aptos-move/flow/evaluation/spec-inference/corpus-v3.2/mutants',
														children: [
															{
																name: 'BA-base-012',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v3.2/mutants/BA-base-012',
																children: []
															},
															{
																name: 'BK-bucket-016',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v3.2/mutants/BK-bucket-016',
																children: []
															},
															{
																name: 'DV-dev-018',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v3.2/mutants/DV-dev-018',
																children: []
															},
															{
																name: 'LP-price-021',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v3.2/mutants/LP-price-021',
																children: []
															},
															{
																name: 'MD-median-015',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v3.2/mutants/MD-median-015',
																children: []
															},
															{
																name: 'MM-max-014',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v3.2/mutants/MM-max-014',
																children: []
															},
															{
																name: 'MM-min-013',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v3.2/mutants/MM-min-013',
																children: []
															},
															{
																name: 'OV-order-006',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v3.2/mutants/OV-order-006',
																children: []
															},
															{
																name: 'PM-curve-027',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v3.2/mutants/PM-curve-027',
																children: []
															},
															{
																name: 'QP-part-025',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v3.2/mutants/QP-part-025',
																children: []
															},
															{
																name: 'SM-select-022',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v3.2/mutants/SM-select-022',
																children: []
															},
															{
																name: 'TF-taker-017',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v3.2/mutants/TF-taker-017',
																children: []
															},
															{
																name: 'TL-lev-020',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v3.2/mutants/TL-lev-020',
																children: []
															},
															{
																name: 'TR-cancel-026',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v3.2/mutants/TR-cancel-026',
																children: []
															},
															{
																name: 'TR-discard-011',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v3.2/mutants/TR-discard-011',
																children: []
															},
															{
																name: 'TR-order-010',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v3.2/mutants/TR-order-010',
																children: []
															},
															{
																name: 'TS-trial-019',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v3.2/mutants/TS-trial-019',
																children: []
															},
															{
																name: 'UC-credits-008',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v3.2/mutants/UC-credits-008',
																children: []
															},
															{
																name: 'UC-leverage-009',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v3.2/mutants/UC-leverage-009',
																children: []
															},
															{
																name: 'VS-contrib-003',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v3.2/mutants/VS-contrib-003',
																children: []
															},
															{
																name: 'VS-fees-001',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v3.2/mutants/VS-fees-001',
																children: []
															},
															{
																name: 'VS-redeem-004',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v3.2/mutants/VS-redeem-004',
																children: []
															},
															{
																name: 'VS-shares-002',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v3.2/mutants/VS-shares-002',
																children: []
															},
															{
																name: 'WU-consume-023',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v3.2/mutants/WU-consume-023',
																children: []
															},
															{
																name: 'WU-limit-024',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v3.2/mutants/WU-limit-024',
																children: []
															}
														]
													},
													{
														name: 'mutants-scoring',
														path: 'aptos-move/flow/evaluation/spec-inference/corpus-v3.2/mutants-scoring',
														children: [
															{
																name: 'BA-base-012',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v3.2/mutants-scoring/BA-base-012',
																children: []
															},
															{
																name: 'BK-bucket-016',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v3.2/mutants-scoring/BK-bucket-016',
																children: []
															},
															{
																name: 'LP-price-021',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v3.2/mutants-scoring/LP-price-021',
																children: []
															},
															{
																name: 'MD-median-015',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v3.2/mutants-scoring/MD-median-015',
																children: []
															},
															{
																name: 'MM-min-013',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v3.2/mutants-scoring/MM-min-013',
																children: []
															},
															{
																name: 'OV-order-006',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v3.2/mutants-scoring/OV-order-006',
																children: []
															},
															{
																name: 'PM-curve-027',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v3.2/mutants-scoring/PM-curve-027',
																children: []
															},
															{
																name: 'QP-part-025',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v3.2/mutants-scoring/QP-part-025',
																children: []
															},
															{
																name: 'SM-select-022',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v3.2/mutants-scoring/SM-select-022',
																children: []
															},
															{
																name: 'TL-lev-020',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v3.2/mutants-scoring/TL-lev-020',
																children: []
															},
															{
																name: 'TR-cancel-026',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v3.2/mutants-scoring/TR-cancel-026',
																children: []
															},
															{
																name: 'TR-discard-011',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v3.2/mutants-scoring/TR-discard-011',
																children: []
															},
															{
																name: 'TR-order-010',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v3.2/mutants-scoring/TR-order-010',
																children: []
															},
															{
																name: 'TS-trial-019',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v3.2/mutants-scoring/TS-trial-019',
																children: []
															},
															{
																name: 'UC-credits-008',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v3.2/mutants-scoring/UC-credits-008',
																children: []
															},
															{
																name: 'VS-contrib-003',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v3.2/mutants-scoring/VS-contrib-003',
																children: []
															},
															{
																name: 'VS-fees-001',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v3.2/mutants-scoring/VS-fees-001',
																children: []
															},
															{
																name: 'VS-redeem-004',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v3.2/mutants-scoring/VS-redeem-004',
																children: []
															},
															{
																name: 'VS-shares-002',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v3.2/mutants-scoring/VS-shares-002',
																children: []
															},
															{
																name: 'WU-consume-023',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v3.2/mutants-scoring/WU-consume-023',
																children: []
															}
														]
													},
													{
														name: 'package',
														path: 'aptos-move/flow/evaluation/spec-inference/corpus-v3.2/package',
														children: []
													},
													{
														name: 'references',
														path: 'aptos-move/flow/evaluation/spec-inference/corpus-v3.2/references',
														children: []
													},
													{
														name: 'screening',
														path: 'aptos-move/flow/evaluation/spec-inference/corpus-v3.2/screening',
														children: []
													}
												]
											},
											{
												name: 'corpus-v4',
												path: 'aptos-move/flow/evaluation/spec-inference/corpus-v4',
												children: [
													{
														name: 'metadata',
														path: 'aptos-move/flow/evaluation/spec-inference/corpus-v4/metadata',
														children: []
													},
													{
														name: 'mutant-specs',
														path: 'aptos-move/flow/evaluation/spec-inference/corpus-v4/mutant-specs',
														children: []
													},
													{
														name: 'mutants',
														path: 'aptos-move/flow/evaluation/spec-inference/corpus-v4/mutants',
														children: [
															{
																name: 'DM-keepalive-035',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v4/mutants/DM-keepalive-035',
																children: []
															},
															{
																name: 'DM-valid-036',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v4/mutants/DM-valid-036',
																children: []
															},
															{
																name: 'EA-scheme-041',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v4/mutants/EA-scheme-041',
																children: []
															},
															{
																name: 'JW-upsert-049',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v4/mutants/JW-upsert-049',
																children: []
															},
															{
																name: 'MS-capacity-048',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v4/mutants/MS-capacity-048',
																children: []
															},
															{
																name: 'MS-pending-046',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v4/mutants/MS-pending-046',
																children: []
															},
															{
																name: 'MS-timelock-047',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v4/mutants/MS-timelock-047',
																children: []
															},
															{
																name: 'PT-taker-034',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v4/mutants/PT-taker-034',
																children: []
															},
															{
																name: 'QP-part-025',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v4/mutants/QP-part-025',
																children: []
															},
															{
																name: 'RL-refill-037',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v4/mutants/RL-refill-037',
																children: []
															},
															{
																name: 'RL-request-043',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v4/mutants/RL-request-043',
																children: []
															},
															{
																name: 'SM-select-022',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v4/mutants/SM-select-022',
																children: []
															},
															{
																name: 'SU-split-045',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v4/mutants/SU-split-045',
																children: []
															},
															{
																name: 'TL-build-039',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v4/mutants/TL-build-039',
																children: []
															},
															{
																name: 'TL-enough-044',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v4/mutants/TL-enough-044',
																children: []
															},
															{
																name: 'TL-find-040',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v4/mutants/TL-find-040',
																children: []
															},
															{
																name: 'TL-tiers-038',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v4/mutants/TL-tiers-038',
																children: []
															},
															{
																name: 'TL-update-050',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v4/mutants/TL-update-050',
																children: []
															},
															{
																name: 'TR-cancel-026',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v4/mutants/TR-cancel-026',
																children: []
															},
															{
																name: 'TR-discard-011',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v4/mutants/TR-discard-011',
																children: []
															},
															{
																name: 'TR-match-029',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v4/mutants/TR-match-029',
																children: []
															},
															{
																name: 'TR-nonzero-031',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v4/mutants/TR-nonzero-031',
																children: []
															},
															{
																name: 'TR-order-010',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v4/mutants/TR-order-010',
																children: []
															},
															{
																name: 'TR-reinsert-030',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v4/mutants/TR-reinsert-030',
																children: []
															},
															{
																name: 'TR-sanitize-028',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v4/mutants/TR-sanitize-028',
																children: []
															},
															{
																name: 'VR-range-042',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v4/mutants/VR-range-042',
																children: []
															}
														]
													},
													{
														name: 'mutants-scoring',
														path: 'aptos-move/flow/evaluation/spec-inference/corpus-v4/mutants-scoring',
														children: [
															{
																name: 'DM-keepalive-035',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v4/mutants-scoring/DM-keepalive-035',
																children: []
															},
															{
																name: 'DM-valid-036',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v4/mutants-scoring/DM-valid-036',
																children: []
															},
															{
																name: 'EA-scheme-041',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v4/mutants-scoring/EA-scheme-041',
																children: []
															},
															{
																name: 'JW-upsert-049',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v4/mutants-scoring/JW-upsert-049',
																children: []
															},
															{
																name: 'MS-capacity-048',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v4/mutants-scoring/MS-capacity-048',
																children: []
															},
															{
																name: 'MS-pending-046',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v4/mutants-scoring/MS-pending-046',
																children: []
															},
															{
																name: 'MS-timelock-047',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v4/mutants-scoring/MS-timelock-047',
																children: []
															},
															{
																name: 'PT-taker-034',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v4/mutants-scoring/PT-taker-034',
																children: []
															},
															{
																name: 'QP-part-025',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v4/mutants-scoring/QP-part-025',
																children: []
															},
															{
																name: 'RL-refill-037',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v4/mutants-scoring/RL-refill-037',
																children: []
															},
															{
																name: 'RL-request-043',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v4/mutants-scoring/RL-request-043',
																children: []
															},
															{
																name: 'SM-select-022',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v4/mutants-scoring/SM-select-022',
																children: []
															},
															{
																name: 'SU-split-045',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v4/mutants-scoring/SU-split-045',
																children: []
															},
															{
																name: 'TL-build-039',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v4/mutants-scoring/TL-build-039',
																children: []
															},
															{
																name: 'TL-enough-044',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v4/mutants-scoring/TL-enough-044',
																children: []
															},
															{
																name: 'TL-find-040',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v4/mutants-scoring/TL-find-040',
																children: []
															},
															{
																name: 'TL-tiers-038',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v4/mutants-scoring/TL-tiers-038',
																children: []
															},
															{
																name: 'TL-update-050',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v4/mutants-scoring/TL-update-050',
																children: []
															},
															{
																name: 'TR-cancel-026',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v4/mutants-scoring/TR-cancel-026',
																children: []
															},
															{
																name: 'TR-discard-011',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v4/mutants-scoring/TR-discard-011',
																children: []
															},
															{
																name: 'TR-match-029',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v4/mutants-scoring/TR-match-029',
																children: []
															},
															{
																name: 'TR-nonzero-031',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v4/mutants-scoring/TR-nonzero-031',
																children: []
															},
															{
																name: 'TR-order-010',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v4/mutants-scoring/TR-order-010',
																children: []
															},
															{
																name: 'TR-reinsert-030',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v4/mutants-scoring/TR-reinsert-030',
																children: []
															},
															{
																name: 'TR-sanitize-028',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v4/mutants-scoring/TR-sanitize-028',
																children: []
															},
															{
																name: 'VR-range-042',
																path: 'aptos-move/flow/evaluation/spec-inference/corpus-v4/mutants-scoring/VR-range-042',
																children: []
															}
														]
													},
													{
														name: 'package',
														path: 'aptos-move/flow/evaluation/spec-inference/corpus-v4/package',
														children: []
													},
													{
														name: 'patches',
														path: 'aptos-move/flow/evaluation/spec-inference/corpus-v4/patches',
														children: []
													},
													{
														name: 'references',
														path: 'aptos-move/flow/evaluation/spec-inference/corpus-v4/references',
														children: []
													},
													{
														name: 'screening',
														path: 'aptos-move/flow/evaluation/spec-inference/corpus-v4/screening',
														children: []
													}
												]
											},
											{
												name: 'harness',
												path: 'aptos-move/flow/evaluation/spec-inference/harness',
												children: []
											},
											{
												name: 'prompts',
												path: 'aptos-move/flow/evaluation/spec-inference/prompts',
												children: []
											},
											{
												name: 'results',
												path: 'aptos-move/flow/evaluation/spec-inference/results',
												children: [
													{
														name: 'corpus-v1.2',
														path: 'aptos-move/flow/evaluation/spec-inference/results/corpus-v1.2',
														children: []
													},
													{
														name: 'corpus-v4',
														path: 'aptos-move/flow/evaluation/spec-inference/results/corpus-v4',
														children: []
													}
												]
											},
											{
												name: 'sandbox',
												path: 'aptos-move/flow/evaluation/spec-inference/sandbox',
												children: []
											},
											{
												name: 'schemas',
												path: 'aptos-move/flow/evaluation/spec-inference/schemas',
												children: []
											},
											{
												name: 'scripts',
												path: 'aptos-move/flow/evaluation/spec-inference/scripts',
												children: []
											},
											{
												name: 'tests',
												path: 'aptos-move/flow/evaluation/spec-inference/tests',
												children: [
													{
														name: 'fixtures',
														path: 'aptos-move/flow/evaluation/spec-inference/tests/fixtures',
														children: []
													}
												]
											}
										]
									}
								]
							},
							{
								name: 'examples',
								path: 'aptos-move/flow/examples',
								children: [
									{
										name: 'prover',
										path: 'aptos-move/flow/examples/prover',
										children: [
											{
												name: 'baby_swap',
												path: 'aptos-move/flow/examples/prover/baby_swap',
												children: [
													{
														name: 'sources',
														path: 'aptos-move/flow/examples/prover/baby_swap/sources',
														children: []
													}
												]
											},
											{
												name: 'loops',
												path: 'aptos-move/flow/examples/prover/loops',
												children: [
													{
														name: 'sources',
														path: 'aptos-move/flow/examples/prover/loops/sources',
														children: []
													}
												]
											}
										]
									}
								]
							},
							{
								name: 'scripts',
								path: 'aptos-move/flow/scripts',
								children: []
							},
							{
								name: 'src',
								path: 'aptos-move/flow/src',
								children: [
									{
										name: 'hooks',
										path: 'aptos-move/flow/src/hooks',
										children: []
									},
									{
										name: 'mcp',
										path: 'aptos-move/flow/src/mcp',
										children: [
											{
												name: 'tools',
												path: 'aptos-move/flow/src/mcp/tools',
												children: []
											}
										]
									},
									{
										name: 'plugin',
										path: 'aptos-move/flow/src/plugin',
										children: []
									},
									{
										name: 'tests',
										path: 'aptos-move/flow/src/tests',
										children: [
											{
												name: 'common',
												path: 'aptos-move/flow/src/tests/common',
												children: []
											},
											{
												name: 'edit_hook',
												path: 'aptos-move/flow/src/tests/edit_hook',
												children: []
											},
											{
												name: 'list_tools',
												path: 'aptos-move/flow/src/tests/list_tools',
												children: []
											},
											{
												name: 'move_package_manifest',
												path: 'aptos-move/flow/src/tests/move_package_manifest',
												children: []
											},
											{
												name: 'move_package_query',
												path: 'aptos-move/flow/src/tests/move_package_query',
												children: []
											},
											{
												name: 'move_package_spec_infer',
												path: 'aptos-move/flow/src/tests/move_package_spec_infer',
												children: []
											},
											{
												name: 'move_package_status',
												path: 'aptos-move/flow/src/tests/move_package_status',
												children: []
											},
											{
												name: 'move_package_test',
												path: 'aptos-move/flow/src/tests/move_package_test',
												children: []
											},
											{
												name: 'move_package_verify',
												path: 'aptos-move/flow/src/tests/move_package_verify',
												children: []
											},
											{
												name: 'move_replay_transaction',
												path: 'aptos-move/flow/src/tests/move_replay_transaction',
												children: [
													{
														name: 'fixtures',
														path: 'aptos-move/flow/src/tests/move_replay_transaction/fixtures',
														children: [
															{
																name: 'empty_pkg',
																path: 'aptos-move/flow/src/tests/move_replay_transaction/fixtures/empty_pkg',
																children: [
																	{
																		name: 'sources',
																		path: 'aptos-move/flow/src/tests/move_replay_transaction/fixtures/empty_pkg/sources',
																		children: []
																	}
																]
															}
														]
													}
												]
											},
											{
												name: 'spec_check',
												path: 'aptos-move/flow/src/tests/spec_check',
												children: []
											},
											{
												name: 'update',
												path: 'aptos-move/flow/src/tests/update',
												children: []
											}
										]
									}
								]
							}
						]
					},
					{
						name: 'framework',
						path: 'aptos-move/framework',
						crateNames: ['aptos-framework'],
						children: [
							{
								name: 'aptos-experimental',
								path: 'aptos-move/framework/aptos-experimental',
								children: [
									{
										name: 'doc_template',
										path: 'aptos-move/framework/aptos-experimental/doc_template',
										children: []
									},
									{
										name: 'sources',
										path: 'aptos-move/framework/aptos-experimental/sources',
										children: [
											{
												name: 'trading',
												path: 'aptos-move/framework/aptos-experimental/sources/trading',
												children: [
													{
														name: 'market',
														path: 'aptos-move/framework/aptos-experimental/sources/trading/market',
														children: []
													},
													{
														name: 'order_book',
														path: 'aptos-move/framework/aptos-experimental/sources/trading/order_book',
														children: []
													},
													{
														name: 'position',
														path: 'aptos-move/framework/aptos-experimental/sources/trading/position',
														children: []
													},
													{
														name: 'tests',
														path: 'aptos-move/framework/aptos-experimental/sources/trading/tests',
														children: [
															{
																name: 'market',
																path: 'aptos-move/framework/aptos-experimental/sources/trading/tests/market',
																children: []
															},
															{
																name: 'order_book',
																path: 'aptos-move/framework/aptos-experimental/sources/trading/tests/order_book',
																children: []
															}
														]
													}
												]
											}
										]
									}
								]
							},
							{
								name: 'aptos-framework',
								path: 'aptos-move/framework/aptos-framework',
								children: [
									{
										name: 'doc',
										path: 'aptos-move/framework/aptos-framework/doc',
										children: []
									},
									{
										name: 'doc_template',
										path: 'aptos-move/framework/aptos-framework/doc_template',
										children: []
									},
									{
										name: 'sources',
										path: 'aptos-move/framework/aptos-framework/sources',
										children: [
											{
												name: 'account',
												path: 'aptos-move/framework/aptos-framework/sources/account',
												children: [
													{
														name: 'common_account_abstractions',
														path: 'aptos-move/framework/aptos-framework/sources/account/common_account_abstractions',
														children: []
													}
												]
											},
											{
												name: 'aggregator',
												path: 'aptos-move/framework/aptos-framework/sources/aggregator',
												children: []
											},
											{
												name: 'aggregator_v2',
												path: 'aptos-move/framework/aptos-framework/sources/aggregator_v2',
												children: []
											},
											{
												name: 'confidential_asset',
												path: 'aptos-move/framework/aptos-framework/sources/confidential_asset',
												children: [
													{
														name: 'sigma_protocols',
														path: 'aptos-move/framework/aptos-framework/sources/confidential_asset/sigma_protocols',
														children: [
															{
																name: 'proofs',
																path: 'aptos-move/framework/aptos-framework/sources/confidential_asset/sigma_protocols/proofs',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'configs',
												path: 'aptos-move/framework/aptos-framework/sources/configs',
												children: []
											},
											{
												name: 'datastructures',
												path: 'aptos-move/framework/aptos-framework/sources/datastructures',
												children: []
											}
										]
									},
									{
										name: 'tests',
										path: 'aptos-move/framework/aptos-framework/tests',
										children: [
											{
												name: 'confidential_asset',
												path: 'aptos-move/framework/aptos-framework/tests/confidential_asset',
												children: [
													{
														name: 'sigma_protocols',
														path: 'aptos-move/framework/aptos-framework/tests/confidential_asset/sigma_protocols',
														children: []
													}
												]
											},
											{
												name: 'datastructures',
												path: 'aptos-move/framework/aptos-framework/tests/datastructures',
												children: []
											}
										]
									}
								]
							},
							{
								name: 'aptos-stdlib',
								path: 'aptos-move/framework/aptos-stdlib',
								children: [
									{
										name: 'doc_template',
										path: 'aptos-move/framework/aptos-stdlib/doc_template',
										children: []
									},
									{
										name: 'sources',
										path: 'aptos-move/framework/aptos-stdlib/sources',
										children: [
											{
												name: 'cryptography',
												path: 'aptos-move/framework/aptos-stdlib/sources/cryptography',
												children: []
											},
											{
												name: 'data_structures',
												path: 'aptos-move/framework/aptos-stdlib/sources/data_structures',
												children: [
													{
														name: 'tests',
														path: 'aptos-move/framework/aptos-stdlib/sources/data_structures/tests',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'tests',
										path: 'aptos-move/framework/aptos-stdlib/tests',
										children: [
											{
												name: 'cryptography',
												path: 'aptos-move/framework/aptos-stdlib/tests/cryptography',
												children: []
											}
										]
									}
								]
							},
							{
								name: 'aptos-token',
								path: 'aptos-move/framework/aptos-token',
								children: [
									{
										name: 'doc_template',
										path: 'aptos-move/framework/aptos-token/doc_template',
										children: []
									},
									{
										name: 'sources',
										path: 'aptos-move/framework/aptos-token/sources',
										children: []
									}
								]
							},
							{
								name: 'aptos-token-objects',
								path: 'aptos-move/framework/aptos-token-objects',
								children: [
									{
										name: 'doc_template',
										path: 'aptos-move/framework/aptos-token-objects/doc_template',
										children: []
									},
									{
										name: 'sources',
										path: 'aptos-move/framework/aptos-token-objects/sources',
										children: []
									}
								]
							},
							{
								name: 'aptos-trading',
								path: 'aptos-move/framework/aptos-trading',
								children: [
									{
										name: 'doc_template',
										path: 'aptos-move/framework/aptos-trading/doc_template',
										children: []
									},
									{
										name: 'sources',
										path: 'aptos-move/framework/aptos-trading/sources',
										children: [
											{
												name: 'orders',
												path: 'aptos-move/framework/aptos-trading/sources/orders',
												children: []
											}
										]
									}
								]
							},
							{
								name: 'cached-packages',
								path: 'aptos-move/framework/cached-packages',
								crateNames: ['aptos-cached-packages'],
								children: [
									{
										name: 'src',
										path: 'aptos-move/framework/cached-packages/src',
										children: []
									}
								]
							},
							{
								name: 'collateral-natives',
								path: 'aptos-move/framework/collateral-natives',
								crateNames: ['aptos-collateral-natives'],
								children: [
									{
										name: 'src',
										path: 'aptos-move/framework/collateral-natives/src',
										children: []
									}
								]
							},
							{
								name: 'move-stdlib',
								path: 'aptos-move/framework/move-stdlib',
								crateNames: ['aptos-move-stdlib'],
								children: [
									{
										name: 'doc',
										path: 'aptos-move/framework/move-stdlib/doc',
										children: []
									},
									{
										name: 'doc_template',
										path: 'aptos-move/framework/move-stdlib/doc_template',
										children: []
									},
									{
										name: 'sources',
										path: 'aptos-move/framework/move-stdlib/sources',
										children: [
											{
												name: 'configs',
												path: 'aptos-move/framework/move-stdlib/sources/configs',
												children: []
											}
										]
									},
									{
										name: 'src',
										path: 'aptos-move/framework/move-stdlib/src',
										children: [
											{
												name: 'natives',
												path: 'aptos-move/framework/move-stdlib/src/natives',
												children: []
											}
										]
									},
									{
										name: 'tests',
										path: 'aptos-move/framework/move-stdlib/tests',
										children: []
									}
								]
							},
							{
								name: 'natives',
								path: 'aptos-move/framework/natives',
								crateNames: ['aptos-framework-natives'],
								children: [
									{
										name: 'src',
										path: 'aptos-move/framework/natives/src',
										children: [
											{
												name: 'aggregator_natives',
												path: 'aptos-move/framework/natives/src/aggregator_natives',
												children: []
											},
											{
												name: 'cryptography',
												path: 'aptos-move/framework/natives/src/cryptography',
												children: [
													{
														name: 'algebra',
														path: 'aptos-move/framework/natives/src/cryptography/algebra',
														children: [
															{
																name: 'arithmetics',
																path: 'aptos-move/framework/natives/src/cryptography/algebra/arithmetics',
																children: []
															}
														]
													}
												]
											}
										]
									}
								]
							},
							{
								name: 'order-natives',
								path: 'aptos-move/framework/order-natives',
								crateNames: ['aptos-order-natives'],
								children: [
									{
										name: 'src',
										path: 'aptos-move/framework/order-natives/src',
										children: []
									}
								]
							},
							{
								name: 'position-natives',
								path: 'aptos-move/framework/position-natives',
								crateNames: ['aptos-position-natives'],
								children: [
									{
										name: 'src',
										path: 'aptos-move/framework/position-natives/src',
										children: []
									}
								]
							},
							{
								name: 'release-bundle',
								path: 'aptos-move/framework/release-bundle',
								crateNames: ['aptos-release-bundle'],
								children: [
									{
										name: 'src',
										path: 'aptos-move/framework/release-bundle/src',
										children: []
									}
								]
							},
							{
								name: 'src',
								path: 'aptos-move/framework/src',
								children: []
							},
							{
								name: 'table-natives',
								path: 'aptos-move/framework/table-natives',
								crateNames: ['aptos-table-natives'],
								children: [
									{
										name: 'src',
										path: 'aptos-move/framework/table-natives/src',
										children: []
									}
								]
							},
							{
								name: 'tests',
								path: 'aptos-move/framework/tests',
								children: [
									{
										name: 'counter_model',
										path: 'aptos-move/framework/tests/counter_model',
										children: [
											{
												name: 'sources',
												path: 'aptos-move/framework/tests/counter_model/sources',
												children: []
											}
										]
									}
								]
							}
						]
					},
					{
						name: 'move-examples',
						path: 'aptos-move/move-examples',
						crateNames: ['aptos-move-examples'],
						children: [
							{
								name: 'account_abstraction',
								path: 'aptos-move/move-examples/account_abstraction',
								children: [
									{
										name: 'bls12381_single_key',
										path: 'aptos-move/move-examples/account_abstraction/bls12381_single_key',
										children: [
											{
												name: 'sources',
												path: 'aptos-move/move-examples/account_abstraction/bls12381_single_key/sources',
												children: []
											}
										]
									}
								]
							},
							{
								name: 'aggregator_examples',
								path: 'aptos-move/move-examples/aggregator_examples',
								children: [
									{
										name: 'sources',
										path: 'aptos-move/move-examples/aggregator_examples/sources',
										children: []
									}
								]
							},
							{
								name: 'argument_example',
								path: 'aptos-move/move-examples/argument_example',
								children: [
									{
										name: 'sources',
										path: 'aptos-move/move-examples/argument_example/sources',
										children: []
									}
								]
							},
							{
								name: 'bcs-stream',
								path: 'aptos-move/move-examples/bcs-stream',
								children: [
									{
										name: 'sources',
										path: 'aptos-move/move-examples/bcs-stream/sources',
										children: [
											{
												name: 'tests',
												path: 'aptos-move/move-examples/bcs-stream/sources/tests',
												children: []
											}
										]
									}
								]
							},
							{
								name: 'bonding_curve_launchpad',
								path: 'aptos-move/move-examples/bonding_curve_launchpad',
								children: [
									{
										name: 'sources',
										path: 'aptos-move/move-examples/bonding_curve_launchpad/sources',
										children: [
											{
												name: 'tests',
												path: 'aptos-move/move-examples/bonding_curve_launchpad/sources/tests',
												children: []
											}
										]
									}
								]
							},
							{
								name: 'cli_args',
								path: 'aptos-move/move-examples/cli_args',
								children: [
									{
										name: 'scripts',
										path: 'aptos-move/move-examples/cli_args/scripts',
										children: []
									},
									{
										name: 'sources',
										path: 'aptos-move/move-examples/cli_args/sources',
										children: []
									}
								]
							},
							{
								name: 'cli-e2e-tests',
								path: 'aptos-move/move-examples/cli-e2e-tests',
								children: [
									{
										name: 'common',
										path: 'aptos-move/move-examples/cli-e2e-tests/common',
										children: [
											{
												name: 'sources',
												path: 'aptos-move/move-examples/cli-e2e-tests/common/sources',
												children: []
											}
										]
									},
									{
										name: 'devnet',
										path: 'aptos-move/move-examples/cli-e2e-tests/devnet',
										children: []
									},
									{
										name: 'mainnet',
										path: 'aptos-move/move-examples/cli-e2e-tests/mainnet',
										children: []
									},
									{
										name: 'struct-enum-args',
										path: 'aptos-move/move-examples/cli-e2e-tests/struct-enum-args',
										children: [
											{
												name: 'scripts',
												path: 'aptos-move/move-examples/cli-e2e-tests/struct-enum-args/scripts',
												children: []
											},
											{
												name: 'sources',
												path: 'aptos-move/move-examples/cli-e2e-tests/struct-enum-args/sources',
												children: []
											}
										]
									},
									{
										name: 'testnet',
										path: 'aptos-move/move-examples/cli-e2e-tests/testnet',
										children: []
									}
								]
							},
							{
								name: 'common_account',
								path: 'aptos-move/move-examples/common_account',
								children: [
									{
										name: 'sources',
										path: 'aptos-move/move-examples/common_account/sources',
										children: []
									}
								]
							},
							{
								name: 'dao',
								path: 'aptos-move/move-examples/dao',
								children: [
									{
										name: 'nft_dao',
										path: 'aptos-move/move-examples/dao/nft_dao',
										children: [
											{
												name: 'doc_images',
												path: 'aptos-move/move-examples/dao/nft_dao/doc_images',
												children: []
											},
											{
												name: 'sources',
												path: 'aptos-move/move-examples/dao/nft_dao/sources',
												children: []
											}
										]
									}
								]
							},
							{
								name: 'data_structures',
								path: 'aptos-move/move-examples/data_structures',
								children: [
									{
										name: 'sources',
										path: 'aptos-move/move-examples/data_structures/sources',
										children: []
									}
								]
							},
							{
								name: 'defi',
								path: 'aptos-move/move-examples/defi',
								children: [
									{
										name: 'sources',
										path: 'aptos-move/move-examples/defi/sources',
										children: []
									}
								]
							},
							{
								name: 'dispatching',
								path: 'aptos-move/move-examples/dispatching',
								children: [
									{
										name: 'sources',
										path: 'aptos-move/move-examples/dispatching/sources',
										children: [
											{
												name: 'tests',
												path: 'aptos-move/move-examples/dispatching/sources/tests',
												children: []
											}
										]
									}
								]
							},
							{
								name: 'drand',
								path: 'aptos-move/move-examples/drand',
								children: [
									{
										name: 'sources',
										path: 'aptos-move/move-examples/drand/sources',
										children: []
									}
								]
							},
							{
								name: 'duplicate_scripts',
								path: 'aptos-move/move-examples/duplicate_scripts',
								children: [
									{
										name: 'scripts',
										path: 'aptos-move/move-examples/duplicate_scripts/scripts',
										children: []
									},
									{
										name: 'sources',
										path: 'aptos-move/move-examples/duplicate_scripts/sources',
										children: []
									}
								]
							},
							{
								name: 'event',
								path: 'aptos-move/move-examples/event',
								children: [
									{
										name: 'sources',
										path: 'aptos-move/move-examples/event/sources',
										children: []
									}
								]
							},
							{
								name: 'fixed_point64',
								path: 'aptos-move/move-examples/fixed_point64',
								children: [
									{
										name: 'sources',
										path: 'aptos-move/move-examples/fixed_point64/sources',
										children: []
									},
									{
										name: 'tests',
										path: 'aptos-move/move-examples/fixed_point64/tests',
										children: []
									}
								]
							},
							{
								name: 'function_values',
								path: 'aptos-move/move-examples/function_values',
								children: [
									{
										name: 'calculator',
										path: 'aptos-move/move-examples/function_values/calculator',
										children: [
											{
												name: 'sources',
												path: 'aptos-move/move-examples/function_values/calculator/sources',
												children: []
											}
										]
									}
								]
							},
							{
								name: 'fungible_asset',
								path: 'aptos-move/move-examples/fungible_asset',
								children: [
									{
										name: 'fa_coin',
										path: 'aptos-move/move-examples/fungible_asset/fa_coin',
										children: [
											{
												name: 'sources',
												path: 'aptos-move/move-examples/fungible_asset/fa_coin/sources',
												children: []
											}
										]
									},
									{
										name: 'managed_fungible_asset',
										path: 'aptos-move/move-examples/fungible_asset/managed_fungible_asset',
										children: [
											{
												name: 'sources',
												path: 'aptos-move/move-examples/fungible_asset/managed_fungible_asset/sources',
												children: []
											}
										]
									},
									{
										name: 'managed_fungible_token',
										path: 'aptos-move/move-examples/fungible_asset/managed_fungible_token',
										children: [
											{
												name: 'sources',
												path: 'aptos-move/move-examples/fungible_asset/managed_fungible_token/sources',
												children: []
											}
										]
									},
									{
										name: 'multisig_managed_coin',
										path: 'aptos-move/move-examples/fungible_asset/multisig_managed_coin',
										children: [
											{
												name: 'sources',
												path: 'aptos-move/move-examples/fungible_asset/multisig_managed_coin/sources',
												children: []
											}
										]
									},
									{
										name: 'preminted_managed_coin',
										path: 'aptos-move/move-examples/fungible_asset/preminted_managed_coin',
										children: [
											{
												name: 'sources',
												path: 'aptos-move/move-examples/fungible_asset/preminted_managed_coin/sources',
												children: []
											}
										]
									},
									{
										name: 'stablecoin',
										path: 'aptos-move/move-examples/fungible_asset/stablecoin',
										children: [
											{
												name: 'sources',
												path: 'aptos-move/move-examples/fungible_asset/stablecoin/sources',
												children: [
													{
														name: 'tests',
														path: 'aptos-move/move-examples/fungible_asset/stablecoin/sources/tests',
														children: []
													}
												]
											}
										]
									}
								]
							},
							{
								name: 'governance',
								path: 'aptos-move/move-examples/governance',
								children: [
									{
										name: 'sources',
										path: 'aptos-move/move-examples/governance/sources',
										children: []
									}
								]
							},
							{
								name: 'groth16_example',
								path: 'aptos-move/move-examples/groth16_example',
								children: [
									{
										name: 'sources',
										path: 'aptos-move/move-examples/groth16_example/sources',
										children: []
									}
								]
							},
							{
								name: 'hello_blockchain',
								path: 'aptos-move/move-examples/hello_blockchain',
								children: [
									{
										name: 'sources',
										path: 'aptos-move/move-examples/hello_blockchain/sources',
										children: []
									}
								]
							},
							{
								name: 'hello_prover',
								path: 'aptos-move/move-examples/hello_prover',
								children: [
									{
										name: 'sources',
										path: 'aptos-move/move-examples/hello_prover/sources',
										children: []
									}
								]
							},
							{
								name: 'large_packages',
								path: 'aptos-move/move-examples/large_packages',
								children: [
									{
										name: 'large_package_example',
										path: 'aptos-move/move-examples/large_packages/large_package_example',
										children: [
											{
												name: 'sources',
												path: 'aptos-move/move-examples/large_packages/large_package_example/sources',
												children: []
											}
										]
									}
								]
							},
							{
								name: 'marketplace',
								path: 'aptos-move/move-examples/marketplace',
								children: [
									{
										name: 'sources',
										path: 'aptos-move/move-examples/marketplace/sources',
										children: []
									}
								]
							},
							{
								name: 'message_board',
								path: 'aptos-move/move-examples/message_board',
								children: [
									{
										name: 'sources',
										path: 'aptos-move/move-examples/message_board/sources',
										children: []
									}
								]
							},
							{
								name: 'mint_nft',
								path: 'aptos-move/move-examples/mint_nft',
								children: [
									{
										name: '1-Create-NFT',
										path: 'aptos-move/move-examples/mint_nft/1-Create-NFT',
										children: [
											{
												name: 'sources',
												path: 'aptos-move/move-examples/mint_nft/1-Create-NFT/sources',
												children: []
											}
										]
									},
									{
										name: '2-Using-Resource-Account',
										path: 'aptos-move/move-examples/mint_nft/2-Using-Resource-Account',
										children: [
											{
												name: 'sources',
												path: 'aptos-move/move-examples/mint_nft/2-Using-Resource-Account/sources',
												children: []
											}
										]
									},
									{
										name: '3-Adding-Admin',
										path: 'aptos-move/move-examples/mint_nft/3-Adding-Admin',
										children: [
											{
												name: 'sources',
												path: 'aptos-move/move-examples/mint_nft/3-Adding-Admin/sources',
												children: []
											}
										]
									},
									{
										name: '4-Getting-Production-Ready',
										path: 'aptos-move/move-examples/mint_nft/4-Getting-Production-Ready',
										children: [
											{
												name: 'sources',
												path: 'aptos-move/move-examples/mint_nft/4-Getting-Production-Ready/sources',
												children: []
											}
										]
									}
								]
							},
							{
								name: 'moon_coin',
								path: 'aptos-move/move-examples/moon_coin',
								children: [
									{
										name: 'scripts',
										path: 'aptos-move/move-examples/moon_coin/scripts',
										children: []
									},
									{
										name: 'sources',
										path: 'aptos-move/move-examples/moon_coin/sources',
										children: []
									}
								]
							},
							{
								name: 'move-tutorial',
								path: 'aptos-move/move-examples/move-tutorial',
								children: [
									{
										name: 'diagrams',
										path: 'aptos-move/move-examples/move-tutorial/diagrams',
										children: []
									},
									{
										name: 'step_1',
										path: 'aptos-move/move-examples/move-tutorial/step_1',
										children: [
											{
												name: 'basic_coin',
												path: 'aptos-move/move-examples/move-tutorial/step_1/basic_coin',
												children: [
													{
														name: 'sources',
														path: 'aptos-move/move-examples/move-tutorial/step_1/basic_coin/sources',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'step_2',
										path: 'aptos-move/move-examples/move-tutorial/step_2',
										children: [
											{
												name: 'basic_coin',
												path: 'aptos-move/move-examples/move-tutorial/step_2/basic_coin',
												children: [
													{
														name: 'sources',
														path: 'aptos-move/move-examples/move-tutorial/step_2/basic_coin/sources',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'step_2_sol',
										path: 'aptos-move/move-examples/move-tutorial/step_2_sol',
										children: [
											{
												name: 'basic_coin',
												path: 'aptos-move/move-examples/move-tutorial/step_2_sol/basic_coin',
												children: [
													{
														name: 'sources',
														path: 'aptos-move/move-examples/move-tutorial/step_2_sol/basic_coin/sources',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'step_3',
										path: 'aptos-move/move-examples/move-tutorial/step_3',
										children: []
									},
									{
										name: 'step_4',
										path: 'aptos-move/move-examples/move-tutorial/step_4',
										children: [
											{
												name: 'basic_coin',
												path: 'aptos-move/move-examples/move-tutorial/step_4/basic_coin',
												children: [
													{
														name: 'sources',
														path: 'aptos-move/move-examples/move-tutorial/step_4/basic_coin/sources',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'step_4_sol',
										path: 'aptos-move/move-examples/move-tutorial/step_4_sol',
										children: [
											{
												name: 'basic_coin',
												path: 'aptos-move/move-examples/move-tutorial/step_4_sol/basic_coin',
												children: [
													{
														name: 'sources',
														path: 'aptos-move/move-examples/move-tutorial/step_4_sol/basic_coin/sources',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'step_5',
										path: 'aptos-move/move-examples/move-tutorial/step_5',
										children: [
											{
												name: 'basic_coin',
												path: 'aptos-move/move-examples/move-tutorial/step_5/basic_coin',
												children: [
													{
														name: 'sources',
														path: 'aptos-move/move-examples/move-tutorial/step_5/basic_coin/sources',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'step_5_sol',
										path: 'aptos-move/move-examples/move-tutorial/step_5_sol',
										children: [
											{
												name: 'basic_coin',
												path: 'aptos-move/move-examples/move-tutorial/step_5_sol/basic_coin',
												children: [
													{
														name: 'sources',
														path: 'aptos-move/move-examples/move-tutorial/step_5_sol/basic_coin/sources',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'step_6',
										path: 'aptos-move/move-examples/move-tutorial/step_6',
										children: [
											{
												name: 'basic_coin',
												path: 'aptos-move/move-examples/move-tutorial/step_6/basic_coin',
												children: [
													{
														name: 'sources',
														path: 'aptos-move/move-examples/move-tutorial/step_6/basic_coin/sources',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'step_7',
										path: 'aptos-move/move-examples/move-tutorial/step_7',
										children: [
											{
												name: 'basic_coin',
												path: 'aptos-move/move-examples/move-tutorial/step_7/basic_coin',
												children: [
													{
														name: 'sources',
														path: 'aptos-move/move-examples/move-tutorial/step_7/basic_coin/sources',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'step_8',
										path: 'aptos-move/move-examples/move-tutorial/step_8',
										children: [
											{
												name: 'basic_coin',
												path: 'aptos-move/move-examples/move-tutorial/step_8/basic_coin',
												children: [
													{
														name: 'sources',
														path: 'aptos-move/move-examples/move-tutorial/step_8/basic_coin/sources',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'step_8_sol',
										path: 'aptos-move/move-examples/move-tutorial/step_8_sol',
										children: [
											{
												name: 'basic_coin',
												path: 'aptos-move/move-examples/move-tutorial/step_8_sol/basic_coin',
												children: [
													{
														name: 'sources',
														path: 'aptos-move/move-examples/move-tutorial/step_8_sol/basic_coin/sources',
														children: []
													}
												]
											}
										]
									}
								]
							},
							{
								name: 'my_first_dapp',
								path: 'aptos-move/move-examples/my_first_dapp',
								children: [
									{
										name: 'contract',
										path: 'aptos-move/move-examples/my_first_dapp/contract',
										children: [
											{
												name: 'sources',
												path: 'aptos-move/move-examples/my_first_dapp/contract/sources',
												children: []
											}
										]
									},
									{
										name: 'frontend',
										path: 'aptos-move/move-examples/my_first_dapp/frontend',
										children: [
											{
												name: 'public',
												path: 'aptos-move/move-examples/my_first_dapp/frontend/public',
												children: [
													{
														name: 'icons',
														path: 'aptos-move/move-examples/my_first_dapp/frontend/public/icons',
														children: []
													}
												]
											},
											{
												name: 'scripts',
												path: 'aptos-move/move-examples/my_first_dapp/frontend/scripts',
												children: [
													{
														name: 'move',
														path: 'aptos-move/move-examples/my_first_dapp/frontend/scripts/move',
														children: []
													}
												]
											},
											{
												name: 'src',
												path: 'aptos-move/move-examples/my_first_dapp/frontend/src',
												children: [
													{
														name: 'components',
														path: 'aptos-move/move-examples/my_first_dapp/frontend/src/components',
														children: [
															{
																name: 'ui',
																path: 'aptos-move/move-examples/my_first_dapp/frontend/src/components/ui',
																children: []
															}
														]
													},
													{
														name: 'lib',
														path: 'aptos-move/move-examples/my_first_dapp/frontend/src/lib',
														children: []
													},
													{
														name: 'utils',
														path: 'aptos-move/move-examples/my_first_dapp/frontend/src/utils',
														children: []
													}
												]
											}
										]
									}
								]
							},
							{
								name: 'on_chain_dice',
								path: 'aptos-move/move-examples/on_chain_dice',
								children: [
									{
										name: 'sources',
										path: 'aptos-move/move-examples/on_chain_dice/sources',
										children: []
									}
								]
							},
							{
								name: 'package_manager',
								path: 'aptos-move/move-examples/package_manager',
								children: [
									{
										name: 'sources',
										path: 'aptos-move/move-examples/package_manager/sources',
										children: [
											{
												name: 'tests',
												path: 'aptos-move/move-examples/package_manager/sources/tests',
												children: []
											}
										]
									}
								]
							},
							{
								name: 'post_mint_reveal_nft',
								path: 'aptos-move/move-examples/post_mint_reveal_nft',
								children: [
									{
										name: 'sources',
										path: 'aptos-move/move-examples/post_mint_reveal_nft/sources',
										children: []
									}
								]
							},
							{
								name: 'pyth',
								path: 'aptos-move/move-examples/pyth',
								children: [
									{
										name: 'sources',
										path: 'aptos-move/move-examples/pyth/sources',
										children: []
									}
								]
							},
							{
								name: 'raffle',
								path: 'aptos-move/move-examples/raffle',
								children: [
									{
										name: 'scripts',
										path: 'aptos-move/move-examples/raffle/scripts',
										children: []
									},
									{
										name: 'sources',
										path: 'aptos-move/move-examples/raffle/sources',
										children: []
									}
								]
							},
							{
								name: 'resource_account',
								path: 'aptos-move/move-examples/resource_account',
								children: [
									{
										name: 'sources',
										path: 'aptos-move/move-examples/resource_account/sources',
										children: []
									}
								]
							},
							{
								name: 'resource_groups',
								path: 'aptos-move/move-examples/resource_groups',
								children: [
									{
										name: 'primary',
										path: 'aptos-move/move-examples/resource_groups/primary',
										children: [
											{
												name: 'sources',
												path: 'aptos-move/move-examples/resource_groups/primary/sources',
												children: []
											}
										]
									},
									{
										name: 'secondary',
										path: 'aptos-move/move-examples/resource_groups/secondary',
										children: [
											{
												name: 'sources',
												path: 'aptos-move/move-examples/resource_groups/secondary/sources',
												children: []
											}
										]
									}
								]
							},
							{
								name: 'rewards_pool',
								path: 'aptos-move/move-examples/rewards_pool',
								children: [
									{
										name: 'sources',
										path: 'aptos-move/move-examples/rewards_pool/sources',
										children: [
											{
												name: 'tests',
												path: 'aptos-move/move-examples/rewards_pool/sources/tests',
												children: []
											}
										]
									}
								]
							},
							{
								name: 'ring_deque',
								path: 'aptos-move/move-examples/ring_deque',
								children: [
									{
										name: 'sources',
										path: 'aptos-move/move-examples/ring_deque/sources',
										children: []
									}
								]
							},
							{
								name: 'scripts',
								path: 'aptos-move/move-examples/scripts',
								children: [
									{
										name: 'minter',
										path: 'aptos-move/move-examples/scripts/minter',
										children: [
											{
												name: 'build',
												path: 'aptos-move/move-examples/scripts/minter/build',
												children: [
													{
														name: 'Minter',
														path: 'aptos-move/move-examples/scripts/minter/build/Minter',
														children: [
															{
																name: 'bytecode_scripts',
																path: 'aptos-move/move-examples/scripts/minter/build/Minter/bytecode_scripts',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'sources',
												path: 'aptos-move/move-examples/scripts/minter/sources',
												children: []
											}
										]
									},
									{
										name: 'too_large',
										path: 'aptos-move/move-examples/scripts/too_large',
										children: [
											{
												name: 'sources',
												path: 'aptos-move/move-examples/scripts/too_large/sources',
												children: []
											}
										]
									},
									{
										name: 'two_by_two_transfer',
										path: 'aptos-move/move-examples/scripts/two_by_two_transfer',
										children: [
											{
												name: 'sources',
												path: 'aptos-move/move-examples/scripts/two_by_two_transfer/sources',
												children: []
											}
										]
									}
								]
							},
							{
								name: 'shared_account',
								path: 'aptos-move/move-examples/shared_account',
								children: [
									{
										name: 'sources',
										path: 'aptos-move/move-examples/shared_account/sources',
										children: []
									}
								]
							},
							{
								name: 'signed_int',
								path: 'aptos-move/move-examples/signed_int',
								children: [
									{
										name: 'calculator',
										path: 'aptos-move/move-examples/signed_int/calculator',
										children: [
											{
												name: 'sources',
												path: 'aptos-move/move-examples/signed_int/calculator/sources',
												children: []
											}
										]
									}
								]
							},
							{
								name: 'split_transfer',
								path: 'aptos-move/move-examples/split_transfer',
								children: [
									{
										name: 'sources',
										path: 'aptos-move/move-examples/split_transfer/sources',
										children: []
									}
								]
							},
							{
								name: 'src',
								path: 'aptos-move/move-examples/src',
								children: []
							},
							{
								name: 'staking',
								path: 'aptos-move/move-examples/staking',
								children: [
									{
										name: 'sources',
										path: 'aptos-move/move-examples/staking/sources',
										children: []
									},
									{
										name: 'tests',
										path: 'aptos-move/move-examples/staking/tests',
										children: []
									}
								]
							},
							{
								name: 'swap',
								path: 'aptos-move/move-examples/swap',
								children: [
									{
										name: 'sources',
										path: 'aptos-move/move-examples/swap/sources',
										children: [
											{
												name: 'tests',
												path: 'aptos-move/move-examples/swap/sources/tests',
												children: []
											}
										]
									}
								]
							},
							{
								name: 'tests',
								path: 'aptos-move/move-examples/tests',
								children: []
							},
							{
								name: 'tic-tac-toe',
								path: 'aptos-move/move-examples/tic-tac-toe',
								children: [
									{
										name: 'sources',
										path: 'aptos-move/move-examples/tic-tac-toe/sources',
										children: []
									}
								]
							},
							{
								name: 'token_objects',
								path: 'aptos-move/move-examples/token_objects',
								children: [
									{
										name: 'ambassador',
										path: 'aptos-move/move-examples/token_objects/ambassador',
										children: [
											{
												name: 'sources',
												path: 'aptos-move/move-examples/token_objects/ambassador/sources',
												children: []
											}
										]
									},
									{
										name: 'guild',
										path: 'aptos-move/move-examples/token_objects/guild',
										children: [
											{
												name: 'sources',
												path: 'aptos-move/move-examples/token_objects/guild/sources',
												children: []
											}
										]
									},
									{
										name: 'hero',
										path: 'aptos-move/move-examples/token_objects/hero',
										children: [
											{
												name: 'sources',
												path: 'aptos-move/move-examples/token_objects/hero/sources',
												children: []
											}
										]
									},
									{
										name: 'knight',
										path: 'aptos-move/move-examples/token_objects/knight',
										children: [
											{
												name: 'sources',
												path: 'aptos-move/move-examples/token_objects/knight/sources',
												children: []
											}
										]
									},
									{
										name: 'token_lockup',
										path: 'aptos-move/move-examples/token_objects/token_lockup',
										children: [
											{
												name: 'sources',
												path: 'aptos-move/move-examples/token_objects/token_lockup/sources',
												children: []
											}
										]
									}
								]
							},
							{
								name: 'upgrade_and_govern',
								path: 'aptos-move/move-examples/upgrade_and_govern',
								children: [
									{
										name: 'genesis',
										path: 'aptos-move/move-examples/upgrade_and_govern/genesis',
										children: [
											{
												name: 'sources',
												path: 'aptos-move/move-examples/upgrade_and_govern/genesis/sources',
												children: []
											}
										]
									},
									{
										name: 'upgrade',
										path: 'aptos-move/move-examples/upgrade_and_govern/upgrade',
										children: [
											{
												name: 'scripts',
												path: 'aptos-move/move-examples/upgrade_and_govern/upgrade/scripts',
												children: []
											},
											{
												name: 'sources',
												path: 'aptos-move/move-examples/upgrade_and_govern/upgrade/sources',
												children: []
											}
										]
									}
								]
							},
							{
								name: 'vector_pushback',
								path: 'aptos-move/move-examples/vector_pushback',
								children: [
									{
										name: 'sources',
										path: 'aptos-move/move-examples/vector_pushback/sources',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'mvhashmap',
						path: 'aptos-move/mvhashmap',
						crateNames: ['aptos-mvhashmap'],
						children: [
							{
								name: 'src',
								path: 'aptos-move/mvhashmap/src',
								children: [
									{
										name: 'unit_tests',
										path: 'aptos-move/mvhashmap/src/unit_tests',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'package-builder',
						path: 'aptos-move/package-builder',
						crateNames: ['aptos-package-builder'],
						children: [
							{
								name: 'src',
								path: 'aptos-move/package-builder/src',
								children: []
							}
						]
					},
					{
						name: 'replay-benchmark',
						path: 'aptos-move/replay-benchmark',
						crateNames: ['aptos-replay-benchmark'],
						children: [
							{
								name: 'src',
								path: 'aptos-move/replay-benchmark/src',
								children: [
									{
										name: 'commands',
										path: 'aptos-move/replay-benchmark/src/commands',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'script-composer',
						path: 'aptos-move/script-composer',
						crateNames: ['aptos-dynamic-transaction-composer'],
						children: [
							{
								name: 'src',
								path: 'aptos-move/script-composer/src',
								children: [
									{
										name: 'tests',
										path: 'aptos-move/script-composer/src/tests',
										children: [
											{
												name: 'test_modules',
												path: 'aptos-move/script-composer/src/tests/test_modules',
												children: [
													{
														name: 'sources',
														path: 'aptos-move/script-composer/src/tests/test_modules/sources',
														children: []
													}
												]
											}
										]
									}
								]
							}
						]
					},
					{
						name: 'vm-genesis',
						path: 'aptos-move/vm-genesis',
						crateNames: ['aptos-vm-genesis'],
						children: [
							{
								name: 'src',
								path: 'aptos-move/vm-genesis/src',
								children: []
							}
						]
					}
				]
			},
			{
				name: 'aptos-node',
				path: 'aptos-node',
				crateNames: ['aptos-node'],
				children: [
					{
						name: 'src',
						path: 'aptos-node/src',
						children: []
					}
				]
			},
			{
				name: 'buildtools',
				path: 'buildtools',
				children: [
					{
						name: 'packer',
						path: 'buildtools/packer',
						children: []
					}
				]
			},
			{
				name: 'config',
				path: 'config',
				crateNames: ['aptos-config'],
				children: [
					{
						name: 'global-constants',
						path: 'config/global-constants',
						crateNames: ['aptos-global-constants'],
						children: [
							{
								name: 'src',
								path: 'config/global-constants/src',
								children: []
							}
						]
					},
					{
						name: 'src',
						path: 'config/src',
						children: [
							{
								name: 'config',
								path: 'config/src/config',
								children: [
									{
										name: 'test_data',
										path: 'config/src/config/test_data',
										children: []
									}
								]
							}
						]
					}
				]
			},
			{
				name: 'consensus',
				path: 'consensus',
				crateNames: ['aptos-consensus'],
				children: [
					{
						name: 'consensus-types',
						path: 'consensus/consensus-types',
						crateNames: ['aptos-consensus-types'],
						children: [
							{
								name: 'src',
								path: 'consensus/consensus-types/src',
								children: [
									{
										name: 'pipeline',
										path: 'consensus/consensus-types/src/pipeline',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'safety-rules',
						path: 'consensus/safety-rules',
						crateNames: ['aptos-safety-rules', 'safety_rules'],
						children: [
							{
								name: 'benches',
								path: 'consensus/safety-rules/benches',
								children: []
							},
							{
								name: 'src',
								path: 'consensus/safety-rules/src',
								children: [
									{
										name: 'tests',
										path: 'consensus/safety-rules/src/tests',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'src',
						path: 'consensus/src',
						children: [
							{
								name: 'block_storage',
								path: 'consensus/src/block_storage',
								children: [
									{
										name: 'execution_pool',
										path: 'consensus/src/block_storage/execution_pool',
										children: []
									}
								]
							},
							{
								name: 'consensus_observer',
								path: 'consensus/src/consensus_observer',
								children: [
									{
										name: 'common',
										path: 'consensus/src/consensus_observer/common',
										children: []
									},
									{
										name: 'network',
										path: 'consensus/src/consensus_observer/network',
										children: []
									},
									{
										name: 'observer',
										path: 'consensus/src/consensus_observer/observer',
										children: []
									},
									{
										name: 'publisher',
										path: 'consensus/src/consensus_observer/publisher',
										children: []
									}
								]
							},
							{
								name: 'consensusdb',
								path: 'consensus/src/consensusdb',
								children: [
									{
										name: 'schema',
										path: 'consensus/src/consensusdb/schema',
										children: [
											{
												name: 'block',
												path: 'consensus/src/consensusdb/schema/block',
												children: []
											},
											{
												name: 'dag',
												path: 'consensus/src/consensusdb/schema/dag',
												children: []
											},
											{
												name: 'quorum_certificate',
												path: 'consensus/src/consensusdb/schema/quorum_certificate',
												children: []
											},
											{
												name: 'single_entry',
												path: 'consensus/src/consensusdb/schema/single_entry',
												children: []
											}
										]
									}
								]
							},
							{
								name: 'dag',
								path: 'consensus/src/dag',
								children: [
									{
										name: 'anchor_election',
										path: 'consensus/src/dag/anchor_election',
										children: []
									},
									{
										name: 'health',
										path: 'consensus/src/dag/health',
										children: []
									},
									{
										name: 'observability',
										path: 'consensus/src/dag/observability',
										children: []
									},
									{
										name: 'tests',
										path: 'consensus/src/dag/tests',
										children: []
									}
								]
							},
							{
								name: 'epoch_manager',
								path: 'consensus/src/epoch_manager',
								children: []
							},
							{
								name: 'liveness',
								path: 'consensus/src/liveness',
								children: []
							},
							{
								name: 'payload_client',
								path: 'consensus/src/payload_client',
								children: [
									{
										name: 'user',
										path: 'consensus/src/payload_client/user',
										children: []
									}
								]
							},
							{
								name: 'payload_manager',
								path: 'consensus/src/payload_manager',
								children: []
							},
							{
								name: 'pipeline',
								path: 'consensus/src/pipeline',
								children: [
									{
										name: 'tests',
										path: 'consensus/src/pipeline/tests',
										children: []
									}
								]
							},
							{
								name: 'quorum_store',
								path: 'consensus/src/quorum_store',
								children: [
									{
										name: 'tests',
										path: 'consensus/src/quorum_store/tests',
										children: []
									}
								]
							},
							{
								name: 'rand',
								path: 'consensus/src/rand',
								children: [
									{
										name: 'dkg',
										path: 'consensus/src/rand/dkg',
										children: []
									},
									{
										name: 'rand_gen',
										path: 'consensus/src/rand/rand_gen',
										children: [
											{
												name: 'storage',
												path: 'consensus/src/rand/rand_gen/storage',
												children: []
											}
										]
									},
									{
										name: 'secret_sharing',
										path: 'consensus/src/rand/secret_sharing',
										children: [
											{
												name: 'storage',
												path: 'consensus/src/rand/secret_sharing/storage',
												children: []
											}
										]
									}
								]
							},
							{
								name: 'round_manager_tests',
								path: 'consensus/src/round_manager_tests',
								children: []
							},
							{
								name: 'test_utils',
								path: 'consensus/src/test_utils',
								children: []
							},
							{
								name: 'transaction_shuffler',
								path: 'consensus/src/transaction_shuffler',
								children: [
									{
										name: 'use_case_aware',
										path: 'consensus/src/transaction_shuffler/use_case_aware',
										children: [
											{
												name: 'tests',
												path: 'consensus/src/transaction_shuffler/use_case_aware/tests',
												children: []
											}
										]
									}
								]
							},
							{
								name: 'twins',
								path: 'consensus/src/twins',
								children: []
							},
							{
								name: 'util',
								path: 'consensus/src/util',
								children: []
							}
						]
					}
				]
			},
			{
				name: 'crates',
				path: 'crates',
				children: [
					{
						name: 'aptos',
						path: 'crates/aptos',
						crateNames: ['aptos'],
						children: [
							{
								name: 'debug-move-example',
								path: 'crates/aptos/debug-move-example',
								children: [
									{
										name: 'sources',
										path: 'crates/aptos/debug-move-example/sources',
										children: []
									}
								]
							},
							{
								name: 'e2e',
								path: 'crates/aptos/e2e',
								children: [
									{
										name: 'cases',
										path: 'crates/aptos/e2e/cases',
										children: []
									}
								]
							},
							{
								name: 'homebrew',
								path: 'crates/aptos/homebrew',
								children: []
							},
							{
								name: 'scripts',
								path: 'crates/aptos/scripts',
								children: []
							},
							{
								name: 'src',
								path: 'crates/aptos/src',
								children: [
									{
										name: 'account',
										path: 'crates/aptos/src/account',
										children: []
									},
									{
										name: 'common',
										path: 'crates/aptos/src/common',
										children: []
									},
									{
										name: 'config',
										path: 'crates/aptos/src/config',
										children: []
									},
									{
										name: 'genesis',
										path: 'crates/aptos/src/genesis',
										children: []
									},
									{
										name: 'governance',
										path: 'crates/aptos/src/governance',
										children: []
									},
									{
										name: 'node',
										path: 'crates/aptos/src/node',
										children: [
											{
												name: 'analyze',
												path: 'crates/aptos/src/node/analyze',
												children: []
											},
											{
												name: 'local_testnet',
												path: 'crates/aptos/src/node/local_testnet',
												children: []
											}
										]
									},
									{
										name: 'op',
										path: 'crates/aptos/src/op',
										children: []
									},
									{
										name: 'stake',
										path: 'crates/aptos/src/stake',
										children: []
									},
									{
										name: 'test',
										path: 'crates/aptos/src/test',
										children: []
									},
									{
										name: 'update',
										path: 'crates/aptos/src/update',
										children: []
									},
									{
										name: 'workspace',
										path: 'crates/aptos/src/workspace',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'aptos-admin-service',
						path: 'crates/aptos-admin-service',
						crateNames: ['aptos-admin-service'],
						children: [
							{
								name: 'src',
								path: 'crates/aptos-admin-service/src',
								children: [
									{
										name: 'server',
										path: 'crates/aptos-admin-service/src/server',
										children: [
											{
												name: 'consensus',
												path: 'crates/aptos-admin-service/src/server/consensus',
												children: []
											},
											{
												name: 'mempool',
												path: 'crates/aptos-admin-service/src/server/mempool',
												children: []
											}
										]
									}
								]
							}
						]
					},
					{
						name: 'aptos-api-tester',
						path: 'crates/aptos-api-tester',
						crateNames: ['aptos-api-tester'],
						children: [
							{
								name: 'src',
								path: 'crates/aptos-api-tester/src',
								children: [
									{
										name: 'tests',
										path: 'crates/aptos-api-tester/src/tests',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'aptos-batch-encryption',
						path: 'crates/aptos-batch-encryption',
						crateNames: [
							'aptos-batch-encryption',
							'aptos_batch_encryption',
							'fk_algorithm',
							'multi_point_eval',
							'fptx',
							'fptx_succinct',
							'msm'
						],
						children: [
							{
								name: 'benches',
								path: 'crates/aptos-batch-encryption/benches',
								children: []
							},
							{
								name: 'src',
								path: 'crates/aptos-batch-encryption/src',
								children: [
									{
										name: 'schemes',
										path: 'crates/aptos-batch-encryption/src/schemes',
										children: []
									},
									{
										name: 'shared',
										path: 'crates/aptos-batch-encryption/src/shared',
										children: [
											{
												name: 'algebra',
												path: 'crates/aptos-batch-encryption/src/shared/algebra',
												children: []
											},
											{
												name: 'ciphertext',
												path: 'crates/aptos-batch-encryption/src/shared/ciphertext',
												children: []
											}
										]
									},
									{
										name: 'tests',
										path: 'crates/aptos-batch-encryption/src/tests',
										children: [
											{
												name: 'smoke',
												path: 'crates/aptos-batch-encryption/src/tests/smoke',
												children: []
											}
										]
									}
								]
							}
						]
					},
					{
						name: 'aptos-bcs-utils',
						path: 'crates/aptos-bcs-utils',
						crateNames: ['aptos-bcs-utils'],
						children: [
							{
								name: 'src',
								path: 'crates/aptos-bcs-utils/src',
								children: []
							}
						]
					},
					{
						name: 'aptos-bitvec',
						path: 'crates/aptos-bitvec',
						crateNames: ['aptos-bitvec'],
						children: [
							{
								name: 'src',
								path: 'crates/aptos-bitvec/src',
								children: []
							}
						]
					},
					{
						name: 'aptos-build-info',
						path: 'crates/aptos-build-info',
						crateNames: ['aptos-build-info'],
						children: [
							{
								name: 'src',
								path: 'crates/aptos-build-info/src',
								children: []
							}
						]
					},
					{
						name: 'aptos-cli-common',
						path: 'crates/aptos-cli-common',
						crateNames: ['aptos-cli-common'],
						children: [
							{
								name: 'src',
								path: 'crates/aptos-cli-common/src',
								children: []
							}
						]
					},
					{
						name: 'aptos-collections',
						path: 'crates/aptos-collections',
						crateNames: ['aptos-collections'],
						children: [
							{
								name: 'src',
								path: 'crates/aptos-collections/src',
								children: []
							}
						]
					},
					{
						name: 'aptos-compression',
						path: 'crates/aptos-compression',
						crateNames: ['aptos-compression'],
						children: [
							{
								name: 'src',
								path: 'crates/aptos-compression/src',
								children: []
							}
						]
					},
					{
						name: 'aptos-crypto',
						path: 'crates/aptos-crypto',
						crateNames: [
							'aptos-crypto',
							'ark_batch_mul',
							'ark_bls12_381',
							'ark_bn254',
							'ark_groth16',
							'ark_rand',
							'bls12381',
							'bulletproofs',
							'ed25519',
							'hash',
							'hash_pair',
							'noise',
							'random',
							'ristretto255',
							'secp256k1',
							'slh_dsa_sha2_128s',
							'is_blstrs_constant_time',
							'is_zkcrypto_constant_time'
						],
						children: [
							{
								name: 'benches',
								path: 'crates/aptos-crypto/benches',
								children: []
							},
							{
								name: 'examples',
								path: 'crates/aptos-crypto/examples',
								children: []
							},
							{
								name: 'proptest-regressions',
								path: 'crates/aptos-crypto/proptest-regressions',
								children: [
									{
										name: 'unit_tests',
										path: 'crates/aptos-crypto/proptest-regressions/unit_tests',
										children: []
									}
								]
							},
							{
								name: 'src',
								path: 'crates/aptos-crypto/src',
								children: [
									{
										name: 'arkworks',
										path: 'crates/aptos-crypto/src/arkworks',
										children: []
									},
									{
										name: 'asymmetric_encryption',
										path: 'crates/aptos-crypto/src/asymmetric_encryption',
										children: []
									},
									{
										name: 'bls12381',
										path: 'crates/aptos-crypto/src/bls12381',
										children: []
									},
									{
										name: 'blstrs',
										path: 'crates/aptos-crypto/src/blstrs',
										children: []
									},
									{
										name: 'bulletproofs',
										path: 'crates/aptos-crypto/src/bulletproofs',
										children: []
									},
									{
										name: 'constant_time',
										path: 'crates/aptos-crypto/src/constant_time',
										children: []
									},
									{
										name: 'ed25519',
										path: 'crates/aptos-crypto/src/ed25519',
										children: []
									},
									{
										name: 'elgamal',
										path: 'crates/aptos-crypto/src/elgamal',
										children: []
									},
									{
										name: 'poseidon_bn254',
										path: 'crates/aptos-crypto/src/poseidon_bn254',
										children: []
									},
									{
										name: 'secp256r1_ecdsa',
										path: 'crates/aptos-crypto/src/secp256r1_ecdsa',
										children: []
									},
									{
										name: 'slh_dsa_sha2_128s',
										path: 'crates/aptos-crypto/src/slh_dsa_sha2_128s',
										children: []
									},
									{
										name: 'traits',
										path: 'crates/aptos-crypto/src/traits',
										children: []
									},
									{
										name: 'unit_tests',
										path: 'crates/aptos-crypto/src/unit_tests',
										children: [
											{
												name: 'compilation',
												path: 'crates/aptos-crypto/src/unit_tests/compilation',
												children: []
											}
										]
									}
								]
							},
							{
								name: 'test_vectors',
								path: 'crates/aptos-crypto/test_vectors',
								children: []
							}
						]
					},
					{
						name: 'aptos-crypto-derive',
						path: 'crates/aptos-crypto-derive',
						crateNames: ['aptos-crypto-derive'],
						children: [
							{
								name: 'src',
								path: 'crates/aptos-crypto-derive/src',
								children: []
							}
						]
					},
					{
						name: 'aptos-debugger',
						path: 'crates/aptos-debugger',
						crateNames: ['aptos-debugger'],
						children: [
							{
								name: 'src',
								path: 'crates/aptos-debugger/src',
								children: []
							}
						]
					},
					{
						name: 'aptos-dkg',
						path: 'crates/aptos-dkg',
						crateNames: [
							'aptos-dkg',
							'bsgs',
							'crypto',
							'lagrange',
							'ldt',
							'msm',
							'pcs',
							'pvss',
							'range_proof',
							'serialization',
							'weighted_vuf'
						],
						children: [
							{
								name: 'benches',
								path: 'crates/aptos-dkg/benches',
								children: []
							},
							{
								name: 'src',
								path: 'crates/aptos-dkg/src',
								children: [
									{
										name: 'dlog',
										path: 'crates/aptos-dkg/src/dlog',
										children: []
									},
									{
										name: 'pcs',
										path: 'crates/aptos-dkg/src/pcs',
										children: []
									},
									{
										name: 'pvss',
										path: 'crates/aptos-dkg/src/pvss',
										children: [
											{
												name: 'chunky',
												path: 'crates/aptos-dkg/src/pvss/chunky',
												children: []
											},
											{
												name: 'das',
												path: 'crates/aptos-dkg/src/pvss/das',
												children: []
											},
											{
												name: 'insecure_field',
												path: 'crates/aptos-dkg/src/pvss/insecure_field',
												children: []
											},
											{
												name: 'signed',
												path: 'crates/aptos-dkg/src/pvss/signed',
												children: []
											},
											{
												name: 'traits',
												path: 'crates/aptos-dkg/src/pvss/traits',
												children: []
											},
											{
												name: 'weighted',
												path: 'crates/aptos-dkg/src/pvss/weighted',
												children: []
											}
										]
									},
									{
										name: 'range_proofs',
										path: 'crates/aptos-dkg/src/range_proofs',
										children: []
									},
									{
										name: 'sigma_protocol',
										path: 'crates/aptos-dkg/src/sigma_protocol',
										children: [
											{
												name: 'homomorphism',
												path: 'crates/aptos-dkg/src/sigma_protocol/homomorphism',
												children: []
											}
										]
									},
									{
										name: 'utils',
										path: 'crates/aptos-dkg/src/utils',
										children: []
									},
									{
										name: 'weighted_vuf',
										path: 'crates/aptos-dkg/src/weighted_vuf',
										children: [
											{
												name: 'bls',
												path: 'crates/aptos-dkg/src/weighted_vuf/bls',
												children: []
											},
											{
												name: 'pinkas',
												path: 'crates/aptos-dkg/src/weighted_vuf/pinkas',
												children: []
											}
										]
									}
								]
							},
							{
								name: 'tests',
								path: 'crates/aptos-dkg/tests',
								children: []
							}
						]
					},
					{
						name: 'aptos-drop-helper',
						path: 'crates/aptos-drop-helper',
						crateNames: ['aptos-drop-helper'],
						children: [
							{
								name: 'src',
								path: 'crates/aptos-drop-helper/src',
								children: []
							}
						]
					},
					{
						name: 'aptos-enum-conversion-derive',
						path: 'crates/aptos-enum-conversion-derive',
						crateNames: ['aptos-enum-conversion-derive'],
						children: [
							{
								name: 'src',
								path: 'crates/aptos-enum-conversion-derive/src',
								children: []
							},
							{
								name: 'tests',
								path: 'crates/aptos-enum-conversion-derive/tests',
								children: [
									{
										name: 'cases',
										path: 'crates/aptos-enum-conversion-derive/tests/cases',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'aptos-faucet',
						path: 'crates/aptos-faucet',
						children: [
							{
								name: 'cli',
								path: 'crates/aptos-faucet/cli',
								crateNames: ['aptos-faucet-cli'],
								children: [
									{
										name: 'src',
										path: 'crates/aptos-faucet/cli/src',
										children: []
									}
								]
							},
							{
								name: 'configs',
								path: 'crates/aptos-faucet/configs',
								children: []
							},
							{
								name: 'core',
								path: 'crates/aptos-faucet/core',
								crateNames: ['aptos-faucet-core'],
								children: [
									{
										name: 'src',
										path: 'crates/aptos-faucet/core/src',
										children: [
											{
												name: 'bypasser',
												path: 'crates/aptos-faucet/core/src/bypasser',
												children: []
											},
											{
												name: 'checkers',
												path: 'crates/aptos-faucet/core/src/checkers',
												children: []
											},
											{
												name: 'common',
												path: 'crates/aptos-faucet/core/src/common',
												children: []
											},
											{
												name: 'endpoints',
												path: 'crates/aptos-faucet/core/src/endpoints',
												children: []
											},
											{
												name: 'funder',
												path: 'crates/aptos-faucet/core/src/funder',
												children: []
											},
											{
												name: 'middleware',
												path: 'crates/aptos-faucet/core/src/middleware',
												children: []
											},
											{
												name: 'server',
												path: 'crates/aptos-faucet/core/src/server',
												children: []
											}
										]
									}
								]
							},
							{
								name: 'doc',
								path: 'crates/aptos-faucet/doc',
								children: []
							},
							{
								name: 'integration-tests',
								path: 'crates/aptos-faucet/integration-tests',
								children: []
							},
							{
								name: 'metrics-server',
								path: 'crates/aptos-faucet/metrics-server',
								crateNames: ['aptos-faucet-metrics-server'],
								children: [
									{
										name: 'src',
										path: 'crates/aptos-faucet/metrics-server/src',
										children: []
									}
								]
							},
							{
								name: 'service',
								path: 'crates/aptos-faucet/service',
								crateNames: ['aptos-faucet-service'],
								children: [
									{
										name: 'src',
										path: 'crates/aptos-faucet/service/src',
										children: []
									}
								]
							},
							{
								name: 'ts-client',
								path: 'crates/aptos-faucet/ts-client',
								children: [
									{
										name: 'src',
										path: 'crates/aptos-faucet/ts-client/src',
										children: [
											{
												name: 'core',
												path: 'crates/aptos-faucet/ts-client/src/core',
												children: []
											},
											{
												name: 'models',
												path: 'crates/aptos-faucet/ts-client/src/models',
												children: []
											},
											{
												name: 'schemas',
												path: 'crates/aptos-faucet/ts-client/src/schemas',
												children: []
											},
											{
												name: 'services',
												path: 'crates/aptos-faucet/ts-client/src/services',
												children: []
											}
										]
									}
								]
							}
						]
					},
					{
						name: 'aptos-genesis',
						path: 'crates/aptos-genesis',
						crateNames: ['aptos-genesis'],
						children: [
							{
								name: 'src',
								path: 'crates/aptos-genesis/src',
								children: []
							}
						]
					},
					{
						name: 'aptos-github-client',
						path: 'crates/aptos-github-client',
						crateNames: ['aptos-github-client'],
						children: [
							{
								name: 'src',
								path: 'crates/aptos-github-client/src',
								children: []
							}
						]
					},
					{
						name: 'aptos-id-generator',
						path: 'crates/aptos-id-generator',
						crateNames: ['aptos-id-generator'],
						children: [
							{
								name: 'src',
								path: 'crates/aptos-id-generator/src',
								children: []
							}
						]
					},
					{
						name: 'aptos-in-memory-cache',
						path: 'crates/aptos-in-memory-cache',
						crateNames: ['aptos-in-memory-cache'],
						children: [
							{
								name: 'src',
								path: 'crates/aptos-in-memory-cache/src',
								children: [
									{
										name: 'caches',
										path: 'crates/aptos-in-memory-cache/src/caches',
										children: []
									}
								]
							},
							{
								name: 'tests',
								path: 'crates/aptos-in-memory-cache/tests',
								children: [
									{
										name: 'common',
										path: 'crates/aptos-in-memory-cache/tests/common',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'aptos-infallible',
						path: 'crates/aptos-infallible',
						crateNames: ['aptos-infallible'],
						children: [
							{
								name: 'src',
								path: 'crates/aptos-infallible/src',
								children: []
							}
						]
					},
					{
						name: 'aptos-inspection-service',
						path: 'crates/aptos-inspection-service',
						crateNames: ['aptos-inspection-service'],
						children: [
							{
								name: 'src',
								path: 'crates/aptos-inspection-service/src',
								children: [
									{
										name: 'server',
										path: 'crates/aptos-inspection-service/src/server',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'aptos-jemalloc',
						path: 'crates/aptos-jemalloc',
						crateNames: ['aptos-jemalloc'],
						children: [
							{
								name: 'src',
								path: 'crates/aptos-jemalloc/src',
								children: []
							}
						]
					},
					{
						name: 'aptos-jwk-consensus',
						path: 'crates/aptos-jwk-consensus',
						crateNames: ['aptos-jwk-consensus'],
						children: [
							{
								name: 'src',
								path: 'crates/aptos-jwk-consensus/src',
								children: [
									{
										name: 'jwk_manager',
										path: 'crates/aptos-jwk-consensus/src/jwk_manager',
										children: []
									},
									{
										name: 'mode',
										path: 'crates/aptos-jwk-consensus/src/mode',
										children: []
									},
									{
										name: 'observation_aggregation',
										path: 'crates/aptos-jwk-consensus/src/observation_aggregation',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'aptos-keygen',
						path: 'crates/aptos-keygen',
						crateNames: ['aptos-keygen'],
						children: [
							{
								name: 'src',
								path: 'crates/aptos-keygen/src',
								children: []
							}
						]
					},
					{
						name: 'aptos-ledger',
						path: 'crates/aptos-ledger',
						crateNames: ['aptos-ledger'],
						children: [
							{
								name: 'src',
								path: 'crates/aptos-ledger/src',
								children: []
							}
						]
					},
					{
						name: 'aptos-localnet',
						path: 'crates/aptos-localnet',
						crateNames: ['aptos-localnet'],
						children: [
							{
								name: 'src',
								path: 'crates/aptos-localnet/src',
								children: []
							}
						]
					},
					{
						name: 'aptos-log-derive',
						path: 'crates/aptos-log-derive',
						crateNames: ['aptos-log-derive'],
						children: [
							{
								name: 'src',
								path: 'crates/aptos-log-derive/src',
								children: []
							}
						]
					},
					{
						name: 'aptos-logger',
						path: 'crates/aptos-logger',
						crateNames: ['aptos-logger'],
						children: [
							{
								name: 'src',
								path: 'crates/aptos-logger/src',
								children: []
							},
							{
								name: 'tests',
								path: 'crates/aptos-logger/tests',
								children: []
							}
						]
					},
					{
						name: 'aptos-metrics-core',
						path: 'crates/aptos-metrics-core',
						crateNames: ['aptos-metrics-core'],
						children: [
							{
								name: 'src',
								path: 'crates/aptos-metrics-core/src',
								children: []
							}
						]
					},
					{
						name: 'aptos-network-checker',
						path: 'crates/aptos-network-checker',
						crateNames: ['aptos-network-checker'],
						children: [
							{
								name: 'src',
								path: 'crates/aptos-network-checker/src',
								children: []
							}
						]
					},
					{
						name: 'aptos-node-identity',
						path: 'crates/aptos-node-identity',
						crateNames: ['aptos-node-identity'],
						children: [
							{
								name: 'src',
								path: 'crates/aptos-node-identity/src',
								children: []
							}
						]
					},
					{
						name: 'aptos-openapi',
						path: 'crates/aptos-openapi',
						crateNames: ['aptos-openapi'],
						children: [
							{
								name: 'src',
								path: 'crates/aptos-openapi/src',
								children: []
							}
						]
					},
					{
						name: 'aptos-profiler',
						path: 'crates/aptos-profiler',
						crateNames: ['aptos-profiler'],
						children: [
							{
								name: 'src',
								path: 'crates/aptos-profiler/src',
								children: []
							}
						]
					},
					{
						name: 'aptos-proptest-helpers',
						path: 'crates/aptos-proptest-helpers',
						crateNames: ['aptos-proptest-helpers'],
						children: [
							{
								name: 'proptest-regressions',
								path: 'crates/aptos-proptest-helpers/proptest-regressions',
								children: [
									{
										name: 'unit_tests',
										path: 'crates/aptos-proptest-helpers/proptest-regressions/unit_tests',
										children: []
									}
								]
							},
							{
								name: 'src',
								path: 'crates/aptos-proptest-helpers/src',
								children: [
									{
										name: 'unit_tests',
										path: 'crates/aptos-proptest-helpers/src/unit_tests',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'aptos-push-metrics',
						path: 'crates/aptos-push-metrics',
						crateNames: ['aptos-push-metrics'],
						children: [
							{
								name: 'src',
								path: 'crates/aptos-push-metrics/src',
								children: []
							}
						]
					},
					{
						name: 'aptos-rest-client',
						path: 'crates/aptos-rest-client',
						crateNames: ['aptos-rest-client'],
						children: [
							{
								name: 'examples',
								path: 'crates/aptos-rest-client/examples',
								children: [
									{
										name: 'account',
										path: 'crates/aptos-rest-client/examples/account',
										children: []
									}
								]
							},
							{
								name: 'src',
								path: 'crates/aptos-rest-client/src',
								children: []
							}
						]
					},
					{
						name: 'aptos-retrier',
						path: 'crates/aptos-retrier',
						crateNames: ['aptos-retrier'],
						children: [
							{
								name: 'src',
								path: 'crates/aptos-retrier/src',
								children: []
							}
						]
					},
					{
						name: 'aptos-rosetta',
						path: 'crates/aptos-rosetta',
						crateNames: ['aptos-rosetta'],
						children: [
							{
								name: 'src',
								path: 'crates/aptos-rosetta/src',
								children: [
									{
										name: 'test',
										path: 'crates/aptos-rosetta/src/test',
										children: []
									},
									{
										name: 'types',
										path: 'crates/aptos-rosetta/src/types',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'aptos-rosetta-cli',
						path: 'crates/aptos-rosetta-cli',
						crateNames: ['aptos-rosetta-cli'],
						children: [
							{
								name: 'src',
								path: 'crates/aptos-rosetta-cli/src',
								children: []
							}
						]
					},
					{
						name: 'aptos-runtimes',
						path: 'crates/aptos-runtimes',
						crateNames: ['aptos-runtimes'],
						children: [
							{
								name: 'src',
								path: 'crates/aptos-runtimes/src',
								children: []
							}
						]
					},
					{
						name: 'aptos-speculative-state-helper',
						path: 'crates/aptos-speculative-state-helper',
						crateNames: ['aptos-speculative-state-helper'],
						children: [
							{
								name: 'src',
								path: 'crates/aptos-speculative-state-helper/src',
								children: [
									{
										name: 'tests',
										path: 'crates/aptos-speculative-state-helper/src/tests',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'aptos-system-utils',
						path: 'crates/aptos-system-utils',
						crateNames: ['aptos-system-utils'],
						children: [
							{
								name: 'src',
								path: 'crates/aptos-system-utils/src',
								children: []
							}
						]
					},
					{
						name: 'aptos-telemetry',
						path: 'crates/aptos-telemetry',
						crateNames: ['aptos-telemetry'],
						children: [
							{
								name: 'src',
								path: 'crates/aptos-telemetry/src',
								children: []
							}
						]
					},
					{
						name: 'aptos-telemetry-service',
						path: 'crates/aptos-telemetry-service',
						crateNames: ['aptos-telemetry-service'],
						children: [
							{
								name: 'e2e-test',
								path: 'crates/aptos-telemetry-service/e2e-test',
								children: [
									{
										name: 'move',
										path: 'crates/aptos-telemetry-service/e2e-test/move',
										children: [
											{
												name: 'sources',
												path: 'crates/aptos-telemetry-service/e2e-test/move/sources',
												children: []
											}
										]
									},
									{
										name: 'test-client',
										path: 'crates/aptos-telemetry-service/e2e-test/test-client',
										crateNames: ['telemetry-test-client'],
										children: [
											{
												name: 'src',
												path: 'crates/aptos-telemetry-service/e2e-test/test-client/src',
												children: []
											}
										]
									}
								]
							},
							{
								name: 'src',
								path: 'crates/aptos-telemetry-service/src',
								children: [
									{
										name: 'clients',
										path: 'crates/aptos-telemetry-service/src/clients',
										children: []
									},
									{
										name: 'tests',
										path: 'crates/aptos-telemetry-service/src/tests',
										children: []
									},
									{
										name: 'types',
										path: 'crates/aptos-telemetry-service/src/types',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'aptos-temppath',
						path: 'crates/aptos-temppath',
						crateNames: ['aptos-temppath'],
						children: [
							{
								name: 'src',
								path: 'crates/aptos-temppath/src',
								children: []
							}
						]
					},
					{
						name: 'aptos-time-service',
						path: 'crates/aptos-time-service',
						crateNames: ['aptos-time-service'],
						children: [
							{
								name: 'src',
								path: 'crates/aptos-time-service/src',
								children: []
							}
						]
					},
					{
						name: 'aptos-token-bucket',
						path: 'crates/aptos-token-bucket',
						crateNames: ['aptos-token-bucket'],
						children: [
							{
								name: 'src',
								path: 'crates/aptos-token-bucket/src',
								children: []
							}
						]
					},
					{
						name: 'aptos-transaction-filters',
						path: 'crates/aptos-transaction-filters',
						crateNames: ['aptos-transaction-filters'],
						children: [
							{
								name: 'src',
								path: 'crates/aptos-transaction-filters/src',
								children: [
									{
										name: 'tests',
										path: 'crates/aptos-transaction-filters/src/tests',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'aptos-transaction-tracing',
						path: 'crates/aptos-transaction-tracing',
						crateNames: ['aptos-transaction-tracing'],
						children: [
							{
								name: 'src',
								path: 'crates/aptos-transaction-tracing/src',
								children: []
							}
						]
					},
					{
						name: 'aptos-warp-webserver',
						path: 'crates/aptos-warp-webserver',
						crateNames: ['aptos-warp-webserver'],
						children: [
							{
								name: 'src',
								path: 'crates/aptos-warp-webserver/src',
								children: []
							}
						]
					},
					{
						name: 'bounded-executor',
						path: 'crates/bounded-executor',
						crateNames: ['aptos-bounded-executor'],
						children: [
							{
								name: 'src',
								path: 'crates/bounded-executor/src',
								children: []
							}
						]
					},
					{
						name: 'channel',
						path: 'crates/channel',
						crateNames: ['aptos-channels'],
						children: [
							{
								name: 'src',
								path: 'crates/channel/src',
								children: []
							},
							{
								name: 'tests',
								path: 'crates/channel/tests',
								children: []
							}
						]
					},
					{
						name: 'crash-handler',
						path: 'crates/crash-handler',
						crateNames: ['aptos-crash-handler'],
						children: [
							{
								name: 'src',
								path: 'crates/crash-handler/src',
								children: []
							},
							{
								name: 'tests',
								path: 'crates/crash-handler/tests',
								children: []
							}
						]
					},
					{
						name: 'fallible',
						path: 'crates/fallible',
						crateNames: ['aptos-fallible'],
						children: [
							{
								name: 'src',
								path: 'crates/fallible/src',
								children: []
							}
						]
					},
					{
						name: 'jwk-utils',
						path: 'crates/jwk-utils',
						crateNames: ['aptos-jwk-utils'],
						children: [
							{
								name: 'src',
								path: 'crates/jwk-utils/src',
								children: []
							}
						]
					},
					{
						name: 'node-resource-metrics',
						path: 'crates/node-resource-metrics',
						crateNames: ['aptos-node-resource-metrics'],
						children: [
							{
								name: 'src',
								path: 'crates/node-resource-metrics/src',
								children: [
									{
										name: 'collectors',
										path: 'crates/node-resource-metrics/src/collectors',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'num-variants',
						path: 'crates/num-variants',
						crateNames: ['aptos-num-variants'],
						children: [
							{
								name: 'src',
								path: 'crates/num-variants/src',
								children: []
							},
							{
								name: 'tests',
								path: 'crates/num-variants/tests',
								children: []
							}
						]
					},
					{
						name: 'proxy',
						path: 'crates/proxy',
						crateNames: ['aptos-proxy'],
						children: [
							{
								name: 'src',
								path: 'crates/proxy/src',
								children: []
							}
						]
					},
					{
						name: 'reliable-broadcast',
						path: 'crates/reliable-broadcast',
						crateNames: ['aptos-reliable-broadcast'],
						children: [
							{
								name: 'src',
								path: 'crates/reliable-broadcast/src',
								children: []
							}
						]
					},
					{
						name: 'short-hex-str',
						path: 'crates/short-hex-str',
						crateNames: ['aptos-short-hex-str'],
						children: [
							{
								name: 'src',
								path: 'crates/short-hex-str/src',
								children: []
							}
						]
					},
					{
						name: 'transaction-emitter',
						path: 'crates/transaction-emitter',
						crateNames: ['aptos-transaction-emitter'],
						children: [
							{
								name: 'src',
								path: 'crates/transaction-emitter/src',
								children: []
							}
						]
					},
					{
						name: 'transaction-emitter-lib',
						path: 'crates/transaction-emitter-lib',
						crateNames: ['aptos-transaction-emitter-lib'],
						children: [
							{
								name: 'src',
								path: 'crates/transaction-emitter-lib/src',
								children: [
									{
										name: 'emitter',
										path: 'crates/transaction-emitter-lib/src/emitter',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'transaction-generator-lib',
						path: 'crates/transaction-generator-lib',
						crateNames: ['aptos-transaction-generator-lib'],
						children: [
							{
								name: 'src',
								path: 'crates/transaction-generator-lib/src',
								children: [
									{
										name: 'publishing',
										path: 'crates/transaction-generator-lib/src/publishing',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'transaction-workloads-lib',
						path: 'crates/transaction-workloads-lib',
						crateNames: ['aptos-transaction-workloads-lib'],
						children: [
							{
								name: 'src',
								path: 'crates/transaction-workloads-lib/src',
								children: []
							}
						]
					},
					{
						name: 'validator-transaction-pool',
						path: 'crates/validator-transaction-pool',
						crateNames: ['aptos-validator-transaction-pool'],
						children: [
							{
								name: 'src',
								path: 'crates/validator-transaction-pool/src',
								children: []
							}
						]
					}
				]
			},
			{
				name: 'dashboards',
				path: 'dashboards',
				children: []
			},
			{
				name: 'devtools',
				path: 'devtools',
				children: [
					{
						name: 'aptos-cargo-cli',
						path: 'devtools/aptos-cargo-cli',
						crateNames: ['aptos-cargo-cli'],
						children: [
							{
								name: 'src',
								path: 'devtools/aptos-cargo-cli/src',
								children: [
									{
										name: 'bin',
										path: 'devtools/aptos-cargo-cli/src/bin',
										children: []
									}
								]
							},
							{
								name: 'tests',
								path: 'devtools/aptos-cargo-cli/tests',
								children: []
							}
						]
					},
					{
						name: 'assets',
						path: 'devtools/assets',
						children: []
					},
					{
						name: 'lints',
						path: 'devtools/lints',
						crateNames: ['aptos_lints'],
						children: [
							{
								name: 'docs',
								path: 'devtools/lints/docs',
								children: []
							},
							{
								name: 'src',
								path: 'devtools/lints/src',
								children: [
									{
										name: 'unsafe_cell_reborrow',
										path: 'devtools/lints/src/unsafe_cell_reborrow',
										children: []
									}
								]
							},
							{
								name: 'ui',
								path: 'devtools/lints/ui',
								children: []
							}
						]
					}
				]
			},
			{
				name: 'dkg',
				path: 'dkg',
				crateNames: ['aptos-dkg-runtime'],
				children: [
					{
						name: 'src',
						path: 'dkg/src',
						children: [
							{
								name: 'chunky',
								path: 'dkg/src/chunky',
								children: [
									{
										name: 'dkg_manager',
										path: 'dkg/src/chunky/dkg_manager',
										children: []
									}
								]
							},
							{
								name: 'dkg_manager',
								path: 'dkg/src/dkg_manager',
								children: []
							},
							{
								name: 'transcript_aggregation',
								path: 'dkg/src/transcript_aggregation',
								children: []
							}
						]
					}
				]
			},
			{
				name: 'docker',
				path: 'docker',
				children: [
					{
						name: '__tests__',
						path: 'docker/__tests__',
						children: []
					},
					{
						name: 'builder',
						path: 'docker/builder',
						children: []
					},
					{
						name: 'compose',
						path: 'docker/compose',
						children: [
							{
								name: 'aptos-node',
								path: 'docker/compose/aptos-node',
								children: []
							},
							{
								name: 'data-restore',
								path: 'docker/compose/data-restore',
								children: []
							},
							{
								name: 'indexer-grpc',
								path: 'docker/compose/indexer-grpc',
								children: []
							},
							{
								name: 'monitoring',
								path: 'docker/compose/monitoring',
								children: [
									{
										name: 'grafana',
										path: 'docker/compose/monitoring/grafana',
										children: [
											{
												name: 'dashboards',
												path: 'docker/compose/monitoring/grafana/dashboards',
												children: []
											}
										]
									}
								]
							},
							{
								name: 'validator-testnet',
								path: 'docker/compose/validator-testnet',
								children: []
							}
						]
					},
					{
						name: 'kind',
						path: 'docker/kind',
						children: []
					},
					{
						name: 'rosetta',
						path: 'docker/rosetta',
						children: []
					},
					{
						name: 'testutils',
						path: 'docker/testutils',
						children: []
					},
					{
						name: 'tools',
						path: 'docker/tools',
						children: []
					}
				]
			},
			{
				name: 'ecosystem',
				path: 'ecosystem',
				children: [
					{
						name: 'indexer-grpc',
						path: 'ecosystem/indexer-grpc',
						children: [
							{
								name: 'configs',
								path: 'ecosystem/indexer-grpc/configs',
								children: []
							},
							{
								name: 'indexer-grpc-cache-worker',
								path: 'ecosystem/indexer-grpc/indexer-grpc-cache-worker',
								crateNames: ['aptos-indexer-grpc-cache-worker'],
								children: [
									{
										name: 'src',
										path: 'ecosystem/indexer-grpc/indexer-grpc-cache-worker/src',
										children: []
									}
								]
							},
							{
								name: 'indexer-grpc-data-service',
								path: 'ecosystem/indexer-grpc/indexer-grpc-data-service',
								crateNames: ['aptos-indexer-grpc-data-service'],
								children: [
									{
										name: 'src',
										path: 'ecosystem/indexer-grpc/indexer-grpc-data-service/src',
										children: []
									}
								]
							},
							{
								name: 'indexer-grpc-data-service-v2',
								path: 'ecosystem/indexer-grpc/indexer-grpc-data-service-v2',
								crateNames: ['aptos-indexer-grpc-data-service-v2'],
								children: [
									{
										name: 'src',
										path: 'ecosystem/indexer-grpc/indexer-grpc-data-service-v2/src',
										children: [
											{
												name: 'live_data_service',
												path: 'ecosystem/indexer-grpc/indexer-grpc-data-service-v2/src/live_data_service',
												children: []
											}
										]
									}
								]
							},
							{
								name: 'indexer-grpc-file-checker',
								path: 'ecosystem/indexer-grpc/indexer-grpc-file-checker',
								crateNames: ['aptos-indexer-grpc-file-checker'],
								children: [
									{
										name: 'src',
										path: 'ecosystem/indexer-grpc/indexer-grpc-file-checker/src',
										children: []
									}
								]
							},
							{
								name: 'indexer-grpc-file-store',
								path: 'ecosystem/indexer-grpc/indexer-grpc-file-store',
								crateNames: ['aptos-indexer-grpc-file-store'],
								children: [
									{
										name: 'src',
										path: 'ecosystem/indexer-grpc/indexer-grpc-file-store/src',
										children: []
									}
								]
							},
							{
								name: 'indexer-grpc-file-store-backfiller',
								path: 'ecosystem/indexer-grpc/indexer-grpc-file-store-backfiller',
								crateNames: ['aptos-indexer-grpc-file-store-backfiller'],
								children: [
									{
										name: 'src',
										path: 'ecosystem/indexer-grpc/indexer-grpc-file-store-backfiller/src',
										children: []
									}
								]
							},
							{
								name: 'indexer-grpc-fullnode',
								path: 'ecosystem/indexer-grpc/indexer-grpc-fullnode',
								crateNames: ['aptos-indexer-grpc-fullnode'],
								children: [
									{
										name: 'src',
										path: 'ecosystem/indexer-grpc/indexer-grpc-fullnode/src',
										children: [
											{
												name: 'tests',
												path: 'ecosystem/indexer-grpc/indexer-grpc-fullnode/src/tests',
												children: []
											}
										]
									}
								]
							},
							{
								name: 'indexer-grpc-gateway',
								path: 'ecosystem/indexer-grpc/indexer-grpc-gateway',
								crateNames: ['aptos-indexer-grpc-gateway'],
								children: [
									{
										name: 'src',
										path: 'ecosystem/indexer-grpc/indexer-grpc-gateway/src',
										children: []
									}
								]
							},
							{
								name: 'indexer-grpc-in-memory-cache-benchmark',
								path: 'ecosystem/indexer-grpc/indexer-grpc-in-memory-cache-benchmark',
								crateNames: ['aptos-indexer-grpc-in-memory-cache-benchmark'],
								children: [
									{
										name: 'src',
										path: 'ecosystem/indexer-grpc/indexer-grpc-in-memory-cache-benchmark/src',
										children: []
									}
								]
							},
							{
								name: 'indexer-grpc-integration-tests',
								path: 'ecosystem/indexer-grpc/indexer-grpc-integration-tests',
								children: [
									{
										name: 'src',
										path: 'ecosystem/indexer-grpc/indexer-grpc-integration-tests/src',
										children: [
											{
												name: 'tests',
												path: 'ecosystem/indexer-grpc/indexer-grpc-integration-tests/src/tests',
												children: []
											}
										]
									}
								]
							},
							{
								name: 'indexer-grpc-manager',
								path: 'ecosystem/indexer-grpc/indexer-grpc-manager',
								crateNames: ['aptos-indexer-grpc-manager'],
								children: [
									{
										name: 'src',
										path: 'ecosystem/indexer-grpc/indexer-grpc-manager/src',
										children: []
									}
								]
							},
							{
								name: 'indexer-grpc-parser',
								path: 'ecosystem/indexer-grpc/indexer-grpc-parser',
								children: [
									{
										name: 'aptos-indexer-processors',
										path: 'ecosystem/indexer-grpc/indexer-grpc-parser/aptos-indexer-processors',
										children: []
									}
								]
							},
							{
								name: 'indexer-grpc-server-framework',
								path: 'ecosystem/indexer-grpc/indexer-grpc-server-framework',
								crateNames: ['aptos-indexer-grpc-server-framework'],
								children: [
									{
										name: 'src',
										path: 'ecosystem/indexer-grpc/indexer-grpc-server-framework/src',
										children: []
									}
								]
							},
							{
								name: 'indexer-grpc-table-info',
								path: 'ecosystem/indexer-grpc/indexer-grpc-table-info',
								crateNames: ['aptos-indexer-grpc-table-info'],
								children: [
									{
										name: 'src',
										path: 'ecosystem/indexer-grpc/indexer-grpc-table-info/src',
										children: [
											{
												name: 'backup_restore',
												path: 'ecosystem/indexer-grpc/indexer-grpc-table-info/src/backup_restore',
												children: []
											}
										]
									}
								]
							},
							{
								name: 'indexer-grpc-utils',
								path: 'ecosystem/indexer-grpc/indexer-grpc-utils',
								crateNames: ['aptos-indexer-grpc-utils'],
								children: [
									{
										name: 'src',
										path: 'ecosystem/indexer-grpc/indexer-grpc-utils/src',
										children: [
											{
												name: 'file_store_operator',
												path: 'ecosystem/indexer-grpc/indexer-grpc-utils/src/file_store_operator',
												children: []
											},
											{
												name: 'file_store_operator_v2',
												path: 'ecosystem/indexer-grpc/indexer-grpc-utils/src/file_store_operator_v2',
												children: []
											},
											{
												name: 'status_page',
												path: 'ecosystem/indexer-grpc/indexer-grpc-utils/src/status_page',
												children: []
											}
										]
									}
								]
							},
							{
								name: 'indexer-grpc-v2-file-store-backfiller',
								path: 'ecosystem/indexer-grpc/indexer-grpc-v2-file-store-backfiller',
								crateNames: ['aptos-indexer-grpc-v2-file-store-backfiller'],
								children: [
									{
										name: 'src',
										path: 'ecosystem/indexer-grpc/indexer-grpc-v2-file-store-backfiller/src',
										children: []
									}
								]
							},
							{
								name: 'indexer-test-transactions',
								path: 'ecosystem/indexer-grpc/indexer-test-transactions',
								crateNames: ['aptos-indexer-test-transactions'],
								children: [
									{
										name: 'src',
										path: 'ecosystem/indexer-grpc/indexer-test-transactions/src',
										children: [
											{
												name: 'json_transactions',
												path: 'ecosystem/indexer-grpc/indexer-test-transactions/src/json_transactions',
												children: [
													{
														name: 'imported_devnet_txns',
														path: 'ecosystem/indexer-grpc/indexer-test-transactions/src/json_transactions/imported_devnet_txns',
														children: []
													},
													{
														name: 'imported_mainnet_txns',
														path: 'ecosystem/indexer-grpc/indexer-test-transactions/src/json_transactions/imported_mainnet_txns',
														children: []
													},
													{
														name: 'imported_testnet_txns',
														path: 'ecosystem/indexer-grpc/indexer-test-transactions/src/json_transactions/imported_testnet_txns',
														children: []
													},
													{
														name: 'scripted_transactions',
														path: 'ecosystem/indexer-grpc/indexer-test-transactions/src/json_transactions/scripted_transactions',
														children: []
													}
												]
											}
										]
									}
								]
							},
							{
								name: 'indexer-transaction-generator',
								path: 'ecosystem/indexer-grpc/indexer-transaction-generator',
								crateNames: ['aptos-indexer-transaction-generator'],
								children: [
									{
										name: 'imported_transactions',
										path: 'ecosystem/indexer-grpc/indexer-transaction-generator/imported_transactions',
										children: [
											{
												name: 'move_fixtures',
												path: 'ecosystem/indexer-grpc/indexer-transaction-generator/imported_transactions/move_fixtures',
												children: [
													{
														name: 'fa_double_transfer',
														path: 'ecosystem/indexer-grpc/indexer-transaction-generator/imported_transactions/move_fixtures/fa_double_transfer',
														children: [
															{
																name: 'sources',
																path: 'ecosystem/indexer-grpc/indexer-transaction-generator/imported_transactions/move_fixtures/fa_double_transfer/sources',
																children: []
															}
														]
													},
													{
														name: 'fa_mint_transfer_burn',
														path: 'ecosystem/indexer-grpc/indexer-transaction-generator/imported_transactions/move_fixtures/fa_mint_transfer_burn',
														children: [
															{
																name: 'sources',
																path: 'ecosystem/indexer-grpc/indexer-transaction-generator/imported_transactions/move_fixtures/fa_mint_transfer_burn/sources',
																children: []
															}
														]
													},
													{
														name: 'simple_user_script',
														path: 'ecosystem/indexer-grpc/indexer-transaction-generator/imported_transactions/move_fixtures/simple_user_script',
														children: [
															{
																name: 'sources',
																path: 'ecosystem/indexer-grpc/indexer-transaction-generator/imported_transactions/move_fixtures/simple_user_script/sources',
																children: []
															}
														]
													},
													{
														name: 'simple_user_script2',
														path: 'ecosystem/indexer-grpc/indexer-transaction-generator/imported_transactions/move_fixtures/simple_user_script2',
														children: [
															{
																name: 'sources',
																path: 'ecosystem/indexer-grpc/indexer-transaction-generator/imported_transactions/move_fixtures/simple_user_script2/sources',
																children: []
															}
														]
													}
												]
											}
										]
									},
									{
										name: 'src',
										path: 'ecosystem/indexer-grpc/indexer-transaction-generator/src',
										children: []
									}
								]
							},
							{
								name: 'transaction-filter',
								path: 'ecosystem/indexer-grpc/transaction-filter',
								crateNames: ['aptos-transaction-filter'],
								children: [
									{
										name: 'fixtures',
										path: 'ecosystem/indexer-grpc/transaction-filter/fixtures',
										children: []
									},
									{
										name: 'src',
										path: 'ecosystem/indexer-grpc/transaction-filter/src',
										children: [
											{
												name: 'filters',
												path: 'ecosystem/indexer-grpc/transaction-filter/src/filters',
												children: []
											},
											{
												name: 'test_lib',
												path: 'ecosystem/indexer-grpc/transaction-filter/src/test_lib',
												children: []
											}
										]
									}
								]
							}
						]
					},
					{
						name: 'nft-metadata-crawler',
						path: 'ecosystem/nft-metadata-crawler',
						crateNames: ['aptos-nft-metadata-crawler'],
						children: [
							{
								name: 'migrations',
								path: 'ecosystem/nft-metadata-crawler/migrations',
								children: [
									{
										name: '00000000000000_diesel_initial_setup',
										path: 'ecosystem/nft-metadata-crawler/migrations/00000000000000_diesel_initial_setup',
										children: []
									},
									{
										name: '2023-09-08-001532_create_tables',
										path: 'ecosystem/nft-metadata-crawler/migrations/2023-09-08-001532_create_tables',
										children: []
									},
									{
										name: '2024-01-31-221845_add_not_parsable_column',
										path: 'ecosystem/nft-metadata-crawler/migrations/2024-01-31-221845_add_not_parsable_column',
										children: []
									},
									{
										name: '2024-02-08-013147_add_last_transaction_version',
										path: 'ecosystem/nft-metadata-crawler/migrations/2024-02-08-013147_add_last_transaction_version',
										children: []
									},
									{
										name: '2024-10-02-062003_add_asset_uploader_requests_table',
										path: 'ecosystem/nft-metadata-crawler/migrations/2024-10-02-062003_add_asset_uploader_requests_table',
										children: []
									}
								]
							},
							{
								name: 'src',
								path: 'ecosystem/nft-metadata-crawler/src',
								children: [
									{
										name: 'asset_uploader',
										path: 'ecosystem/nft-metadata-crawler/src/asset_uploader',
										children: [
											{
												name: 'api',
												path: 'ecosystem/nft-metadata-crawler/src/asset_uploader/api',
												children: []
											},
											{
												name: 'throttler',
												path: 'ecosystem/nft-metadata-crawler/src/asset_uploader/throttler',
												children: []
											},
											{
												name: 'worker',
												path: 'ecosystem/nft-metadata-crawler/src/asset_uploader/worker',
												children: []
											}
										]
									},
									{
										name: 'models',
										path: 'ecosystem/nft-metadata-crawler/src/models',
										children: []
									},
									{
										name: 'parser',
										path: 'ecosystem/nft-metadata-crawler/src/parser',
										children: []
									},
									{
										name: 'utils',
										path: 'ecosystem/nft-metadata-crawler/src/utils',
										children: []
									}
								]
							}
						]
					}
				]
			},
			{
				name: 'execution',
				path: 'execution',
				children: [
					{
						name: 'block-partitioner',
						path: 'execution/block-partitioner',
						crateNames: ['aptos-block-partitioner', 'v2'],
						children: [
							{
								name: 'benches',
								path: 'execution/block-partitioner/benches',
								children: []
							},
							{
								name: 'src',
								path: 'execution/block-partitioner/src',
								children: [
									{
										name: 'pre_partition',
										path: 'execution/block-partitioner/src/pre_partition',
										children: [
											{
												name: 'connected_component',
												path: 'execution/block-partitioner/src/pre_partition/connected_component',
												children: []
											},
											{
												name: 'uniform_partitioner',
												path: 'execution/block-partitioner/src/pre_partition/uniform_partitioner',
												children: []
											}
										]
									},
									{
										name: 'sharded_block_partitioner',
										path: 'execution/block-partitioner/src/sharded_block_partitioner',
										children: []
									},
									{
										name: 'v2',
										path: 'execution/block-partitioner/src/v2',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'executor',
						path: 'execution/executor',
						crateNames: ['aptos-executor', 'data_collection'],
						children: [
							{
								name: 'benches',
								path: 'execution/executor/benches',
								children: []
							},
							{
								name: 'src',
								path: 'execution/executor/src',
								children: [
									{
										name: 'block_executor',
										path: 'execution/executor/src/block_executor',
										children: [
											{
												name: 'block_tree',
												path: 'execution/executor/src/block_executor/block_tree',
												children: []
											}
										]
									},
									{
										name: 'chunk_executor',
										path: 'execution/executor/src/chunk_executor',
										children: []
									},
									{
										name: 'db_bootstrapper',
										path: 'execution/executor/src/db_bootstrapper',
										children: []
									},
									{
										name: 'tests',
										path: 'execution/executor/src/tests',
										children: [
											{
												name: 'mock_vm',
												path: 'execution/executor/src/tests/mock_vm',
												children: []
											}
										]
									},
									{
										name: 'types',
										path: 'execution/executor/src/types',
										children: []
									},
									{
										name: 'workflow',
										path: 'execution/executor/src/workflow',
										children: []
									}
								]
							},
							{
								name: 'tests',
								path: 'execution/executor/tests',
								children: []
							}
						]
					},
					{
						name: 'executor-benchmark',
						path: 'execution/executor-benchmark',
						crateNames: ['aptos-executor-benchmark'],
						children: [
							{
								name: 'src',
								path: 'execution/executor-benchmark/src',
								children: [
									{
										name: 'native',
										path: 'execution/executor-benchmark/src/native',
										children: []
									},
									{
										name: 'scripts',
										path: 'execution/executor-benchmark/src/scripts',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'executor-service',
						path: 'execution/executor-service',
						crateNames: ['aptos-executor-service'],
						children: [
							{
								name: 'src',
								path: 'execution/executor-service/src',
								children: []
							}
						]
					},
					{
						name: 'executor-test-helpers',
						path: 'execution/executor-test-helpers',
						crateNames: ['aptos-executor-test-helpers'],
						children: [
							{
								name: 'src',
								path: 'execution/executor-test-helpers/src',
								children: []
							}
						]
					},
					{
						name: 'executor-types',
						path: 'execution/executor-types',
						crateNames: ['aptos-executor-types', 'default'],
						children: [
							{
								name: 'benches',
								path: 'execution/executor-types/benches',
								children: []
							},
							{
								name: 'src',
								path: 'execution/executor-types/src',
								children: []
							}
						]
					}
				]
			},
			{
				name: 'experimental',
				path: 'experimental',
				children: [
					{
						name: 'bulk-txn-submit',
						path: 'experimental/bulk-txn-submit',
						crateNames: ['aptos-experimental-bulk-txn-submit'],
						children: [
							{
								name: 'src',
								path: 'experimental/bulk-txn-submit/src',
								children: []
							}
						]
					},
					{
						name: 'execution',
						path: 'experimental/execution',
						children: [
							{
								name: 'ptx-executor',
								path: 'experimental/execution/ptx-executor',
								crateNames: ['aptos-experimental-ptx-executor'],
								children: [
									{
										name: 'src',
										path: 'experimental/execution/ptx-executor/src',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'runtimes',
						path: 'experimental/runtimes',
						crateNames: ['aptos-experimental-runtimes'],
						children: [
							{
								name: 'src',
								path: 'experimental/runtimes/src',
								children: [
									{
										name: 'strategies',
										path: 'experimental/runtimes/src/strategies',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'storage',
						path: 'experimental/storage',
						children: [
							{
								name: 'hexy',
								path: 'experimental/storage/hexy',
								crateNames: ['aptos-experimental-hexy', 'sort_dedup', 'update'],
								children: [
									{
										name: 'benches',
										path: 'experimental/storage/hexy/benches',
										children: []
									},
									{
										name: 'src',
										path: 'experimental/storage/hexy/src',
										children: [
											{
												name: 'in_mem',
												path: 'experimental/storage/hexy/src/in_mem',
												children: []
											},
											{
												name: 'tests',
												path: 'experimental/storage/hexy/src/tests',
												children: []
											}
										]
									}
								]
							},
							{
								name: 'layered-map',
								path: 'experimental/storage/layered-map',
								crateNames: ['aptos-experimental-layered-map', 'sorting', 'maps'],
								children: [
									{
										name: 'benches',
										path: 'experimental/storage/layered-map/benches',
										children: []
									},
									{
										name: 'src',
										path: 'experimental/storage/layered-map/src',
										children: [
											{
												name: 'map',
												path: 'experimental/storage/layered-map/src/map',
												children: []
											}
										]
									}
								]
							}
						]
					}
				]
			},
			{
				name: 'keyless',
				path: 'keyless',
				children: [
					{
						name: 'pepper',
						path: 'keyless/pepper',
						children: [
							{
								name: 'common',
								path: 'keyless/pepper/common',
								crateNames: ['aptos-keyless-pepper-common'],
								children: [
									{
										name: 'src',
										path: 'keyless/pepper/common/src',
										children: [
											{
												name: 'vuf',
												path: 'keyless/pepper/common/src/vuf',
												children: []
											}
										]
									}
								]
							},
							{
								name: 'example-client-rust',
								path: 'keyless/pepper/example-client-rust',
								crateNames: ['aptos-keyless-pepper-example-client-rust'],
								children: [
									{
										name: 'src',
										path: 'keyless/pepper/example-client-rust/src',
										children: []
									}
								]
							},
							{
								name: 'scripts',
								path: 'keyless/pepper/scripts',
								children: []
							},
							{
								name: 'service',
								path: 'keyless/pepper/service',
								crateNames: ['aptos-keyless-pepper-service'],
								children: [
									{
										name: 'src',
										path: 'keyless/pepper/service/src',
										children: [
											{
												name: 'accounts',
												path: 'keyless/pepper/service/src/accounts',
												children: []
											},
											{
												name: 'dedicated_handlers',
												path: 'keyless/pepper/service/src/dedicated_handlers',
												children: []
											},
											{
												name: 'external_resources',
												path: 'keyless/pepper/service/src/external_resources',
												children: []
											},
											{
												name: 'tests',
												path: 'keyless/pepper/service/src/tests',
												children: []
											}
										]
									}
								]
							}
						]
					}
				]
			},
			{
				name: 'mempool',
				path: 'mempool',
				crateNames: ['aptos-mempool'],
				children: [
					{
						name: 'src',
						path: 'mempool/src',
						children: [
							{
								name: 'core_mempool',
								path: 'mempool/src/core_mempool',
								children: []
							},
							{
								name: 'shared_mempool',
								path: 'mempool/src/shared_mempool',
								children: []
							},
							{
								name: 'tests',
								path: 'mempool/src/tests',
								children: []
							}
						]
					}
				]
			},
			{
				name: 'network',
				path: 'network',
				children: [
					{
						name: 'builder',
						path: 'network/builder',
						crateNames: ['aptos-network-builder'],
						children: [
							{
								name: 'src',
								path: 'network/builder/src',
								children: []
							}
						]
					},
					{
						name: 'discovery',
						path: 'network/discovery',
						crateNames: ['aptos-network-discovery'],
						children: [
							{
								name: 'src',
								path: 'network/discovery/src',
								children: []
							}
						]
					},
					{
						name: 'framework',
						path: 'network/framework',
						crateNames: ['aptos-network', 'network_cloning'],
						children: [
							{
								name: 'benches',
								path: 'network/framework/benches',
								children: []
							},
							{
								name: 'src',
								path: 'network/framework/src',
								children: [
									{
										name: 'application',
										path: 'network/framework/src/application',
										children: []
									},
									{
										name: 'connectivity_manager',
										path: 'network/framework/src/connectivity_manager',
										children: []
									},
									{
										name: 'noise',
										path: 'network/framework/src/noise',
										children: []
									},
									{
										name: 'peer',
										path: 'network/framework/src/peer',
										children: []
									},
									{
										name: 'peer_manager',
										path: 'network/framework/src/peer_manager',
										children: []
									},
									{
										name: 'protocols',
										path: 'network/framework/src/protocols',
										children: [
											{
												name: 'direct_send',
												path: 'network/framework/src/protocols/direct_send',
												children: []
											},
											{
												name: 'health_checker',
												path: 'network/framework/src/protocols/health_checker',
												children: []
											},
											{
												name: 'network',
												path: 'network/framework/src/protocols/network',
												children: []
											},
											{
												name: 'rpc',
												path: 'network/framework/src/protocols/rpc',
												children: []
											},
											{
												name: 'stream',
												path: 'network/framework/src/protocols/stream',
												children: []
											},
											{
												name: 'wire',
												path: 'network/framework/src/protocols/wire',
												children: [
													{
														name: 'handshake',
														path: 'network/framework/src/protocols/wire/handshake',
														children: [
															{
																name: 'v1',
																path: 'network/framework/src/protocols/wire/handshake/v1',
																children: []
															}
														]
													},
													{
														name: 'messaging',
														path: 'network/framework/src/protocols/wire/messaging',
														children: [
															{
																name: 'v1',
																path: 'network/framework/src/protocols/wire/messaging/v1',
																children: []
															}
														]
													}
												]
											}
										]
									},
									{
										name: 'testutils',
										path: 'network/framework/src/testutils',
										children: []
									},
									{
										name: 'transport',
										path: 'network/framework/src/transport',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'memsocket',
						path: 'network/memsocket',
						crateNames: ['aptos-memsocket'],
						children: [
							{
								name: 'src',
								path: 'network/memsocket/src',
								children: []
							},
							{
								name: 'tests',
								path: 'network/memsocket/tests',
								children: []
							}
						]
					},
					{
						name: 'netcore',
						path: 'network/netcore',
						crateNames: ['aptos-netcore'],
						children: [
							{
								name: 'src',
								path: 'network/netcore/src',
								children: [
									{
										name: 'transport',
										path: 'network/netcore/src/transport',
										children: []
									}
								]
							}
						]
					}
				]
			},
			{
				name: 'peer-monitoring-service',
				path: 'peer-monitoring-service',
				children: [
					{
						name: 'client',
						path: 'peer-monitoring-service/client',
						crateNames: ['aptos-peer-monitoring-service-client'],
						children: [
							{
								name: 'src',
								path: 'peer-monitoring-service/client/src',
								children: [
									{
										name: 'peer_states',
										path: 'peer-monitoring-service/client/src/peer_states',
										children: []
									},
									{
										name: 'tests',
										path: 'peer-monitoring-service/client/src/tests',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'server',
						path: 'peer-monitoring-service/server',
						crateNames: ['aptos-peer-monitoring-service-server'],
						children: [
							{
								name: 'src',
								path: 'peer-monitoring-service/server/src',
								children: []
							}
						]
					},
					{
						name: 'types',
						path: 'peer-monitoring-service/types',
						crateNames: ['aptos-peer-monitoring-service-types'],
						children: [
							{
								name: 'src',
								path: 'peer-monitoring-service/types/src',
								children: []
							}
						]
					}
				]
			},
			{
				name: 'protos',
				path: 'protos',
				children: [
					{
						name: 'proto',
						path: 'protos/proto',
						children: [
							{
								name: 'aptos',
								path: 'protos/proto/aptos',
								children: [
									{
										name: 'indexer',
										path: 'protos/proto/aptos/indexer',
										children: [
											{
												name: 'v1',
												path: 'protos/proto/aptos/indexer/v1',
												children: []
											}
										]
									},
									{
										name: 'internal',
										path: 'protos/proto/aptos/internal',
										children: [
											{
												name: 'fullnode',
												path: 'protos/proto/aptos/internal/fullnode',
												children: [
													{
														name: 'v1',
														path: 'protos/proto/aptos/internal/fullnode/v1',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'remote_executor',
										path: 'protos/proto/aptos/remote_executor',
										children: [
											{
												name: 'v1',
												path: 'protos/proto/aptos/remote_executor/v1',
												children: []
											}
										]
									},
									{
										name: 'transaction',
										path: 'protos/proto/aptos/transaction',
										children: [
											{
												name: 'v1',
												path: 'protos/proto/aptos/transaction/v1',
												children: []
											}
										]
									},
									{
										name: 'util',
										path: 'protos/proto/aptos/util',
										children: [
											{
												name: 'timestamp',
												path: 'protos/proto/aptos/util/timestamp',
												children: []
											}
										]
									}
								]
							}
						]
					},
					{
						name: 'python',
						path: 'protos/python',
						children: [
							{
								name: 'aptos_protos',
								path: 'protos/python/aptos_protos',
								children: [
									{
										name: 'aptos',
										path: 'protos/python/aptos_protos/aptos',
										children: [
											{
												name: 'indexer',
												path: 'protos/python/aptos_protos/aptos/indexer',
												children: [
													{
														name: 'v1',
														path: 'protos/python/aptos_protos/aptos/indexer/v1',
														children: []
													}
												]
											},
											{
												name: 'internal',
												path: 'protos/python/aptos_protos/aptos/internal',
												children: [
													{
														name: 'fullnode',
														path: 'protos/python/aptos_protos/aptos/internal/fullnode',
														children: [
															{
																name: 'v1',
																path: 'protos/python/aptos_protos/aptos/internal/fullnode/v1',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'transaction',
												path: 'protos/python/aptos_protos/aptos/transaction',
												children: [
													{
														name: 'v1',
														path: 'protos/python/aptos_protos/aptos/transaction/v1',
														children: []
													}
												]
											},
											{
												name: 'util',
												path: 'protos/python/aptos_protos/aptos/util',
												children: [
													{
														name: 'timestamp',
														path: 'protos/python/aptos_protos/aptos/util/timestamp',
														children: []
													}
												]
											}
										]
									}
								]
							}
						]
					},
					{
						name: 'rust',
						path: 'protos/rust',
						crateNames: ['aptos-protos'],
						children: [
							{
								name: 'src',
								path: 'protos/rust/src',
								children: [
									{
										name: 'pb',
										path: 'protos/rust/src/pb',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'scripts',
						path: 'protos/scripts',
						children: []
					},
					{
						name: 'typescript',
						path: 'protos/typescript',
						children: [
							{
								name: 'scripts',
								path: 'protos/typescript/scripts',
								children: []
							},
							{
								name: 'src',
								path: 'protos/typescript/src',
								children: [
									{
										name: 'aptos',
										path: 'protos/typescript/src/aptos',
										children: [
											{
												name: 'bigquery_schema',
												path: 'protos/typescript/src/aptos/bigquery_schema',
												children: [
													{
														name: 'v1',
														path: 'protos/typescript/src/aptos/bigquery_schema/v1',
														children: []
													}
												]
											},
											{
												name: 'indexer',
												path: 'protos/typescript/src/aptos/indexer',
												children: [
													{
														name: 'v1',
														path: 'protos/typescript/src/aptos/indexer/v1',
														children: []
													}
												]
											},
											{
												name: 'internal',
												path: 'protos/typescript/src/aptos/internal',
												children: [
													{
														name: 'fullnode',
														path: 'protos/typescript/src/aptos/internal/fullnode',
														children: [
															{
																name: 'v1',
																path: 'protos/typescript/src/aptos/internal/fullnode/v1',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'remote_executor',
												path: 'protos/typescript/src/aptos/remote_executor',
												children: [
													{
														name: 'v1',
														path: 'protos/typescript/src/aptos/remote_executor/v1',
														children: []
													}
												]
											},
											{
												name: 'transaction',
												path: 'protos/typescript/src/aptos/transaction',
												children: [
													{
														name: 'v1',
														path: 'protos/typescript/src/aptos/transaction/v1',
														children: []
													}
												]
											},
											{
												name: 'util',
												path: 'protos/typescript/src/aptos/util',
												children: [
													{
														name: 'timestamp',
														path: 'protos/typescript/src/aptos/util/timestamp',
														children: []
													}
												]
											}
										]
									}
								]
							}
						]
					}
				]
			},
			{
				name: 'scripts',
				path: 'scripts',
				children: [
					{
						name: 'algebra-gas',
						path: 'scripts/algebra-gas',
						children: []
					},
					{
						name: 'binary_release',
						path: 'scripts/binary_release',
						children: []
					},
					{
						name: 'cli',
						path: 'scripts/cli',
						children: []
					}
				]
			},
			{
				name: 'sdk',
				path: 'sdk',
				crateNames: ['aptos-sdk'],
				children: [
					{
						name: 'examples',
						path: 'sdk/examples',
						children: []
					},
					{
						name: 'src',
						path: 'sdk/src',
						children: []
					}
				]
			},
			{
				name: 'secure',
				path: 'secure',
				children: [
					{
						name: 'net',
						path: 'secure/net',
						crateNames: ['aptos-secure-net'],
						children: [
							{
								name: 'src',
								path: 'secure/net/src',
								children: [
									{
										name: 'grpc_network_service',
										path: 'secure/net/src/grpc_network_service',
										children: []
									},
									{
										name: 'network_controller',
										path: 'secure/net/src/network_controller',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'storage',
						path: 'secure/storage',
						crateNames: ['aptos-secure-storage'],
						children: [
							{
								name: 'src',
								path: 'secure/storage/src',
								children: [
									{
										name: 'tests',
										path: 'secure/storage/src/tests',
										children: []
									}
								]
							},
							{
								name: 'vault',
								path: 'secure/storage/vault',
								crateNames: ['aptos-vault-client'],
								children: [
									{
										name: 'src',
										path: 'secure/storage/vault/src',
										children: []
									}
								]
							}
						]
					}
				]
			},
			{
				name: 'state-sync',
				path: 'state-sync',
				children: [
					{
						name: 'aptos-data-client',
						path: 'state-sync/aptos-data-client',
						crateNames: ['aptos-data-client'],
						children: [
							{
								name: 'src',
								path: 'state-sync/aptos-data-client/src',
								children: [
									{
										name: 'tests',
										path: 'state-sync/aptos-data-client/src/tests',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'data-streaming-service',
						path: 'state-sync/data-streaming-service',
						crateNames: ['aptos-data-streaming-service'],
						children: [
							{
								name: 'src',
								path: 'state-sync/data-streaming-service/src',
								children: [
									{
										name: 'tests',
										path: 'state-sync/data-streaming-service/src/tests',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'inter-component',
						path: 'state-sync/inter-component',
						children: [
							{
								name: 'consensus-notifications',
								path: 'state-sync/inter-component/consensus-notifications',
								crateNames: ['aptos-consensus-notifications'],
								children: [
									{
										name: 'src',
										path: 'state-sync/inter-component/consensus-notifications/src',
										children: []
									}
								]
							},
							{
								name: 'event-notifications',
								path: 'state-sync/inter-component/event-notifications',
								crateNames: ['aptos-event-notifications'],
								children: [
									{
										name: 'src',
										path: 'state-sync/inter-component/event-notifications/src',
										children: []
									}
								]
							},
							{
								name: 'mempool-notifications',
								path: 'state-sync/inter-component/mempool-notifications',
								crateNames: ['aptos-mempool-notifications'],
								children: [
									{
										name: 'src',
										path: 'state-sync/inter-component/mempool-notifications/src',
										children: []
									}
								]
							},
							{
								name: 'storage-service-notifications',
								path: 'state-sync/inter-component/storage-service-notifications',
								crateNames: ['aptos-storage-service-notifications'],
								children: [
									{
										name: 'src',
										path: 'state-sync/inter-component/storage-service-notifications/src',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'state-sync-driver',
						path: 'state-sync/state-sync-driver',
						crateNames: ['aptos-state-sync-driver'],
						children: [
							{
								name: 'src',
								path: 'state-sync/state-sync-driver/src',
								children: [
									{
										name: 'tests',
										path: 'state-sync/state-sync-driver/src/tests',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'storage-service',
						path: 'state-sync/storage-service',
						children: [
							{
								name: 'client',
								path: 'state-sync/storage-service/client',
								crateNames: ['aptos-storage-service-client'],
								children: [
									{
										name: 'src',
										path: 'state-sync/storage-service/client/src',
										children: []
									}
								]
							},
							{
								name: 'server',
								path: 'state-sync/storage-service/server',
								crateNames: ['aptos-storage-service-server'],
								children: [
									{
										name: 'src',
										path: 'state-sync/storage-service/server/src',
										children: [
											{
												name: 'tests',
												path: 'state-sync/storage-service/server/src/tests',
												children: []
											}
										]
									}
								]
							},
							{
								name: 'types',
								path: 'state-sync/storage-service/types',
								crateNames: ['aptos-storage-service-types'],
								children: [
									{
										name: 'src',
										path: 'state-sync/storage-service/types/src',
										children: []
									}
								]
							}
						]
					}
				]
			},
			{
				name: 'storage',
				path: 'storage',
				children: [
					{
						name: 'accumulator',
						path: 'storage/accumulator',
						crateNames: ['aptos-accumulator'],
						children: [
							{
								name: 'src',
								path: 'storage/accumulator/src',
								children: [
									{
										name: 'tests',
										path: 'storage/accumulator/src/tests',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'aptosdb',
						path: 'storage/aptosdb',
						crateNames: ['aptos-db'],
						children: [
							{
								name: 'proptest-regressions',
								path: 'storage/aptosdb/proptest-regressions',
								children: [
									{
										name: 'db',
										path: 'storage/aptosdb/proptest-regressions/db',
										children: []
									}
								]
							},
							{
								name: 'src',
								path: 'storage/aptosdb/src',
								children: [
									{
										name: 'backup',
										path: 'storage/aptosdb/src/backup',
										children: []
									},
									{
										name: 'db',
										path: 'storage/aptosdb/src/db',
										children: []
									},
									{
										name: 'db_debugger',
										path: 'storage/aptosdb/src/db_debugger',
										children: [
											{
												name: 'checkpoint',
												path: 'storage/aptosdb/src/db_debugger/checkpoint',
												children: []
											},
											{
												name: 'common',
												path: 'storage/aptosdb/src/db_debugger/common',
												children: []
											},
											{
												name: 'examine',
												path: 'storage/aptosdb/src/db_debugger/examine',
												children: []
											},
											{
												name: 'ledger',
												path: 'storage/aptosdb/src/db_debugger/ledger',
												children: []
											},
											{
												name: 'state_kv',
												path: 'storage/aptosdb/src/db_debugger/state_kv',
												children: []
											},
											{
												name: 'state_tree',
												path: 'storage/aptosdb/src/db_debugger/state_tree',
												children: []
											},
											{
												name: 'truncate',
												path: 'storage/aptosdb/src/db_debugger/truncate',
												children: []
											},
											{
												name: 'watch',
												path: 'storage/aptosdb/src/db_debugger/watch',
												children: []
											}
										]
									},
									{
										name: 'event_store',
										path: 'storage/aptosdb/src/event_store',
										children: []
									},
									{
										name: 'ledger_db',
										path: 'storage/aptosdb/src/ledger_db',
										children: []
									},
									{
										name: 'native_store',
										path: 'storage/aptosdb/src/native_store',
										children: []
									},
									{
										name: 'pruner',
										path: 'storage/aptosdb/src/pruner',
										children: [
											{
												name: 'ledger_pruner',
												path: 'storage/aptosdb/src/pruner/ledger_pruner',
												children: []
											},
											{
												name: 'state_kv_pruner',
												path: 'storage/aptosdb/src/pruner/state_kv_pruner',
												children: []
											},
											{
												name: 'state_merkle_pruner',
												path: 'storage/aptosdb/src/pruner/state_merkle_pruner',
												children: []
											}
										]
									},
									{
										name: 'schema',
										path: 'storage/aptosdb/src/schema',
										children: [
											{
												name: 'block_by_version',
												path: 'storage/aptosdb/src/schema/block_by_version',
												children: []
											},
											{
												name: 'block_info',
												path: 'storage/aptosdb/src/schema/block_info',
												children: []
											},
											{
												name: 'db_metadata',
												path: 'storage/aptosdb/src/schema/db_metadata',
												children: []
											},
											{
												name: 'epoch_by_version',
												path: 'storage/aptosdb/src/schema/epoch_by_version',
												children: []
											},
											{
												name: 'event',
												path: 'storage/aptosdb/src/schema/event',
												children: []
											},
											{
												name: 'event_accumulator',
												path: 'storage/aptosdb/src/schema/event_accumulator',
												children: []
											},
											{
												name: 'hot_state_value_by_key_hash',
												path: 'storage/aptosdb/src/schema/hot_state_value_by_key_hash',
												children: []
											},
											{
												name: 'jellyfish_merkle_node',
												path: 'storage/aptosdb/src/schema/jellyfish_merkle_node',
												children: []
											},
											{
												name: 'ledger_info',
												path: 'storage/aptosdb/src/schema/ledger_info',
												children: []
											},
											{
												name: 'native_stale_value_index',
												path: 'storage/aptosdb/src/schema/native_stale_value_index',
												children: []
											},
											{
												name: 'native_value',
												path: 'storage/aptosdb/src/schema/native_value',
												children: []
											},
											{
												name: 'persisted_auxiliary_info',
												path: 'storage/aptosdb/src/schema/persisted_auxiliary_info',
												children: []
											},
											{
												name: 'stale_node_index',
												path: 'storage/aptosdb/src/schema/stale_node_index',
												children: []
											},
											{
												name: 'stale_node_index_cross_epoch',
												path: 'storage/aptosdb/src/schema/stale_node_index_cross_epoch',
												children: []
											},
											{
												name: 'stale_state_value_index_by_key_hash',
												path: 'storage/aptosdb/src/schema/stale_state_value_index_by_key_hash',
												children: []
											},
											{
												name: 'state_value_by_key_hash',
												path: 'storage/aptosdb/src/schema/state_value_by_key_hash',
												children: []
											},
											{
												name: 'transaction',
												path: 'storage/aptosdb/src/schema/transaction',
												children: []
											},
											{
												name: 'transaction_accumulator',
												path: 'storage/aptosdb/src/schema/transaction_accumulator',
												children: []
											},
											{
												name: 'transaction_accumulator_root_hash',
												path: 'storage/aptosdb/src/schema/transaction_accumulator_root_hash',
												children: []
											},
											{
												name: 'transaction_auxiliary_data',
												path: 'storage/aptosdb/src/schema/transaction_auxiliary_data',
												children: []
											},
											{
												name: 'transaction_by_hash',
												path: 'storage/aptosdb/src/schema/transaction_by_hash',
												children: []
											},
											{
												name: 'transaction_info',
												path: 'storage/aptosdb/src/schema/transaction_info',
												children: []
											},
											{
												name: 'transaction_summaries_by_account',
												path: 'storage/aptosdb/src/schema/transaction_summaries_by_account',
												children: []
											},
											{
												name: 'version_data',
												path: 'storage/aptosdb/src/schema/version_data',
												children: []
											},
											{
												name: 'write_set',
												path: 'storage/aptosdb/src/schema/write_set',
												children: []
											}
										]
									},
									{
										name: 'state_restore',
										path: 'storage/aptosdb/src/state_restore',
										children: []
									},
									{
										name: 'state_store',
										path: 'storage/aptosdb/src/state_store',
										children: [
											{
												name: 'tests',
												path: 'storage/aptosdb/src/state_store/tests',
												children: []
											}
										]
									},
									{
										name: 'transaction_store',
										path: 'storage/aptosdb/src/transaction_store',
										children: []
									},
									{
										name: 'utils',
										path: 'storage/aptosdb/src/utils',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'backup',
						path: 'storage/backup',
						children: [
							{
								name: 'backup-cli',
								path: 'storage/backup/backup-cli',
								crateNames: ['aptos-backup-cli'],
								children: [
									{
										name: 'src',
										path: 'storage/backup/backup-cli/src',
										children: [
											{
												name: 'backup_types',
												path: 'storage/backup/backup-cli/src/backup_types',
												children: [
													{
														name: 'epoch_ending',
														path: 'storage/backup/backup-cli/src/backup_types/epoch_ending',
														children: []
													},
													{
														name: 'state_snapshot',
														path: 'storage/backup/backup-cli/src/backup_types/state_snapshot',
														children: []
													},
													{
														name: 'transaction',
														path: 'storage/backup/backup-cli/src/backup_types/transaction',
														children: []
													}
												]
											},
											{
												name: 'coordinators',
												path: 'storage/backup/backup-cli/src/coordinators',
												children: []
											},
											{
												name: 'metadata',
												path: 'storage/backup/backup-cli/src/metadata',
												children: []
											},
											{
												name: 'metrics',
												path: 'storage/backup/backup-cli/src/metrics',
												children: []
											},
											{
												name: 'storage',
												path: 'storage/backup/backup-cli/src/storage',
												children: [
													{
														name: 'command_adapter',
														path: 'storage/backup/backup-cli/src/storage/command_adapter',
														children: [
															{
																name: 'sample_configs',
																path: 'storage/backup/backup-cli/src/storage/command_adapter/sample_configs',
																children: []
															}
														]
													},
													{
														name: 'local_fs',
														path: 'storage/backup/backup-cli/src/storage/local_fs',
														children: []
													}
												]
											},
											{
												name: 'utils',
												path: 'storage/backup/backup-cli/src/utils',
												children: [
													{
														name: 'stream',
														path: 'storage/backup/backup-cli/src/utils/stream',
														children: []
													}
												]
											}
										]
									}
								]
							},
							{
								name: 'backup-service',
								path: 'storage/backup/backup-service',
								crateNames: ['aptos-backup-service'],
								children: [
									{
										name: 'src',
										path: 'storage/backup/backup-service/src',
										children: [
											{
												name: 'handlers',
												path: 'storage/backup/backup-service/src/handlers',
												children: []
											}
										]
									}
								]
							}
						]
					},
					{
						name: 'db-tool',
						path: 'storage/db-tool',
						crateNames: ['aptos-db-tool'],
						children: [
							{
								name: 'src',
								path: 'storage/db-tool/src',
								children: []
							}
						]
					},
					{
						name: 'indexer',
						path: 'storage/indexer',
						crateNames: ['aptos-db-indexer'],
						children: [
							{
								name: 'src',
								path: 'storage/indexer/src',
								children: []
							}
						]
					},
					{
						name: 'indexer_schemas',
						path: 'storage/indexer_schemas',
						crateNames: ['aptos-db-indexer-schemas'],
						children: [
							{
								name: 'src',
								path: 'storage/indexer_schemas/src',
								children: [
									{
										name: 'schema',
										path: 'storage/indexer_schemas/src/schema',
										children: [
											{
												name: 'event_by_key',
												path: 'storage/indexer_schemas/src/schema/event_by_key',
												children: []
											},
											{
												name: 'event_by_version',
												path: 'storage/indexer_schemas/src/schema/event_by_version',
												children: []
											},
											{
												name: 'event_sequence_number',
												path: 'storage/indexer_schemas/src/schema/event_sequence_number',
												children: []
											},
											{
												name: 'indexer_metadata',
												path: 'storage/indexer_schemas/src/schema/indexer_metadata',
												children: []
											},
											{
												name: 'ordered_transaction_by_account',
												path: 'storage/indexer_schemas/src/schema/ordered_transaction_by_account',
												children: []
											},
											{
												name: 'state_keys',
												path: 'storage/indexer_schemas/src/schema/state_keys',
												children: []
											},
											{
												name: 'table_info',
												path: 'storage/indexer_schemas/src/schema/table_info',
												children: []
											},
											{
												name: 'translated_v1_event',
												path: 'storage/indexer_schemas/src/schema/translated_v1_event',
												children: []
											}
										]
									}
								]
							}
						]
					},
					{
						name: 'jellyfish-merkle',
						path: 'storage/jellyfish-merkle',
						crateNames: ['aptos-jellyfish-merkle'],
						children: [
							{
								name: 'src',
								path: 'storage/jellyfish-merkle/src',
								children: [
									{
										name: 'iterator',
										path: 'storage/jellyfish-merkle/src/iterator',
										children: []
									},
									{
										name: 'node_type',
										path: 'storage/jellyfish-merkle/src/node_type',
										children: []
									},
									{
										name: 'restore',
										path: 'storage/jellyfish-merkle/src/restore',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'rocksdb-options',
						path: 'storage/rocksdb-options',
						crateNames: ['aptos-rocksdb-options'],
						children: [
							{
								name: 'src',
								path: 'storage/rocksdb-options/src',
								children: []
							}
						]
					},
					{
						name: 'schemadb',
						path: 'storage/schemadb',
						crateNames: ['aptos-schemadb'],
						children: [
							{
								name: 'src',
								path: 'storage/schemadb/src',
								children: []
							},
							{
								name: 'tests',
								path: 'storage/schemadb/tests',
								children: []
							}
						]
					},
					{
						name: 'scratchpad',
						path: 'storage/scratchpad',
						crateNames: ['aptos-scratchpad', 'sparse_merkle'],
						children: [
							{
								name: 'benches',
								path: 'storage/scratchpad/benches',
								children: []
							},
							{
								name: 'src',
								path: 'storage/scratchpad/src',
								children: [
									{
										name: 'sparse_merkle',
										path: 'storage/scratchpad/src/sparse_merkle',
										children: [
											{
												name: 'test_utils',
												path: 'storage/scratchpad/src/sparse_merkle/test_utils',
												children: []
											}
										]
									}
								]
							}
						]
					},
					{
						name: 'storage-interface',
						path: 'storage/storage-interface',
						crateNames: ['aptos-storage-interface'],
						children: [
							{
								name: 'src',
								path: 'storage/storage-interface/src',
								children: [
									{
										name: 'state_store',
										path: 'storage/storage-interface/src/state_store',
										children: [
											{
												name: 'state_view',
												path: 'storage/storage-interface/src/state_store/state_view',
												children: []
											}
										]
									}
								]
							}
						]
					}
				]
			},
			{
				name: 'terraform',
				path: 'terraform',
				children: [
					{
						name: 'aptos-node',
						path: 'terraform/aptos-node',
						children: [
							{
								name: 'aws',
								path: 'terraform/aptos-node/aws',
								children: []
							},
							{
								name: 'azure',
								path: 'terraform/aptos-node/azure',
								children: [
									{
										name: 'aad',
										path: 'terraform/aptos-node/azure/aad',
										children: []
									}
								]
							},
							{
								name: 'gcp',
								path: 'terraform/aptos-node/gcp',
								children: []
							}
						]
					},
					{
						name: 'aptos-node-testnet',
						path: 'terraform/aptos-node-testnet',
						children: [
							{
								name: 'aws',
								path: 'terraform/aptos-node-testnet/aws',
								children: []
							},
							{
								name: 'gcp',
								path: 'terraform/aptos-node-testnet/gcp',
								children: [
									{
										name: 'functions',
										path: 'terraform/aptos-node-testnet/gcp/functions',
										children: [
											{
												name: 'signed-url',
												path: 'terraform/aptos-node-testnet/gcp/functions/signed-url',
												children: []
											}
										]
									}
								]
							}
						]
					},
					{
						name: 'fullnode',
						path: 'terraform/fullnode',
						children: [
							{
								name: 'aws',
								path: 'terraform/fullnode/aws',
								children: []
							},
							{
								name: 'digital_ocean',
								path: 'terraform/fullnode/digital_ocean',
								children: []
							},
							{
								name: 'gcp',
								path: 'terraform/fullnode/gcp',
								children: []
							},
							{
								name: 'vultr',
								path: 'terraform/fullnode/vultr',
								children: []
							}
						]
					},
					{
						name: 'helm',
						path: 'terraform/helm',
						children: [
							{
								name: 'aptos-node',
								path: 'terraform/helm/aptos-node',
								children: [
									{
										name: 'files',
										path: 'terraform/helm/aptos-node/files',
										children: [
											{
												name: 'configs',
												path: 'terraform/helm/aptos-node/files/configs',
												children: []
											}
										]
									},
									{
										name: 'templates',
										path: 'terraform/helm/aptos-node/templates',
										children: []
									}
								]
							},
							{
								name: 'autoscaling',
								path: 'terraform/helm/autoscaling',
								children: [
									{
										name: 'charts',
										path: 'terraform/helm/autoscaling/charts',
										children: []
									},
									{
										name: 'templates',
										path: 'terraform/helm/autoscaling/templates',
										children: []
									}
								]
							},
							{
								name: 'chaos',
								path: 'terraform/helm/chaos',
								children: [
									{
										name: 'charts',
										path: 'terraform/helm/chaos/charts',
										children: []
									},
									{
										name: 'crd',
										path: 'terraform/helm/chaos/crd',
										children: []
									},
									{
										name: 'templates',
										path: 'terraform/helm/chaos/templates',
										children: []
									}
								]
							},
							{
								name: 'forge',
								path: 'terraform/helm/forge',
								children: [
									{
										name: 'templates',
										path: 'terraform/helm/forge/templates',
										children: []
									}
								]
							},
							{
								name: 'fullnode',
								path: 'terraform/helm/fullnode',
								children: [
									{
										name: 'files',
										path: 'terraform/helm/fullnode/files',
										children: [
											{
												name: 'backup',
												path: 'terraform/helm/fullnode/files/backup',
												children: []
											}
										]
									},
									{
										name: 'templates',
										path: 'terraform/helm/fullnode/templates',
										children: [
											{
												name: 'tests',
												path: 'terraform/helm/fullnode/templates/tests',
												children: []
											}
										]
									}
								]
							},
							{
								name: 'genesis',
								path: 'terraform/helm/genesis',
								children: [
									{
										name: 'files',
										path: 'terraform/helm/genesis/files',
										children: []
									},
									{
										name: 'templates',
										path: 'terraform/helm/genesis/templates',
										children: []
									}
								]
							},
							{
								name: 'kube-state-metrics',
								path: 'terraform/helm/kube-state-metrics',
								children: [
									{
										name: 'charts',
										path: 'terraform/helm/kube-state-metrics/charts',
										children: []
									}
								]
							},
							{
								name: 'monitoring',
								path: 'terraform/helm/monitoring',
								children: [
									{
										name: 'charts',
										path: 'terraform/helm/monitoring/charts',
										children: []
									},
									{
										name: 'files',
										path: 'terraform/helm/monitoring/files',
										children: [
											{
												name: 'rules',
												path: 'terraform/helm/monitoring/files/rules',
												children: []
											}
										]
									},
									{
										name: 'templates',
										path: 'terraform/helm/monitoring/templates',
										children: []
									}
								]
							},
							{
								name: 'pfn-addons',
								path: 'terraform/helm/pfn-addons',
								children: [
									{
										name: 'templates',
										path: 'terraform/helm/pfn-addons/templates',
										children: []
									}
								]
							},
							{
								name: 'prometheus-node-exporter',
								path: 'terraform/helm/prometheus-node-exporter',
								children: [
									{
										name: 'charts',
										path: 'terraform/helm/prometheus-node-exporter/charts',
										children: []
									}
								]
							},
							{
								name: 'testnet-addons',
								path: 'terraform/helm/testnet-addons',
								children: [
									{
										name: 'templates',
										path: 'terraform/helm/testnet-addons/templates',
										children: []
									}
								]
							},
							{
								name: 'vector-log-agent',
								path: 'terraform/helm/vector-log-agent',
								children: [
									{
										name: 'files',
										path: 'terraform/helm/vector-log-agent/files',
										children: []
									},
									{
										name: 'templates',
										path: 'terraform/helm/vector-log-agent/templates',
										children: []
									},
									{
										name: 'testing',
										path: 'terraform/helm/vector-log-agent/testing',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'modules',
						path: 'terraform/modules',
						children: [
							{
								name: 'eks',
								path: 'terraform/modules/eks',
								children: []
							},
							{
								name: 'resources',
								path: 'terraform/modules/resources',
								children: []
							}
						]
					},
					{
						name: 'scripts',
						path: 'terraform/scripts',
						children: []
					}
				]
			},
			{
				name: 'testsuite',
				path: 'testsuite',
				children: [
					{
						name: 'benchmark-workloads',
						path: 'testsuite/benchmark-workloads',
						children: [
							{
								name: 'package-generator',
								path: 'testsuite/benchmark-workloads/package-generator',
								crateNames: ['package-generator'],
								children: [
									{
										name: 'src',
										path: 'testsuite/benchmark-workloads/package-generator/src',
										children: []
									}
								]
							},
							{
								name: 'packages',
								path: 'testsuite/benchmark-workloads/packages',
								children: [
									{
										name: 'complex',
										path: 'testsuite/benchmark-workloads/packages/complex',
										children: [
											{
												name: 'sources',
												path: 'testsuite/benchmark-workloads/packages/complex/sources',
												children: [
													{
														name: 'liquid_pool',
														path: 'testsuite/benchmark-workloads/packages/complex/sources/liquid_pool',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'framework_usecases',
										path: 'testsuite/benchmark-workloads/packages/framework_usecases',
										children: [
											{
												name: 'sources',
												path: 'testsuite/benchmark-workloads/packages/framework_usecases/sources',
												children: []
											}
										]
									},
									{
										name: 'locals',
										path: 'testsuite/benchmark-workloads/packages/locals',
										children: [
											{
												name: 'sources',
												path: 'testsuite/benchmark-workloads/packages/locals/sources',
												children: []
											}
										]
									},
									{
										name: 'simple',
										path: 'testsuite/benchmark-workloads/packages/simple',
										children: [
											{
												name: 'scripts',
												path: 'testsuite/benchmark-workloads/packages/simple/scripts',
												children: []
											},
											{
												name: 'sources',
												path: 'testsuite/benchmark-workloads/packages/simple/sources',
												children: []
											}
										]
									},
									{
										name: 'trading_native',
										path: 'testsuite/benchmark-workloads/packages/trading_native',
										children: [
											{
												name: 'sources',
												path: 'testsuite/benchmark-workloads/packages/trading_native/sources',
												children: []
											}
										]
									}
								]
							},
							{
								name: 'packages-experimental',
								path: 'testsuite/benchmark-workloads/packages-experimental',
								children: [
									{
										name: 'experimental_usecases',
										path: 'testsuite/benchmark-workloads/packages-experimental/experimental_usecases',
										children: [
											{
												name: 'sources',
												path: 'testsuite/benchmark-workloads/packages-experimental/experimental_usecases/sources',
												children: []
											}
										]
									}
								]
							}
						]
					},
					{
						name: 'fixtures',
						path: 'testsuite/fixtures',
						children: []
					},
					{
						name: 'forge',
						path: 'testsuite/forge',
						crateNames: ['aptos-forge'],
						children: [
							{
								name: 'src',
								path: 'testsuite/forge/src',
								children: [
									{
										name: 'backend',
										path: 'testsuite/forge/src/backend',
										children: [
											{
												name: 'k8s',
												path: 'testsuite/forge/src/backend/k8s',
												children: [
													{
														name: 'chaos',
														path: 'testsuite/forge/src/backend/k8s/chaos',
														children: []
													},
													{
														name: 'helm-values',
														path: 'testsuite/forge/src/backend/k8s/helm-values',
														children: []
													}
												]
											},
											{
												name: 'k8s_deployer',
												path: 'testsuite/forge/src/backend/k8s_deployer',
												children: []
											},
											{
												name: 'local',
												path: 'testsuite/forge/src/backend/local',
												children: []
											}
										]
									},
									{
										name: 'interface',
										path: 'testsuite/forge/src/interface',
										children: []
									},
									{
										name: 'observer',
										path: 'testsuite/forge/src/observer',
										children: []
									},
									{
										name: 'test_utils',
										path: 'testsuite/forge/src/test_utils',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'forge-cli',
						path: 'testsuite/forge-cli',
						crateNames: ['aptos-forge-cli', 'forge'],
						children: [
							{
								name: 'src',
								path: 'testsuite/forge-cli/src',
								children: [
									{
										name: 'suites',
										path: 'testsuite/forge-cli/src/suites',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'fuzzer',
						path: 'testsuite/fuzzer',
						crateNames: ['fuzzer'],
						children: [
							{
								name: '.cargo',
								path: 'testsuite/fuzzer/.cargo',
								children: []
							},
							{
								name: 'data',
								path: 'testsuite/fuzzer/data',
								children: [
									{
										name: '0x1',
										path: 'testsuite/fuzzer/data/0x1',
										children: [
											{
												name: 'aggregator_v2',
												path: 'testsuite/fuzzer/data/0x1/aggregator_v2',
												children: [
													{
														name: 'copy_snapshot',
														path: 'testsuite/fuzzer/data/0x1/aggregator_v2/copy_snapshot',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/aggregator_v2/copy_snapshot/sources',
																children: []
															}
														]
													},
													{
														name: 'create_aggregator',
														path: 'testsuite/fuzzer/data/0x1/aggregator_v2/create_aggregator',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/aggregator_v2/create_aggregator/sources',
																children: []
															}
														]
													},
													{
														name: 'create_derived_string',
														path: 'testsuite/fuzzer/data/0x1/aggregator_v2/create_derived_string',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/aggregator_v2/create_derived_string/sources',
																children: []
															}
														]
													},
													{
														name: 'create_snapshot',
														path: 'testsuite/fuzzer/data/0x1/aggregator_v2/create_snapshot',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/aggregator_v2/create_snapshot/sources',
																children: []
															}
														]
													},
													{
														name: 'create_unbounded_aggregator',
														path: 'testsuite/fuzzer/data/0x1/aggregator_v2/create_unbounded_aggregator',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/aggregator_v2/create_unbounded_aggregator/sources',
																children: []
															}
														]
													},
													{
														name: 'derive_string_concat',
														path: 'testsuite/fuzzer/data/0x1/aggregator_v2/derive_string_concat',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/aggregator_v2/derive_string_concat/sources',
																children: []
															}
														]
													},
													{
														name: 'is_at_least_impl',
														path: 'testsuite/fuzzer/data/0x1/aggregator_v2/is_at_least_impl',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/aggregator_v2/is_at_least_impl/sources',
																children: []
															}
														]
													},
													{
														name: 'read',
														path: 'testsuite/fuzzer/data/0x1/aggregator_v2/read',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/aggregator_v2/read/sources',
																children: []
															}
														]
													},
													{
														name: 'read_derived_string',
														path: 'testsuite/fuzzer/data/0x1/aggregator_v2/read_derived_string',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/aggregator_v2/read_derived_string/sources',
																children: []
															}
														]
													},
													{
														name: 'read_snapshot',
														path: 'testsuite/fuzzer/data/0x1/aggregator_v2/read_snapshot',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/aggregator_v2/read_snapshot/sources',
																children: []
															}
														]
													},
													{
														name: 'snapshot',
														path: 'testsuite/fuzzer/data/0x1/aggregator_v2/snapshot',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/aggregator_v2/snapshot/sources',
																children: []
															}
														]
													},
													{
														name: 'string_concat',
														path: 'testsuite/fuzzer/data/0x1/aggregator_v2/string_concat',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/aggregator_v2/string_concat/sources',
																children: []
															}
														]
													},
													{
														name: 'try_add',
														path: 'testsuite/fuzzer/data/0x1/aggregator_v2/try_add',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/aggregator_v2/try_add/sources',
																children: []
															}
														]
													},
													{
														name: 'try_sub',
														path: 'testsuite/fuzzer/data/0x1/aggregator_v2/try_sub',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/aggregator_v2/try_sub/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'aptos_hash',
												path: 'testsuite/fuzzer/data/0x1/aptos_hash',
												children: [
													{
														name: 'blake2b_256_internal',
														path: 'testsuite/fuzzer/data/0x1/aptos_hash/blake2b_256_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/aptos_hash/blake2b_256_internal/sources',
																children: []
															}
														]
													},
													{
														name: 'keccak256',
														path: 'testsuite/fuzzer/data/0x1/aptos_hash/keccak256',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/aptos_hash/keccak256/sources',
																children: []
															}
														]
													},
													{
														name: 'ripemd160_internal',
														path: 'testsuite/fuzzer/data/0x1/aptos_hash/ripemd160_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/aptos_hash/ripemd160_internal/sources',
																children: []
															}
														]
													},
													{
														name: 'sha2_512_internal',
														path: 'testsuite/fuzzer/data/0x1/aptos_hash/sha2_512_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/aptos_hash/sha2_512_internal/sources',
																children: []
															}
														]
													},
													{
														name: 'sha3_512_internal',
														path: 'testsuite/fuzzer/data/0x1/aptos_hash/sha3_512_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/aptos_hash/sha3_512_internal/sources',
																children: []
															}
														]
													},
													{
														name: 'sip_hash',
														path: 'testsuite/fuzzer/data/0x1/aptos_hash/sip_hash',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/aptos_hash/sip_hash/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'bcs',
												path: 'testsuite/fuzzer/data/0x1/bcs',
												children: [
													{
														name: 'constant_serialized_size',
														path: 'testsuite/fuzzer/data/0x1/bcs/constant_serialized_size',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/bcs/constant_serialized_size/sources',
																children: []
															}
														]
													},
													{
														name: 'serialized_size',
														path: 'testsuite/fuzzer/data/0x1/bcs/serialized_size',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/bcs/serialized_size/sources',
																children: []
															}
														]
													},
													{
														name: 'to_bytes',
														path: 'testsuite/fuzzer/data/0x1/bcs/to_bytes',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/bcs/to_bytes/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'bls12381',
												path: 'testsuite/fuzzer/data/0x1/bls12381',
												children: [
													{
														name: 'aggregate_pubkeys_internal',
														path: 'testsuite/fuzzer/data/0x1/bls12381/aggregate_pubkeys_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/bls12381/aggregate_pubkeys_internal/sources',
																children: []
															}
														]
													},
													{
														name: 'aggregate_signatures_internal',
														path: 'testsuite/fuzzer/data/0x1/bls12381/aggregate_signatures_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/bls12381/aggregate_signatures_internal/sources',
																children: []
															}
														]
													},
													{
														name: 'signature_subgroup_check_internal',
														path: 'testsuite/fuzzer/data/0x1/bls12381/signature_subgroup_check_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/bls12381/signature_subgroup_check_internal/sources',
																children: []
															}
														]
													},
													{
														name: 'validate_pubkey_internal',
														path: 'testsuite/fuzzer/data/0x1/bls12381/validate_pubkey_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/bls12381/validate_pubkey_internal/sources',
																children: []
															}
														]
													},
													{
														name: 'verify_aggregate_signature_internal',
														path: 'testsuite/fuzzer/data/0x1/bls12381/verify_aggregate_signature_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/bls12381/verify_aggregate_signature_internal/sources',
																children: []
															}
														]
													},
													{
														name: 'verify_multisignature_internal',
														path: 'testsuite/fuzzer/data/0x1/bls12381/verify_multisignature_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/bls12381/verify_multisignature_internal/sources',
																children: []
															}
														]
													},
													{
														name: 'verify_normal_signature_internal',
														path: 'testsuite/fuzzer/data/0x1/bls12381/verify_normal_signature_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/bls12381/verify_normal_signature_internal/sources',
																children: []
															}
														]
													},
													{
														name: 'verify_proof_of_possession_internal',
														path: 'testsuite/fuzzer/data/0x1/bls12381/verify_proof_of_possession_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/bls12381/verify_proof_of_possession_internal/sources',
																children: []
															}
														]
													},
													{
														name: 'verify_signature_share_internal',
														path: 'testsuite/fuzzer/data/0x1/bls12381/verify_signature_share_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/bls12381/verify_signature_share_internal/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'cmp',
												path: 'testsuite/fuzzer/data/0x1/cmp',
												children: [
													{
														name: 'compare',
														path: 'testsuite/fuzzer/data/0x1/cmp/compare',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/cmp/compare/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'crypto_algebra',
												path: 'testsuite/fuzzer/data/0x1/crypto_algebra',
												children: [
													{
														name: 'add_internal',
														path: 'testsuite/fuzzer/data/0x1/crypto_algebra/add_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/crypto_algebra/add_internal/sources',
																children: []
															}
														]
													},
													{
														name: 'deserialize_internal',
														path: 'testsuite/fuzzer/data/0x1/crypto_algebra/deserialize_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/crypto_algebra/deserialize_internal/sources',
																children: []
															}
														]
													},
													{
														name: 'div_internal',
														path: 'testsuite/fuzzer/data/0x1/crypto_algebra/div_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/crypto_algebra/div_internal/sources',
																children: []
															}
														]
													},
													{
														name: 'double_internal',
														path: 'testsuite/fuzzer/data/0x1/crypto_algebra/double_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/crypto_algebra/double_internal/sources',
																children: []
															}
														]
													},
													{
														name: 'downcast_internal',
														path: 'testsuite/fuzzer/data/0x1/crypto_algebra/downcast_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/crypto_algebra/downcast_internal/sources',
																children: []
															}
														]
													},
													{
														name: 'eq_internal',
														path: 'testsuite/fuzzer/data/0x1/crypto_algebra/eq_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/crypto_algebra/eq_internal/sources',
																children: []
															}
														]
													},
													{
														name: 'from_u64_internal',
														path: 'testsuite/fuzzer/data/0x1/crypto_algebra/from_u64_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/crypto_algebra/from_u64_internal/sources',
																children: []
															}
														]
													},
													{
														name: 'hash_to_internal',
														path: 'testsuite/fuzzer/data/0x1/crypto_algebra/hash_to_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/crypto_algebra/hash_to_internal/sources',
																children: []
															}
														]
													},
													{
														name: 'inv_internal',
														path: 'testsuite/fuzzer/data/0x1/crypto_algebra/inv_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/crypto_algebra/inv_internal/sources',
																children: []
															}
														]
													},
													{
														name: 'mul_internal',
														path: 'testsuite/fuzzer/data/0x1/crypto_algebra/mul_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/crypto_algebra/mul_internal/sources',
																children: []
															}
														]
													},
													{
														name: 'multi_pairing_internal',
														path: 'testsuite/fuzzer/data/0x1/crypto_algebra/multi_pairing_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/crypto_algebra/multi_pairing_internal/sources',
																children: []
															}
														]
													},
													{
														name: 'multi_scalar_mul_internal',
														path: 'testsuite/fuzzer/data/0x1/crypto_algebra/multi_scalar_mul_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/crypto_algebra/multi_scalar_mul_internal/sources',
																children: []
															}
														]
													},
													{
														name: 'neg_internal',
														path: 'testsuite/fuzzer/data/0x1/crypto_algebra/neg_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/crypto_algebra/neg_internal/sources',
																children: []
															}
														]
													},
													{
														name: 'one_internal',
														path: 'testsuite/fuzzer/data/0x1/crypto_algebra/one_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/crypto_algebra/one_internal/sources',
																children: []
															}
														]
													},
													{
														name: 'order_internal',
														path: 'testsuite/fuzzer/data/0x1/crypto_algebra/order_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/crypto_algebra/order_internal/sources',
																children: []
															}
														]
													},
													{
														name: 'pairing_internal',
														path: 'testsuite/fuzzer/data/0x1/crypto_algebra/pairing_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/crypto_algebra/pairing_internal/sources',
																children: []
															}
														]
													},
													{
														name: 'scalar_mul_internal',
														path: 'testsuite/fuzzer/data/0x1/crypto_algebra/scalar_mul_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/crypto_algebra/scalar_mul_internal/sources',
																children: []
															}
														]
													},
													{
														name: 'serialize_internal',
														path: 'testsuite/fuzzer/data/0x1/crypto_algebra/serialize_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/crypto_algebra/serialize_internal/sources',
																children: []
															}
														]
													},
													{
														name: 'sqr_internal',
														path: 'testsuite/fuzzer/data/0x1/crypto_algebra/sqr_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/crypto_algebra/sqr_internal/sources',
																children: []
															}
														]
													},
													{
														name: 'sub_internal',
														path: 'testsuite/fuzzer/data/0x1/crypto_algebra/sub_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/crypto_algebra/sub_internal/sources',
																children: []
															}
														]
													},
													{
														name: 'upcast_internal',
														path: 'testsuite/fuzzer/data/0x1/crypto_algebra/upcast_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/crypto_algebra/upcast_internal/sources',
																children: []
															}
														]
													},
													{
														name: 'zero_internal',
														path: 'testsuite/fuzzer/data/0x1/crypto_algebra/zero_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/crypto_algebra/zero_internal/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'debug',
												path: 'testsuite/fuzzer/data/0x1/debug',
												children: [
													{
														name: 'native_print',
														path: 'testsuite/fuzzer/data/0x1/debug/native_print',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/debug/native_print/sources',
																children: []
															}
														]
													},
													{
														name: 'native_stack_trace',
														path: 'testsuite/fuzzer/data/0x1/debug/native_stack_trace',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/debug/native_stack_trace/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'ed25519',
												path: 'testsuite/fuzzer/data/0x1/ed25519',
												children: [
													{
														name: 'public_key_validate_internal',
														path: 'testsuite/fuzzer/data/0x1/ed25519/public_key_validate_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/ed25519/public_key_validate_internal/sources',
																children: []
															}
														]
													},
													{
														name: 'signature_verify_strict_internal',
														path: 'testsuite/fuzzer/data/0x1/ed25519/signature_verify_strict_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/ed25519/signature_verify_strict_internal/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'event',
												path: 'testsuite/fuzzer/data/0x1/event',
												children: [
													{
														name: 'write_module_event_to_store',
														path: 'testsuite/fuzzer/data/0x1/event/write_module_event_to_store',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/event/write_module_event_to_store/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'function_info',
												path: 'testsuite/fuzzer/data/0x1/function_info',
												children: [
													{
														name: 'is_identifier',
														path: 'testsuite/fuzzer/data/0x1/function_info/is_identifier',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/function_info/is_identifier/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'function_values',
												path: 'testsuite/fuzzer/data/0x1/function_values',
												children: [
													{
														name: 'any',
														path: 'testsuite/fuzzer/data/0x1/function_values/any',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/function_values/any/sources',
																children: []
															}
														]
													},
													{
														name: 'ref',
														path: 'testsuite/fuzzer/data/0x1/function_values/ref',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/function_values/ref/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'hash',
												path: 'testsuite/fuzzer/data/0x1/hash',
												children: [
													{
														name: 'sha2_256',
														path: 'testsuite/fuzzer/data/0x1/hash/sha2_256',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/hash/sha2_256/sources',
																children: []
															}
														]
													},
													{
														name: 'sha3_256',
														path: 'testsuite/fuzzer/data/0x1/hash/sha3_256',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/hash/sha3_256/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'multi_ed25519',
												path: 'testsuite/fuzzer/data/0x1/multi_ed25519',
												children: [
													{
														name: 'public_key_validate_internal',
														path: 'testsuite/fuzzer/data/0x1/multi_ed25519/public_key_validate_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/multi_ed25519/public_key_validate_internal/sources',
																children: []
															}
														]
													},
													{
														name: 'public_key_validate_v2_internal',
														path: 'testsuite/fuzzer/data/0x1/multi_ed25519/public_key_validate_v2_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/multi_ed25519/public_key_validate_v2_internal/sources',
																children: []
															}
														]
													},
													{
														name: 'signature_verify_strict_internal',
														path: 'testsuite/fuzzer/data/0x1/multi_ed25519/signature_verify_strict_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/multi_ed25519/signature_verify_strict_internal/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'object',
												path: 'testsuite/fuzzer/data/0x1/object',
												children: [
													{
														name: 'create_user_derived_object_address_impl',
														path: 'testsuite/fuzzer/data/0x1/object/create_user_derived_object_address_impl',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/object/create_user_derived_object_address_impl/sources',
																children: []
															}
														]
													},
													{
														name: 'exists_at',
														path: 'testsuite/fuzzer/data/0x1/object/exists_at',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/object/exists_at/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'permissioned_signer',
												path: 'testsuite/fuzzer/data/0x1/permissioned_signer',
												children: [
													{
														name: 'is_permissioned_signer_impl',
														path: 'testsuite/fuzzer/data/0x1/permissioned_signer/is_permissioned_signer_impl',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/permissioned_signer/is_permissioned_signer_impl/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'randomness',
												path: 'testsuite/fuzzer/data/0x1/randomness',
												children: [
													{
														name: 'fetch_and_increment_txn_counter',
														path: 'testsuite/fuzzer/data/0x1/randomness/fetch_and_increment_txn_counter',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/randomness/fetch_and_increment_txn_counter/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'ristretto255',
												path: 'testsuite/fuzzer/data/0x1/ristretto255',
												children: [
													{
														name: 'basepoint_double_mul_internal',
														path: 'testsuite/fuzzer/data/0x1/ristretto255/basepoint_double_mul_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/ristretto255/basepoint_double_mul_internal/sources',
																children: []
															}
														]
													},
													{
														name: 'basepoint_mul_internal',
														path: 'testsuite/fuzzer/data/0x1/ristretto255/basepoint_mul_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/ristretto255/basepoint_mul_internal/sources',
																children: []
															}
														]
													},
													{
														name: 'double_scalar_mul_internal',
														path: 'testsuite/fuzzer/data/0x1/ristretto255/double_scalar_mul_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/ristretto255/double_scalar_mul_internal/sources',
																children: []
															}
														]
													},
													{
														name: 'multi_scalar_mul_internal',
														path: 'testsuite/fuzzer/data/0x1/ristretto255/multi_scalar_mul_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/ristretto255/multi_scalar_mul_internal/sources',
																children: []
															}
														]
													},
													{
														name: 'new_point_from_64_uniform_bytes_internal',
														path: 'testsuite/fuzzer/data/0x1/ristretto255/new_point_from_64_uniform_bytes_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/ristretto255/new_point_from_64_uniform_bytes_internal/sources',
																children: []
															}
														]
													},
													{
														name: 'new_point_from_sha512_internal',
														path: 'testsuite/fuzzer/data/0x1/ristretto255/new_point_from_sha512_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/ristretto255/new_point_from_sha512_internal/sources',
																children: []
															}
														]
													},
													{
														name: 'point_add_internal',
														path: 'testsuite/fuzzer/data/0x1/ristretto255/point_add_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/ristretto255/point_add_internal/sources',
																children: []
															}
														]
													},
													{
														name: 'point_clone_internal',
														path: 'testsuite/fuzzer/data/0x1/ristretto255/point_clone_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/ristretto255/point_clone_internal/sources',
																children: []
															}
														]
													},
													{
														name: 'point_compress_internal',
														path: 'testsuite/fuzzer/data/0x1/ristretto255/point_compress_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/ristretto255/point_compress_internal/sources',
																children: []
															}
														]
													},
													{
														name: 'point_decompress_internal',
														path: 'testsuite/fuzzer/data/0x1/ristretto255/point_decompress_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/ristretto255/point_decompress_internal/sources',
																children: []
															}
														]
													},
													{
														name: 'point_equals',
														path: 'testsuite/fuzzer/data/0x1/ristretto255/point_equals',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/ristretto255/point_equals/sources',
																children: []
															}
														]
													},
													{
														name: 'point_identity_internal',
														path: 'testsuite/fuzzer/data/0x1/ristretto255/point_identity_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/ristretto255/point_identity_internal/sources',
																children: []
															}
														]
													},
													{
														name: 'point_is_canonical_internal',
														path: 'testsuite/fuzzer/data/0x1/ristretto255/point_is_canonical_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/ristretto255/point_is_canonical_internal/sources',
																children: []
															}
														]
													},
													{
														name: 'point_mul_internal',
														path: 'testsuite/fuzzer/data/0x1/ristretto255/point_mul_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/ristretto255/point_mul_internal/sources',
																children: []
															}
														]
													},
													{
														name: 'point_neg_internal',
														path: 'testsuite/fuzzer/data/0x1/ristretto255/point_neg_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/ristretto255/point_neg_internal/sources',
																children: []
															}
														]
													},
													{
														name: 'point_sub_internal',
														path: 'testsuite/fuzzer/data/0x1/ristretto255/point_sub_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/ristretto255/point_sub_internal/sources',
																children: []
															}
														]
													},
													{
														name: 'scalar_add_internal',
														path: 'testsuite/fuzzer/data/0x1/ristretto255/scalar_add_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/ristretto255/scalar_add_internal/sources',
																children: []
															}
														]
													},
													{
														name: 'scalar_from_sha512_internal',
														path: 'testsuite/fuzzer/data/0x1/ristretto255/scalar_from_sha512_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/ristretto255/scalar_from_sha512_internal/sources',
																children: []
															}
														]
													},
													{
														name: 'scalar_from_u128_internal',
														path: 'testsuite/fuzzer/data/0x1/ristretto255/scalar_from_u128_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/ristretto255/scalar_from_u128_internal/sources',
																children: []
															}
														]
													},
													{
														name: 'scalar_from_u64_internal',
														path: 'testsuite/fuzzer/data/0x1/ristretto255/scalar_from_u64_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/ristretto255/scalar_from_u64_internal/sources',
																children: []
															}
														]
													},
													{
														name: 'scalar_invert_internal',
														path: 'testsuite/fuzzer/data/0x1/ristretto255/scalar_invert_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/ristretto255/scalar_invert_internal/sources',
																children: []
															}
														]
													},
													{
														name: 'scalar_is_canonical_internal',
														path: 'testsuite/fuzzer/data/0x1/ristretto255/scalar_is_canonical_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/ristretto255/scalar_is_canonical_internal/sources',
																children: []
															}
														]
													},
													{
														name: 'scalar_mul_internal',
														path: 'testsuite/fuzzer/data/0x1/ristretto255/scalar_mul_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/ristretto255/scalar_mul_internal/sources',
																children: []
															}
														]
													},
													{
														name: 'scalar_reduced_from_32_bytes_internal',
														path: 'testsuite/fuzzer/data/0x1/ristretto255/scalar_reduced_from_32_bytes_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/ristretto255/scalar_reduced_from_32_bytes_internal/sources',
																children: []
															}
														]
													},
													{
														name: 'scalar_sub_internal',
														path: 'testsuite/fuzzer/data/0x1/ristretto255/scalar_sub_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/ristretto255/scalar_sub_internal/sources',
																children: []
															}
														]
													},
													{
														name: 'scalar_uniform_from_64_bytes_internal',
														path: 'testsuite/fuzzer/data/0x1/ristretto255/scalar_uniform_from_64_bytes_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/ristretto255/scalar_uniform_from_64_bytes_internal/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'ristretto255_bulletproofs',
												path: 'testsuite/fuzzer/data/0x1/ristretto255_bulletproofs',
												children: [
													{
														name: 'verify_batch_range_proof_internal',
														path: 'testsuite/fuzzer/data/0x1/ristretto255_bulletproofs/verify_batch_range_proof_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/ristretto255_bulletproofs/verify_batch_range_proof_internal/sources',
																children: []
															}
														]
													},
													{
														name: 'verify_range_proof_internal',
														path: 'testsuite/fuzzer/data/0x1/ristretto255_bulletproofs/verify_range_proof_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/ristretto255_bulletproofs/verify_range_proof_internal/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'secp256k1',
												path: 'testsuite/fuzzer/data/0x1/secp256k1',
												children: [
													{
														name: 'ecdsa_recover_internal',
														path: 'testsuite/fuzzer/data/0x1/secp256k1/ecdsa_recover_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/secp256k1/ecdsa_recover_internal/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'signer',
												path: 'testsuite/fuzzer/data/0x1/signer',
												children: [
													{
														name: 'borrow_address',
														path: 'testsuite/fuzzer/data/0x1/signer/borrow_address',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/signer/borrow_address/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'string',
												path: 'testsuite/fuzzer/data/0x1/string',
												children: [
													{
														name: 'internal_check_utf8',
														path: 'testsuite/fuzzer/data/0x1/string/internal_check_utf8',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/string/internal_check_utf8/sources',
																children: []
															}
														]
													},
													{
														name: 'internal_index_of',
														path: 'testsuite/fuzzer/data/0x1/string/internal_index_of',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/string/internal_index_of/sources',
																children: []
															}
														]
													},
													{
														name: 'internal_is_char_boundary',
														path: 'testsuite/fuzzer/data/0x1/string/internal_is_char_boundary',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/string/internal_is_char_boundary/sources',
																children: []
															}
														]
													},
													{
														name: 'internal_sub_string',
														path: 'testsuite/fuzzer/data/0x1/string/internal_sub_string',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/string/internal_sub_string/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'string_utils',
												path: 'testsuite/fuzzer/data/0x1/string_utils',
												children: [
													{
														name: 'native_format',
														path: 'testsuite/fuzzer/data/0x1/string_utils/native_format',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/string_utils/native_format/sources',
																children: []
															}
														]
													},
													{
														name: 'native_format_list',
														path: 'testsuite/fuzzer/data/0x1/string_utils/native_format_list',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/string_utils/native_format_list/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'transaction_context',
												path: 'testsuite/fuzzer/data/0x1/transaction_context',
												children: [
													{
														name: 'chain_id_internal',
														path: 'testsuite/fuzzer/data/0x1/transaction_context/chain_id_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/transaction_context/chain_id_internal/sources',
																children: []
															}
														]
													},
													{
														name: 'entry_function_payload_internal',
														path: 'testsuite/fuzzer/data/0x1/transaction_context/entry_function_payload_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/transaction_context/entry_function_payload_internal/sources',
																children: []
															}
														]
													},
													{
														name: 'gas_payer_internal',
														path: 'testsuite/fuzzer/data/0x1/transaction_context/gas_payer_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/transaction_context/gas_payer_internal/sources',
																children: []
															}
														]
													},
													{
														name: 'gas_unit_price_internal',
														path: 'testsuite/fuzzer/data/0x1/transaction_context/gas_unit_price_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/transaction_context/gas_unit_price_internal/sources',
																children: []
															}
														]
													},
													{
														name: 'generate_unique_address',
														path: 'testsuite/fuzzer/data/0x1/transaction_context/generate_unique_address',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/transaction_context/generate_unique_address/sources',
																children: []
															}
														]
													},
													{
														name: 'get_script_hash',
														path: 'testsuite/fuzzer/data/0x1/transaction_context/get_script_hash',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/transaction_context/get_script_hash/sources',
																children: []
															}
														]
													},
													{
														name: 'get_txn_hash',
														path: 'testsuite/fuzzer/data/0x1/transaction_context/get_txn_hash',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/transaction_context/get_txn_hash/sources',
																children: []
															}
														]
													},
													{
														name: 'max_gas_amount_internal',
														path: 'testsuite/fuzzer/data/0x1/transaction_context/max_gas_amount_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/transaction_context/max_gas_amount_internal/sources',
																children: []
															}
														]
													},
													{
														name: 'multisig_payload_internal',
														path: 'testsuite/fuzzer/data/0x1/transaction_context/multisig_payload_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/transaction_context/multisig_payload_internal/sources',
																children: []
															}
														]
													},
													{
														name: 'secondary_signers_internal',
														path: 'testsuite/fuzzer/data/0x1/transaction_context/secondary_signers_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/transaction_context/secondary_signers_internal/sources',
																children: []
															}
														]
													},
													{
														name: 'sender_internal',
														path: 'testsuite/fuzzer/data/0x1/transaction_context/sender_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/transaction_context/sender_internal/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'type_info',
												path: 'testsuite/fuzzer/data/0x1/type_info',
												children: [
													{
														name: 'chain_id_internal',
														path: 'testsuite/fuzzer/data/0x1/type_info/chain_id_internal',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/type_info/chain_id_internal/sources',
																children: []
															}
														]
													},
													{
														name: 'type_name',
														path: 'testsuite/fuzzer/data/0x1/type_info/type_name',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/type_info/type_name/sources',
																children: []
															}
														]
													},
													{
														name: 'type_of',
														path: 'testsuite/fuzzer/data/0x1/type_info/type_of',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/type_info/type_of/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'vector',
												path: 'testsuite/fuzzer/data/0x1/vector',
												children: [
													{
														name: 'borrow',
														path: 'testsuite/fuzzer/data/0x1/vector/borrow',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/vector/borrow/sources',
																children: []
															}
														]
													},
													{
														name: 'borrow_mut',
														path: 'testsuite/fuzzer/data/0x1/vector/borrow_mut',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/vector/borrow_mut/sources',
																children: []
															}
														]
													},
													{
														name: 'destroy_empty',
														path: 'testsuite/fuzzer/data/0x1/vector/destroy_empty',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/vector/destroy_empty/sources',
																children: []
															}
														]
													},
													{
														name: 'empty',
														path: 'testsuite/fuzzer/data/0x1/vector/empty',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/vector/empty/sources',
																children: []
															}
														]
													},
													{
														name: 'length',
														path: 'testsuite/fuzzer/data/0x1/vector/length',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/vector/length/sources',
																children: []
															}
														]
													},
													{
														name: 'move_range',
														path: 'testsuite/fuzzer/data/0x1/vector/move_range',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/vector/move_range/sources',
																children: []
															}
														]
													},
													{
														name: 'pop_back',
														path: 'testsuite/fuzzer/data/0x1/vector/pop_back',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/vector/pop_back/sources',
																children: []
															}
														]
													},
													{
														name: 'push_back',
														path: 'testsuite/fuzzer/data/0x1/vector/push_back',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/vector/push_back/sources',
																children: []
															}
														]
													},
													{
														name: 'swap',
														path: 'testsuite/fuzzer/data/0x1/vector/swap',
														children: [
															{
																name: 'sources',
																path: 'testsuite/fuzzer/data/0x1/vector/swap/sources',
																children: []
															}
														]
													}
												]
											}
										]
									},
									{
										name: 'install-federated-jwks',
										path: 'testsuite/fuzzer/data/install-federated-jwks',
										children: [
											{
												name: 'sources',
												path: 'testsuite/fuzzer/data/install-federated-jwks/sources',
												children: []
											}
										]
									},
									{
										name: 'transactional',
										path: 'testsuite/fuzzer/data/transactional',
										children: []
									}
								]
							},
							{
								name: 'fuzz',
								path: 'testsuite/fuzzer/fuzz',
								crateNames: [
									'fuzzer-fuzz',
									'move_value_deserialize',
									'move_move_value_deserialize',
									'move_move_value_decorate',
									'signed_transaction_deserialize',
									'move_aptosvm_publish_and_run',
									'move_aptosvm_publish',
									'move_aptosvm_authenticators',
									'use_case_aware_shuffler',
									'deserialize_script_module',
									'move_bytecode_verifier_compiled_modules',
									'type_tag_to_string',
									'move_aptosvm_publish_and_run_transactional',
									'u256_diff_fuzz'
								],
								children: [
									{
										name: 'dictionaries',
										path: 'testsuite/fuzzer/fuzz/dictionaries',
										children: []
									},
									{
										name: 'fuzz_targets',
										path: 'testsuite/fuzzer/fuzz/fuzz_targets',
										children: [
											{
												name: 'move',
												path: 'testsuite/fuzzer/fuzz/fuzz_targets/move',
												children: [
													{
														name: 'utils',
														path: 'testsuite/fuzzer/fuzz/fuzz_targets/move/utils',
														children: []
													}
												]
											}
										]
									}
								]
							},
							{
								name: 'google-oss-fuzz',
								path: 'testsuite/fuzzer/google-oss-fuzz',
								children: []
							},
							{
								name: 'src',
								path: 'testsuite/fuzzer/src',
								children: []
							}
						]
					},
					{
						name: 'generate-format',
						path: 'testsuite/generate-format',
						crateNames: ['generate-format', 'compute'],
						children: [
							{
								name: 'src',
								path: 'testsuite/generate-format/src',
								children: []
							},
							{
								name: 'tests',
								path: 'testsuite/generate-format/tests',
								children: [
									{
										name: 'staged',
										path: 'testsuite/generate-format/tests/staged',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'loadtest-k6',
						path: 'testsuite/loadtest-k6',
						children: [
							{
								name: 'src',
								path: 'testsuite/loadtest-k6/src',
								children: []
							}
						]
					},
					{
						name: 'pangu_lib',
						path: 'testsuite/pangu_lib',
						children: [
							{
								name: 'fixtures',
								path: 'testsuite/pangu_lib/fixtures',
								children: []
							},
							{
								name: 'node_commands',
								path: 'testsuite/pangu_lib/node_commands',
								children: []
							},
							{
								name: 'template_testnet_files',
								path: 'testsuite/pangu_lib/template_testnet_files',
								children: []
							},
							{
								name: 'testnet_commands',
								path: 'testsuite/pangu_lib/testnet_commands',
								children: []
							},
							{
								name: 'tests',
								path: 'testsuite/pangu_lib/tests',
								children: []
							}
						]
					},
					{
						name: 'replay-verify',
						path: 'testsuite/replay-verify',
						children: []
					},
					{
						name: 'smoke-test',
						path: 'testsuite/smoke-test',
						crateNames: ['smoke-test'],
						children: [
							{
								name: 'src',
								path: 'testsuite/smoke-test/src',
								children: [
									{
										name: 'aptos',
										path: 'testsuite/smoke-test/src/aptos',
										children: [
											{
												name: 'package_publish_modules_v1',
												path: 'testsuite/smoke-test/src/aptos/package_publish_modules_v1',
												children: [
													{
														name: 'sources',
														path: 'testsuite/smoke-test/src/aptos/package_publish_modules_v1/sources',
														children: []
													}
												]
											},
											{
												name: 'package_publish_modules_v2',
												path: 'testsuite/smoke-test/src/aptos/package_publish_modules_v2',
												children: [
													{
														name: 'sources',
														path: 'testsuite/smoke-test/src/aptos/package_publish_modules_v2/sources',
														children: []
													}
												]
											},
											{
												name: 'package_publish_modules_v3',
												path: 'testsuite/smoke-test/src/aptos/package_publish_modules_v3',
												children: [
													{
														name: 'sources',
														path: 'testsuite/smoke-test/src/aptos/package_publish_modules_v3/sources',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'aptos_cli',
										path: 'testsuite/smoke-test/src/aptos_cli',
										children: []
									},
									{
										name: 'chunky_dkg',
										path: 'testsuite/smoke-test/src/chunky_dkg',
										children: []
									},
									{
										name: 'consensus',
										path: 'testsuite/smoke-test/src/consensus',
										children: [
											{
												name: 'dag',
												path: 'testsuite/smoke-test/src/consensus/dag',
												children: []
											}
										]
									},
									{
										name: 'decryption',
										path: 'testsuite/smoke-test/src/decryption',
										children: []
									},
									{
										name: 'jwks',
										path: 'testsuite/smoke-test/src/jwks',
										children: [
											{
												name: 'dummy_provider',
												path: 'testsuite/smoke-test/src/jwks/dummy_provider',
												children: []
											}
										]
									},
									{
										name: 'randomness',
										path: 'testsuite/smoke-test/src/randomness',
										children: []
									},
									{
										name: 'storage_native_position',
										path: 'testsuite/smoke-test/src/storage_native_position',
										children: [
											{
												name: 'scripts',
												path: 'testsuite/smoke-test/src/storage_native_position/scripts',
												children: []
											},
											{
												name: 'sources',
												path: 'testsuite/smoke-test/src/storage_native_position/sources',
												children: []
											}
										]
									}
								]
							}
						]
					},
					{
						name: 'test_framework',
						path: 'testsuite/test_framework',
						children: []
					},
					{
						name: 'testcases',
						path: 'testsuite/testcases',
						crateNames: ['aptos-testcases', 'forge-local-compatibility', 'forge-local-performance'],
						children: [
							{
								name: 'src',
								path: 'testsuite/testcases/src',
								children: [
									{
										name: 'data',
										path: 'testsuite/testcases/src/data',
										children: []
									}
								]
							},
							{
								name: 'tests',
								path: 'testsuite/testcases/tests',
								children: []
							}
						]
					},
					{
						name: 'verify_core',
						path: 'testsuite/verify_core',
						children: []
					}
				]
			},
			{
				name: 'third_party',
				path: 'third_party',
				children: [
					{
						name: 'move',
						path: 'third_party/move',
						children: [
							{
								name: 'brainstorming',
								path: 'third_party/move/brainstorming',
								children: []
							},
							{
								name: 'changes',
								path: 'third_party/move/changes',
								children: []
							},
							{
								name: 'documentation',
								path: 'third_party/move/documentation',
								children: [
									{
										name: 'book',
										path: 'third_party/move/documentation/book',
										children: [
											{
												name: 'src',
												path: 'third_party/move/documentation/book/src',
												children: []
											},
											{
												name: 'theme',
												path: 'third_party/move/documentation/book/theme',
												children: []
											}
										]
									},
									{
										name: 'framework-book',
										path: 'third_party/move/documentation/framework-book',
										children: [
											{
												name: 'builder',
												path: 'third_party/move/documentation/framework-book/builder',
												crateNames: ['aptos-framework-book-builder'],
												children: [
													{
														name: 'src',
														path: 'third_party/move/documentation/framework-book/builder/src',
														children: []
													}
												]
											},
											{
												name: 'src',
												path: 'third_party/move/documentation/framework-book/src',
												children: []
											},
											{
												name: 'theme',
												path: 'third_party/move/documentation/framework-book/theme',
												children: []
											}
										]
									},
									{
										name: 'safety26',
										path: 'third_party/move/documentation/safety26',
										children: []
									},
									{
										name: 'shared',
										path: 'third_party/move/documentation/shared',
										children: []
									},
									{
										name: 'spec',
										path: 'third_party/move/documentation/spec',
										children: []
									}
								]
							},
							{
								name: 'extensions',
								path: 'third_party/move/extensions',
								children: [
									{
										name: 'move-table-extension',
										path: 'third_party/move/extensions/move-table-extension',
										crateNames: ['move-table-extension'],
										children: [
											{
												name: 'sources',
												path: 'third_party/move/extensions/move-table-extension/sources',
												children: []
											},
											{
												name: 'src',
												path: 'third_party/move/extensions/move-table-extension/src',
												children: []
											},
											{
												name: 'tests',
												path: 'third_party/move/extensions/move-table-extension/tests',
												children: []
											}
										]
									}
								]
							},
							{
								name: 'mono-move',
								path: 'third_party/move/mono-move',
								children: [
									{
										name: 'alloc',
										path: 'third_party/move/mono-move/alloc',
										crateNames: ['mono-move-alloc'],
										children: [
											{
												name: 'src',
												path: 'third_party/move/mono-move/alloc/src',
												children: []
											},
											{
												name: 'tests',
												path: 'third_party/move/mono-move/alloc/tests',
												children: []
											}
										]
									},
									{
										name: 'aptos-state-view-providers',
										path: 'third_party/move/mono-move/aptos-state-view-providers',
										crateNames: ['mono-move-aptos-state-view-providers'],
										children: [
											{
												name: 'src',
												path: 'third_party/move/mono-move/aptos-state-view-providers/src',
												children: []
											}
										]
									},
									{
										name: 'aptos-tests-parity',
										path: 'third_party/move/mono-move/aptos-tests-parity',
										children: []
									},
									{
										name: 'aptos-transaction-executor',
										path: 'third_party/move/mono-move/aptos-transaction-executor',
										crateNames: ['mono-move-aptos-transaction-executor'],
										children: [
											{
												name: 'src',
												path: 'third_party/move/mono-move/aptos-transaction-executor/src',
												children: [
													{
														name: 'materialize',
														path: 'third_party/move/mono-move/aptos-transaction-executor/src/materialize',
														children: []
													},
													{
														name: 'system_txns',
														path: 'third_party/move/mono-move/aptos-transaction-executor/src/system_txns',
														children: []
													},
													{
														name: 'user_txn',
														path: 'third_party/move/mono-move/aptos-transaction-executor/src/user_txn',
														children: []
													}
												]
											},
											{
												name: 'tests',
												path: 'third_party/move/mono-move/aptos-transaction-executor/tests',
												children: []
											}
										]
									},
									{
										name: 'core',
										path: 'third_party/move/mono-move/core',
										crateNames: ['mono-move-core'],
										children: [
											{
												name: 'src',
												path: 'third_party/move/mono-move/core/src',
												children: [
													{
														name: 'instruction',
														path: 'third_party/move/mono-move/core/src/instruction',
														children: []
													},
													{
														name: 'native',
														path: 'third_party/move/mono-move/core/src/native',
														children: []
													},
													{
														name: 'storage',
														path: 'third_party/move/mono-move/core/src/storage',
														children: []
													}
												]
											},
											{
												name: 'tests',
												path: 'third_party/move/mono-move/core/tests',
												children: []
											}
										]
									},
									{
										name: 'docs',
										path: 'third_party/move/mono-move/docs',
										children: []
									},
									{
										name: 'global-context',
										path: 'third_party/move/mono-move/global-context',
										crateNames: ['mono-move-global-context'],
										children: [
											{
												name: 'src',
												path: 'third_party/move/mono-move/global-context/src',
												children: [
													{
														name: 'context',
														path: 'third_party/move/mono-move/global-context/src/context',
														children: []
													}
												]
											},
											{
												name: 'tests',
												path: 'third_party/move/mono-move/global-context/tests',
												children: []
											}
										]
									},
									{
										name: 'lean-link',
										path: 'third_party/move/mono-move/lean-link',
										crateNames: ['mono-move-lean-link'],
										children: [
											{
												name: 'src',
												path: 'third_party/move/mono-move/lean-link/src',
												children: []
											},
											{
												name: 'tests',
												path: 'third_party/move/mono-move/lean-link/tests',
												children: []
											}
										]
									},
									{
										name: 'loader',
										path: 'third_party/move/mono-move/loader',
										crateNames: ['mono-move-loader'],
										children: [
											{
												name: 'src',
												path: 'third_party/move/mono-move/loader/src',
												children: []
											},
											{
												name: 'tests',
												path: 'third_party/move/mono-move/loader/tests',
												children: []
											}
										]
									},
									{
										name: 'natives',
										path: 'third_party/move/mono-move/natives',
										crateNames: ['mono-move-natives'],
										children: [
											{
												name: 'src',
												path: 'third_party/move/mono-move/natives/src',
												children: [
													{
														name: 'crypto_algebra',
														path: 'third_party/move/mono-move/natives/src/crypto_algebra',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'orchestrator',
										path: 'third_party/move/mono-move/orchestrator',
										crateNames: ['mono-move-orchestrator', 'mseir-compiler'],
										children: [
											{
												name: 'src',
												path: 'third_party/move/mono-move/orchestrator/src',
												children: [
													{
														name: 'bin',
														path: 'third_party/move/mono-move/orchestrator/src/bin',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'replay',
										path: 'third_party/move/mono-move/replay',
										crateNames: ['mono-move-replay'],
										children: [
											{
												name: 'docs',
												path: 'third_party/move/mono-move/replay/docs',
												children: []
											},
											{
												name: 'src',
												path: 'third_party/move/mono-move/replay/src',
												children: []
											},
											{
												name: 'tests',
												path: 'third_party/move/mono-move/replay/tests',
												children: []
											}
										]
									},
									{
										name: 'replay-benchmark',
										path: 'third_party/move/mono-move/replay-benchmark',
										crateNames: ['mono-move-replay-benchmark'],
										children: [
											{
												name: 'data',
												path: 'third_party/move/mono-move/replay-benchmark/data',
												children: []
											},
											{
												name: 'src',
												path: 'third_party/move/mono-move/replay-benchmark/src',
												children: []
											}
										]
									},
									{
										name: 'replay-common',
										path: 'third_party/move/mono-move/replay-common',
										crateNames: ['mono-move-replay-common'],
										children: [
											{
												name: 'src',
												path: 'third_party/move/mono-move/replay-common/src',
												children: []
											}
										]
									},
									{
										name: 'runtime',
										path: 'third_party/move/mono-move/runtime',
										crateNames: ['mono-move-runtime'],
										children: [
											{
												name: 'src',
												path: 'third_party/move/mono-move/runtime/src',
												children: [
													{
														name: 'heap',
														path: 'third_party/move/mono-move/runtime/src/heap',
														children: []
													},
													{
														name: 'value_conv',
														path: 'third_party/move/mono-move/runtime/src/value_conv',
														children: []
													}
												]
											},
											{
												name: 'tests',
												path: 'third_party/move/mono-move/runtime/tests',
												children: [
													{
														name: 'common',
														path: 'third_party/move/mono-move/runtime/tests/common',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'scripts',
										path: 'third_party/move/mono-move/scripts',
										children: []
									},
									{
										name: 'specializer',
										path: 'third_party/move/mono-move/specializer',
										crateNames: ['specializer'],
										children: [
											{
												name: 'src',
												path: 'third_party/move/mono-move/specializer/src',
												children: [
													{
														name: 'destack',
														path: 'third_party/move/mono-move/specializer/src/destack',
														children: []
													},
													{
														name: 'lower',
														path: 'third_party/move/mono-move/specializer/src/lower',
														children: []
													},
													{
														name: 'stackless_exec_ir',
														path: 'third_party/move/mono-move/specializer/src/stackless_exec_ir',
														children: []
													},
													{
														name: 'validate',
														path: 'third_party/move/mono-move/specializer/src/validate',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'testsuite',
										path: 'third_party/move/mono-move/testsuite',
										crateNames: [
											'mono-move-testsuite',
											'differential',
											'transactional',
											'fib',
											'nested_loop',
											'merge_sort',
											'bst',
											'match_sum',
											'int_arith_loop',
											'calls'
										],
										children: [
											{
												name: 'benches',
												path: 'third_party/move/mono-move/testsuite/benches',
												children: [
													{
														name: 'perf',
														path: 'third_party/move/mono-move/testsuite/benches/perf',
														children: []
													}
												]
											},
											{
												name: 'benches-e2e',
												path: 'third_party/move/mono-move/testsuite/benches-e2e',
												children: [
													{
														name: 'airdrop_fanout',
														path: 'third_party/move/mono-move/testsuite/benches-e2e/airdrop_fanout',
														children: [
															{
																name: 'sources',
																path: 'third_party/move/mono-move/testsuite/benches-e2e/airdrop_fanout/sources',
																children: []
															},
															{
																name: 'tests',
																path: 'third_party/move/mono-move/testsuite/benches-e2e/airdrop_fanout/tests',
																children: []
															}
														]
													},
													{
														name: 'bridge_relay',
														path: 'third_party/move/mono-move/testsuite/benches-e2e/bridge_relay',
														children: [
															{
																name: 'sources',
																path: 'third_party/move/mono-move/testsuite/benches-e2e/bridge_relay/sources',
																children: []
															},
															{
																name: 'tests',
																path: 'third_party/move/mono-move/testsuite/benches-e2e/bridge_relay/tests',
																children: []
															}
														]
													},
													{
														name: 'cdp_liquidation',
														path: 'third_party/move/mono-move/testsuite/benches-e2e/cdp_liquidation',
														children: [
															{
																name: 'sources',
																path: 'third_party/move/mono-move/testsuite/benches-e2e/cdp_liquidation/sources',
																children: []
															},
															{
																name: 'tests',
																path: 'third_party/move/mono-move/testsuite/benches-e2e/cdp_liquidation/tests',
																children: []
															}
														]
													},
													{
														name: 'clmm_swap',
														path: 'third_party/move/mono-move/testsuite/benches-e2e/clmm_swap',
														children: [
															{
																name: 'sources',
																path: 'third_party/move/mono-move/testsuite/benches-e2e/clmm_swap/sources',
																children: []
															},
															{
																name: 'tests',
																path: 'third_party/move/mono-move/testsuite/benches-e2e/clmm_swap/tests',
																children: []
															}
														]
													},
													{
														name: 'clob_avl',
														path: 'third_party/move/mono-move/testsuite/benches-e2e/clob_avl',
														children: [
															{
																name: 'sources',
																path: 'third_party/move/mono-move/testsuite/benches-e2e/clob_avl/sources',
																children: []
															},
															{
																name: 'tests',
																path: 'third_party/move/mono-move/testsuite/benches-e2e/clob_avl/tests',
																children: []
															}
														]
													},
													{
														name: 'dex_aggregator',
														path: 'third_party/move/mono-move/testsuite/benches-e2e/dex_aggregator',
														children: [
															{
																name: 'sources',
																path: 'third_party/move/mono-move/testsuite/benches-e2e/dex_aggregator/sources',
																children: []
															},
															{
																name: 'tests',
																path: 'third_party/move/mono-move/testsuite/benches-e2e/dex_aggregator/tests',
																children: []
															}
														]
													},
													{
														name: 'lending_market',
														path: 'third_party/move/mono-move/testsuite/benches-e2e/lending_market',
														children: [
															{
																name: 'sources',
																path: 'third_party/move/mono-move/testsuite/benches-e2e/lending_market/sources',
																children: []
															},
															{
																name: 'tests',
																path: 'third_party/move/mono-move/testsuite/benches-e2e/lending_market/tests',
																children: []
															}
														]
													},
													{
														name: 'nft_mint_market',
														path: 'third_party/move/mono-move/testsuite/benches-e2e/nft_mint_market',
														children: [
															{
																name: 'sources',
																path: 'third_party/move/mono-move/testsuite/benches-e2e/nft_mint_market/sources',
																children: []
															},
															{
																name: 'tests',
																path: 'third_party/move/mono-move/testsuite/benches-e2e/nft_mint_market/tests',
																children: []
															}
														]
													},
													{
														name: 'oracle_batch',
														path: 'third_party/move/mono-move/testsuite/benches-e2e/oracle_batch',
														children: [
															{
																name: 'sources',
																path: 'third_party/move/mono-move/testsuite/benches-e2e/oracle_batch/sources',
																children: []
															},
															{
																name: 'tests',
																path: 'third_party/move/mono-move/testsuite/benches-e2e/oracle_batch/tests',
																children: []
															}
														]
													},
													{
														name: 'stableswap',
														path: 'third_party/move/mono-move/testsuite/benches-e2e/stableswap',
														children: [
															{
																name: 'sources',
																path: 'third_party/move/mono-move/testsuite/benches-e2e/stableswap/sources',
																children: []
															},
															{
																name: 'tests',
																path: 'third_party/move/mono-move/testsuite/benches-e2e/stableswap/tests',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'e2e-perf',
												path: 'third_party/move/mono-move/testsuite/e2e-perf',
												children: []
											},
											{
												name: 'src',
												path: 'third_party/move/mono-move/testsuite/src',
												children: [
													{
														name: 'programs',
														path: 'third_party/move/mono-move/testsuite/src/programs',
														children: []
													}
												]
											},
											{
												name: 'tests',
												path: 'third_party/move/mono-move/testsuite/tests',
												children: [
													{
														name: 'common',
														path: 'third_party/move/mono-move/testsuite/tests/common',
														children: []
													},
													{
														name: 'test_cases',
														path: 'third_party/move/mono-move/testsuite/tests/test_cases',
														children: [
															{
																name: 'differential',
																path: 'third_party/move/mono-move/testsuite/tests/test_cases/differential',
																children: [
																	{
																		name: 'arithmetic',
																		path: 'third_party/move/mono-move/testsuite/tests/test_cases/differential/arithmetic',
																		children: []
																	},
																	{
																		name: 'bool',
																		path: 'third_party/move/mono-move/testsuite/tests/test_cases/differential/bool',
																		children: []
																	},
																	{
																		name: 'calls',
																		path: 'third_party/move/mono-move/testsuite/tests/test_cases/differential/calls',
																		children: []
																	},
																	{
																		name: 'casts',
																		path: 'third_party/move/mono-move/testsuite/tests/test_cases/differential/casts',
																		children: []
																	},
																	{
																		name: 'closures',
																		path: 'third_party/move/mono-move/testsuite/tests/test_cases/differential/closures',
																		children: []
																	},
																	{
																		name: 'constants',
																		path: 'third_party/move/mono-move/testsuite/tests/test_cases/differential/constants',
																		children: []
																	},
																	{
																		name: 'control_flow',
																		path: 'third_party/move/mono-move/testsuite/tests/test_cases/differential/control_flow',
																		children: []
																	},
																	{
																		name: 'enums',
																		path: 'third_party/move/mono-move/testsuite/tests/test_cases/differential/enums',
																		children: []
																	},
																	{
																		name: 'generics',
																		path: 'third_party/move/mono-move/testsuite/tests/test_cases/differential/generics',
																		children: []
																	},
																	{
																		name: 'global_storage',
																		path: 'third_party/move/mono-move/testsuite/tests/test_cases/differential/global_storage',
																		children: []
																	},
																	{
																		name: 'natives',
																		path: 'third_party/move/mono-move/testsuite/tests/test_cases/differential/natives',
																		children: []
																	},
																	{
																		name: 'optimizer',
																		path: 'third_party/move/mono-move/testsuite/tests/test_cases/differential/optimizer',
																		children: []
																	},
																	{
																		name: 'programs',
																		path: 'third_party/move/mono-move/testsuite/tests/test_cases/differential/programs',
																		children: []
																	},
																	{
																		name: 'reentrancy',
																		path: 'third_party/move/mono-move/testsuite/tests/test_cases/differential/reentrancy',
																		children: []
																	},
																	{
																		name: 'refs',
																		path: 'third_party/move/mono-move/testsuite/tests/test_cases/differential/refs',
																		children: []
																	},
																	{
																		name: 'structs',
																		path: 'third_party/move/mono-move/testsuite/tests/test_cases/differential/structs',
																		children: []
																	},
																	{
																		name: 'vectors',
																		path: 'third_party/move/mono-move/testsuite/tests/test_cases/differential/vectors',
																		children: []
																	}
																]
															}
														]
													},
													{
														name: 'test_utils',
														path: 'third_party/move/mono-move/testsuite/tests/test_utils',
														children: []
													},
													{
														name: 'unit-test-fixtures',
														path: 'third_party/move/mono-move/testsuite/tests/unit-test-fixtures',
														children: [
															{
																name: 'sources',
																path: 'third_party/move/mono-move/testsuite/tests/unit-test-fixtures/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'transactional-baselines',
												path: 'third_party/move/mono-move/testsuite/transactional-baselines',
												children: [
													{
														name: 'compiler-v2',
														path: 'third_party/move/mono-move/testsuite/transactional-baselines/compiler-v2',
														children: [
															{
																name: 'more-v1',
																path: 'third_party/move/mono-move/testsuite/transactional-baselines/compiler-v2/more-v1',
																children: [
																	{
																		name: 'parser',
																		path: 'third_party/move/mono-move/testsuite/transactional-baselines/compiler-v2/more-v1/parser',
																		children: []
																	}
																]
															},
															{
																name: 'no-v1-comparison',
																path: 'third_party/move/mono-move/testsuite/transactional-baselines/compiler-v2/no-v1-comparison',
																children: [
																	{
																		name: 'closures',
																		path: 'third_party/move/mono-move/testsuite/transactional-baselines/compiler-v2/no-v1-comparison/closures',
																		children: []
																	}
																]
															}
														]
													},
													{
														name: 'move-vm',
														path: 'third_party/move/mono-move/testsuite/transactional-baselines/move-vm',
														children: [
															{
																name: 'display',
																path: 'third_party/move/mono-move/testsuite/transactional-baselines/move-vm/display',
																children: []
															},
															{
																name: 'entry_points',
																path: 'third_party/move/mono-move/testsuite/transactional-baselines/move-vm/entry_points',
																children: []
															},
															{
																name: 'function_values_safety',
																path: 'third_party/move/mono-move/testsuite/transactional-baselines/move-vm/function_values_safety',
																children: []
															},
															{
																name: 'lazy_loading',
																path: 'third_party/move/mono-move/testsuite/transactional-baselines/move-vm/lazy_loading',
																children: []
															},
															{
																name: 'limits',
																path: 'third_party/move/mono-move/testsuite/transactional-baselines/move-vm/limits',
																children: []
															},
															{
																name: 'native_functions',
																path: 'third_party/move/mono-move/testsuite/transactional-baselines/move-vm/native_functions',
																children: []
															},
															{
																name: 're_entrancy',
																path: 'third_party/move/mono-move/testsuite/transactional-baselines/move-vm/re_entrancy',
																children: []
															},
															{
																name: 'recursion',
																path: 'third_party/move/mono-move/testsuite/transactional-baselines/move-vm/recursion',
																children: []
															},
															{
																name: 'stack_size',
																path: 'third_party/move/mono-move/testsuite/transactional-baselines/move-vm/stack_size',
																children: []
															}
														]
													}
												]
											}
										]
									},
									{
										name: 'unit-test-backend',
										path: 'third_party/move/mono-move/unit-test-backend',
										crateNames: ['mono-move-unit-test-backend'],
										children: [
											{
												name: 'src',
												path: 'third_party/move/mono-move/unit-test-backend/src',
												children: []
											}
										]
									},
									{
										name: 'vm-comparison',
										path: 'third_party/move/mono-move/vm-comparison',
										crateNames: ['vm-comparison'],
										children: [
											{
												name: 'src',
												path: 'third_party/move/mono-move/vm-comparison/src',
												children: []
											}
										]
									}
								]
							},
							{
								name: 'move-binary-format',
								path: 'third_party/move/move-binary-format',
								crateNames: ['move-binary-format'],
								children: [
									{
										name: 'serializer-tests',
										path: 'third_party/move/move-binary-format/serializer-tests',
										crateNames: ['serializer-tests'],
										children: [
											{
												name: 'src',
												path: 'third_party/move/move-binary-format/serializer-tests/src',
												children: []
											},
											{
												name: 'tests',
												path: 'third_party/move/move-binary-format/serializer-tests/tests',
												children: []
											}
										]
									},
									{
										name: 'src',
										path: 'third_party/move/move-binary-format/src',
										children: [
											{
												name: 'proptest_types',
												path: 'third_party/move/move-binary-format/src/proptest_types',
												children: []
											},
											{
												name: 'unit_tests',
												path: 'third_party/move/move-binary-format/src/unit_tests',
												children: []
											}
										]
									}
								]
							},
							{
								name: 'move-borrow-graph',
								path: 'third_party/move/move-borrow-graph',
								crateNames: ['move-borrow-graph'],
								children: [
									{
										name: 'src',
										path: 'third_party/move/move-borrow-graph/src',
										children: []
									}
								]
							},
							{
								name: 'move-bytecode-spec',
								path: 'third_party/move/move-bytecode-spec',
								crateNames: ['move-bytecode-spec'],
								children: [
									{
										name: 'src',
										path: 'third_party/move/move-bytecode-spec/src',
										children: []
									},
									{
										name: 'tests',
										path: 'third_party/move/move-bytecode-spec/tests',
										children: []
									}
								]
							},
							{
								name: 'move-bytecode-verifier',
								path: 'third_party/move/move-bytecode-verifier',
								crateNames: ['move-bytecode-verifier'],
								children: [
									{
										name: 'bytecode-verifier-tests',
										path: 'third_party/move/move-bytecode-verifier/bytecode-verifier-tests',
										crateNames: ['bytecode-verifier-tests'],
										children: [
											{
												name: 'src',
												path: 'third_party/move/move-bytecode-verifier/bytecode-verifier-tests/src',
												children: [
													{
														name: 'support',
														path: 'third_party/move/move-bytecode-verifier/bytecode-verifier-tests/src/support',
														children: []
													},
													{
														name: 'unit_tests',
														path: 'third_party/move/move-bytecode-verifier/bytecode-verifier-tests/src/unit_tests',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'invalid-mutations',
										path: 'third_party/move/move-bytecode-verifier/invalid-mutations',
										crateNames: ['move-bytecode-verifier-invalid-mutations'],
										children: [
											{
												name: 'src',
												path: 'third_party/move/move-bytecode-verifier/invalid-mutations/src',
												children: [
													{
														name: 'bounds',
														path: 'third_party/move/move-bytecode-verifier/invalid-mutations/src/bounds',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'src',
										path: 'third_party/move/move-bytecode-verifier/src',
										children: [
											{
												name: 'locals_safety',
												path: 'third_party/move/move-bytecode-verifier/src/locals_safety',
												children: []
											},
											{
												name: 'reference_safety',
												path: 'third_party/move/move-bytecode-verifier/src/reference_safety',
												children: []
											},
											{
												name: 'regression_tests',
												path: 'third_party/move/move-bytecode-verifier/src/regression_tests',
												children: []
											}
										]
									},
									{
										name: 'transactional-tests',
										path: 'third_party/move/move-bytecode-verifier/transactional-tests',
										crateNames: ['bytecode-verifier-transactional-tests', 'tests'],
										children: [
											{
												name: 'src',
												path: 'third_party/move/move-bytecode-verifier/transactional-tests/src',
												children: []
											},
											{
												name: 'tests',
												path: 'third_party/move/move-bytecode-verifier/transactional-tests/tests',
												children: [
													{
														name: 'ability_field_requirements',
														path: 'third_party/move/move-bytecode-verifier/transactional-tests/tests/ability_field_requirements',
														children: []
													},
													{
														name: 'check_bounds',
														path: 'third_party/move/move-bytecode-verifier/transactional-tests/tests/check_bounds',
														children: []
													},
													{
														name: 'check_duplication',
														path: 'third_party/move/move-bytecode-verifier/transactional-tests/tests/check_duplication',
														children: []
													},
													{
														name: 'control_flow',
														path: 'third_party/move/move-bytecode-verifier/transactional-tests/tests/control_flow',
														children: []
													},
													{
														name: 'dependencies',
														path: 'third_party/move/move-bytecode-verifier/transactional-tests/tests/dependencies',
														children: []
													},
													{
														name: 'friends',
														path: 'third_party/move/move-bytecode-verifier/transactional-tests/tests/friends',
														children: []
													},
													{
														name: 'instantiation_loops',
														path: 'third_party/move/move-bytecode-verifier/transactional-tests/tests/instantiation_loops',
														children: []
													},
													{
														name: 'locals_safety',
														path: 'third_party/move/move-bytecode-verifier/transactional-tests/tests/locals_safety',
														children: []
													},
													{
														name: 'reference_safety',
														path: 'third_party/move/move-bytecode-verifier/transactional-tests/tests/reference_safety',
														children: []
													},
													{
														name: 'script_signature',
														path: 'third_party/move/move-bytecode-verifier/transactional-tests/tests/script_signature',
														children: []
													},
													{
														name: 'signature',
														path: 'third_party/move/move-bytecode-verifier/transactional-tests/tests/signature',
														children: []
													},
													{
														name: 'stack_usage_verifier',
														path: 'third_party/move/move-bytecode-verifier/transactional-tests/tests/stack_usage_verifier',
														children: []
													},
													{
														name: 'struct_defs',
														path: 'third_party/move/move-bytecode-verifier/transactional-tests/tests/struct_defs',
														children: []
													},
													{
														name: 'type_safety',
														path: 'third_party/move/move-bytecode-verifier/transactional-tests/tests/type_safety',
														children: [
															{
																name: 'phantom_params',
																path: 'third_party/move/move-bytecode-verifier/transactional-tests/tests/type_safety/phantom_params',
																children: []
															}
														]
													},
													{
														name: 'variant_field_handles',
														path: 'third_party/move/move-bytecode-verifier/transactional-tests/tests/variant_field_handles',
														children: []
													}
												]
											}
										]
									}
								]
							},
							{
								name: 'move-command-line-common',
								path: 'third_party/move/move-command-line-common',
								crateNames: ['move-command-line-common'],
								children: [
									{
										name: 'src',
										path: 'third_party/move/move-command-line-common/src',
										children: []
									}
								]
							},
							{
								name: 'move-compiler-v2',
								path: 'third_party/move/move-compiler-v2',
								crateNames: ['move-compiler-v2', 'testsuite'],
								children: [
									{
										name: 'legacy-move-compiler',
										path: 'third_party/move/move-compiler-v2/legacy-move-compiler',
										crateNames: ['legacy-move-compiler'],
										children: [
											{
												name: 'src',
												path: 'third_party/move/move-compiler-v2/legacy-move-compiler/src',
												children: [
													{
														name: 'command_line',
														path: 'third_party/move/move-compiler-v2/legacy-move-compiler/src/command_line',
														children: []
													},
													{
														name: 'diagnostics',
														path: 'third_party/move/move-compiler-v2/legacy-move-compiler/src/diagnostics',
														children: []
													},
													{
														name: 'expansion',
														path: 'third_party/move/move-compiler-v2/legacy-move-compiler/src/expansion',
														children: []
													},
													{
														name: 'parser',
														path: 'third_party/move/move-compiler-v2/legacy-move-compiler/src/parser',
														children: []
													},
													{
														name: 'shared',
														path: 'third_party/move/move-compiler-v2/legacy-move-compiler/src/shared',
														children: []
													},
													{
														name: 'unit_test',
														path: 'third_party/move/move-compiler-v2/legacy-move-compiler/src/unit_test',
														children: []
													},
													{
														name: 'verification',
														path: 'third_party/move/move-compiler-v2/legacy-move-compiler/src/verification',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'src',
										path: 'third_party/move/move-compiler-v2/src',
										children: [
											{
												name: 'diagnostics',
												path: 'third_party/move/move-compiler-v2/src/diagnostics',
												children: []
											},
											{
												name: 'env_pipeline',
												path: 'third_party/move/move-compiler-v2/src/env_pipeline',
												children: []
											},
											{
												name: 'file_format_generator',
												path: 'third_party/move/move-compiler-v2/src/file_format_generator',
												children: [
													{
														name: 'peephole_optimizer',
														path: 'third_party/move/move-compiler-v2/src/file_format_generator/peephole_optimizer',
														children: []
													}
												]
											},
											{
												name: 'pipeline',
												path: 'third_party/move/move-compiler-v2/src/pipeline',
												children: [
													{
														name: 'reference_safety',
														path: 'third_party/move/move-compiler-v2/src/pipeline/reference_safety',
														children: []
													}
												]
											},
											{
												name: 'xir',
												path: 'third_party/move/move-compiler-v2/src/xir',
												children: []
											}
										]
									},
									{
										name: 'tests',
										path: 'third_party/move/move-compiler-v2/tests',
										children: [
											{
												name: 'ability-check',
												path: 'third_party/move/move-compiler-v2/tests/ability-check',
												children: [
													{
														name: 'fv_as_keys',
														path: 'third_party/move/move-compiler-v2/tests/ability-check/fv_as_keys',
														children: []
													},
													{
														name: 'typing',
														path: 'third_party/move/move-compiler-v2/tests/ability-check/typing',
														children: []
													},
													{
														name: 'v1-borrow-tests',
														path: 'third_party/move/move-compiler-v2/tests/ability-check/v1-borrow-tests',
														children: []
													},
													{
														name: 'v1-locals',
														path: 'third_party/move/move-compiler-v2/tests/ability-check/v1-locals',
														children: []
													},
													{
														name: 'v1-signer',
														path: 'third_party/move/move-compiler-v2/tests/ability-check/v1-signer',
														children: []
													},
													{
														name: 'v1-typing',
														path: 'third_party/move/move-compiler-v2/tests/ability-check/v1-typing',
														children: []
													}
												]
											},
											{
												name: 'ability-transform',
												path: 'third_party/move/move-compiler-v2/tests/ability-transform',
												children: []
											},
											{
												name: 'abort-analysis',
												path: 'third_party/move/move-compiler-v2/tests/abort-analysis',
												children: []
											},
											{
												name: 'acquires-checker',
												path: 'third_party/move/move-compiler-v2/tests/acquires-checker',
												children: [
													{
														name: 'typing',
														path: 'third_party/move/move-compiler-v2/tests/acquires-checker/typing',
														children: []
													},
													{
														name: 'v1-borrow-tests',
														path: 'third_party/move/move-compiler-v2/tests/acquires-checker/v1-borrow-tests',
														children: []
													},
													{
														name: 'v1-tests',
														path: 'third_party/move/move-compiler-v2/tests/acquires-checker/v1-tests',
														children: []
													}
												]
											},
											{
												name: 'bytecode-generator',
												path: 'third_party/move/move-compiler-v2/tests/bytecode-generator',
												children: [
													{
														name: 'v1-commands',
														path: 'third_party/move/move-compiler-v2/tests/bytecode-generator/v1-commands',
														children: []
													},
													{
														name: 'v1-typing',
														path: 'third_party/move/move-compiler-v2/tests/bytecode-generator/v1-typing',
														children: []
													}
												]
											},
											{
												name: 'bytecode-verify-failure',
												path: 'third_party/move/move-compiler-v2/tests/bytecode-verify-failure',
												children: []
											},
											{
												name: 'checking',
												path: 'third_party/move/move-compiler-v2/tests/checking',
												children: [
													{
														name: 'abilities',
														path: 'third_party/move/move-compiler-v2/tests/checking/abilities',
														children: [
															{
																name: 'v1',
																path: 'third_party/move/move-compiler-v2/tests/checking/abilities/v1',
																children: []
															}
														]
													},
													{
														name: 'access_specifiers',
														path: 'third_party/move/move-compiler-v2/tests/checking/access_specifiers',
														children: []
													},
													{
														name: 'attributes',
														path: 'third_party/move/move-compiler-v2/tests/checking/attributes',
														children: []
													},
													{
														name: 'control_flow',
														path: 'third_party/move/move-compiler-v2/tests/checking/control_flow',
														children: []
													},
													{
														name: 'dotdot',
														path: 'third_party/move/move-compiler-v2/tests/checking/dotdot',
														children: []
													},
													{
														name: 'error_context',
														path: 'third_party/move/move-compiler-v2/tests/checking/error_context',
														children: []
													},
													{
														name: 'friends',
														path: 'third_party/move/move-compiler-v2/tests/checking/friends',
														children: [
															{
																name: 'v1-tests',
																path: 'third_party/move/move-compiler-v2/tests/checking/friends/v1-tests',
																children: []
															}
														]
													},
													{
														name: 'indexing',
														path: 'third_party/move/move-compiler-v2/tests/checking/indexing',
														children: []
													},
													{
														name: 'inlining',
														path: 'third_party/move/move-compiler-v2/tests/checking/inlining',
														children: []
													},
													{
														name: 'naming',
														path: 'third_party/move/move-compiler-v2/tests/checking/naming',
														children: []
													},
													{
														name: 'natives',
														path: 'third_party/move/move-compiler-v2/tests/checking/natives',
														children: []
													},
													{
														name: 'positional_fields',
														path: 'third_party/move/move-compiler-v2/tests/checking/positional_fields',
														children: []
													},
													{
														name: 'receiver',
														path: 'third_party/move/move-compiler-v2/tests/checking/receiver',
														children: []
													},
													{
														name: 'specs',
														path: 'third_party/move/move-compiler-v2/tests/checking/specs',
														children: []
													},
													{
														name: 'typing',
														path: 'third_party/move/move-compiler-v2/tests/checking/typing',
														children: [
															{
																name: 'v1-commands',
																path: 'third_party/move/move-compiler-v2/tests/checking/typing/v1-commands',
																children: []
															},
															{
																name: 'v1-examples',
																path: 'third_party/move/move-compiler-v2/tests/checking/typing/v1-examples',
																children: []
															},
															{
																name: 'v1-naming',
																path: 'third_party/move/move-compiler-v2/tests/checking/typing/v1-naming',
																children: []
															},
															{
																name: 'v1-operators',
																path: 'third_party/move/move-compiler-v2/tests/checking/typing/v1-operators',
																children: []
															},
															{
																name: 'v1-signer',
																path: 'third_party/move/move-compiler-v2/tests/checking/typing/v1-signer',
																children: []
															}
														]
													},
													{
														name: 'unused',
														path: 'third_party/move/move-compiler-v2/tests/checking/unused',
														children: []
													},
													{
														name: 'utf8-comment',
														path: 'third_party/move/move-compiler-v2/tests/checking/utf8-comment',
														children: []
													},
													{
														name: 'variants',
														path: 'third_party/move/move-compiler-v2/tests/checking/variants',
														children: []
													},
													{
														name: 'visibility-checker',
														path: 'third_party/move/move-compiler-v2/tests/checking/visibility-checker',
														children: []
													}
												]
											},
											{
												name: 'checking-lang-v2.2',
												path: 'third_party/move/move-compiler-v2/tests/checking-lang-v2.2',
												children: [
													{
														name: 'acquires',
														path: 'third_party/move/move-compiler-v2/tests/checking-lang-v2.2/acquires',
														children: []
													},
													{
														name: 'lambda',
														path: 'third_party/move/move-compiler-v2/tests/checking-lang-v2.2/lambda',
														children: [
															{
																name: 'inline-parity',
																path: 'third_party/move/move-compiler-v2/tests/checking-lang-v2.2/lambda/inline-parity',
																children: []
															},
															{
																name: 'storable',
																path: 'third_party/move/move-compiler-v2/tests/checking-lang-v2.2/lambda/storable',
																children: []
															}
														]
													},
													{
														name: 'lambda-lifting',
														path: 'third_party/move/move-compiler-v2/tests/checking-lang-v2.2/lambda-lifting',
														children: []
													},
													{
														name: 'receiver',
														path: 'third_party/move/move-compiler-v2/tests/checking-lang-v2.2/receiver',
														children: []
													},
													{
														name: 'specs',
														path: 'third_party/move/move-compiler-v2/tests/checking-lang-v2.2/specs',
														children: []
													}
												]
											},
											{
												name: 'checking-lang-v2.4',
												path: 'third_party/move/move-compiler-v2/tests/checking-lang-v2.4',
												children: [
													{
														name: 'specs',
														path: 'third_party/move/move-compiler-v2/tests/checking-lang-v2.4/specs',
														children: []
													}
												]
											},
											{
												name: 'compiler-message-format-json',
												path: 'third_party/move/move-compiler-v2/tests/compiler-message-format-json',
												children: []
											},
											{
												name: 'control-flow-simplification',
												path: 'third_party/move/move-compiler-v2/tests/control-flow-simplification',
												children: []
											},
											{
												name: 'cyclic-instantiation-checker',
												path: 'third_party/move/move-compiler-v2/tests/cyclic-instantiation-checker',
												children: [
													{
														name: 'v1-tests',
														path: 'third_party/move/move-compiler-v2/tests/cyclic-instantiation-checker/v1-tests',
														children: []
													},
													{
														name: 'v1-typing',
														path: 'third_party/move/move-compiler-v2/tests/cyclic-instantiation-checker/v1-typing',
														children: []
													}
												]
											},
											{
												name: 'deprecated',
												path: 'third_party/move/move-compiler-v2/tests/deprecated',
												children: []
											},
											{
												name: 'eager-pushes',
												path: 'third_party/move/move-compiler-v2/tests/eager-pushes',
												children: []
											},
											{
												name: 'file-format-generator',
												path: 'third_party/move/move-compiler-v2/tests/file-format-generator',
												children: [
													{
														name: 'structs_visibility',
														path: 'third_party/move/move-compiler-v2/tests/file-format-generator/structs_visibility',
														children: []
													}
												]
											},
											{
												name: 'flush-writes',
												path: 'third_party/move/move-compiler-v2/tests/flush-writes',
												children: []
											},
											{
												name: 'folding',
												path: 'third_party/move/move-compiler-v2/tests/folding',
												children: []
											},
											{
												name: 'inline-opaque',
												path: 'third_party/move/move-compiler-v2/tests/inline-opaque',
												children: []
											},
											{
												name: 'inlining-optimization',
												path: 'third_party/move/move-compiler-v2/tests/inlining-optimization',
												children: []
											},
											{
												name: 'integers',
												path: 'third_party/move/move-compiler-v2/tests/integers',
												children: [
													{
														name: 'signed',
														path: 'third_party/move/move-compiler-v2/tests/integers/signed',
														children: []
													}
												]
											},
											{
												name: 'lambda-spec',
												path: 'third_party/move/move-compiler-v2/tests/lambda-spec',
												children: []
											},
											{
												name: 'live-var',
												path: 'third_party/move/move-compiler-v2/tests/live-var',
												children: []
											},
											{
												name: 'macros',
												path: 'third_party/move/move-compiler-v2/tests/macros',
												children: []
											},
											{
												name: 'match-checks',
												path: 'third_party/move/move-compiler-v2/tests/match-checks',
												children: []
											},
											{
												name: 'match-transforms',
												path: 'third_party/move/move-compiler-v2/tests/match-transforms',
												children: []
											},
											{
												name: 'more-v1',
												path: 'third_party/move/move-compiler-v2/tests/more-v1',
												children: [
													{
														name: 'control_flow',
														path: 'third_party/move/move-compiler-v2/tests/more-v1/control_flow',
														children: []
													},
													{
														name: 'dependencies',
														path: 'third_party/move/move-compiler-v2/tests/more-v1/dependencies',
														children: []
													},
													{
														name: 'expansion',
														path: 'third_party/move/move-compiler-v2/tests/more-v1/expansion',
														children: []
													},
													{
														name: 'liveness',
														path: 'third_party/move/move-compiler-v2/tests/more-v1/liveness',
														children: []
													},
													{
														name: 'locals',
														path: 'third_party/move/move-compiler-v2/tests/more-v1/locals',
														children: []
													},
													{
														name: 'parser',
														path: 'third_party/move/move-compiler-v2/tests/more-v1/parser',
														children: []
													},
													{
														name: 'simplifier',
														path: 'third_party/move/move-compiler-v2/tests/more-v1/simplifier',
														children: []
													},
													{
														name: 'to_bytecode',
														path: 'third_party/move/move-compiler-v2/tests/more-v1/to_bytecode',
														children: []
													},
													{
														name: 'translated_ir_tests',
														path: 'third_party/move/move-compiler-v2/tests/more-v1/translated_ir_tests',
														children: [
															{
																name: 'move',
																path: 'third_party/move/move-compiler-v2/tests/more-v1/translated_ir_tests/move',
																children: [
																	{
																		name: 'borrow_tests',
																		path: 'third_party/move/move-compiler-v2/tests/more-v1/translated_ir_tests/move/borrow_tests',
																		children: []
																	},
																	{
																		name: 'commands',
																		path: 'third_party/move/move-compiler-v2/tests/more-v1/translated_ir_tests/move/commands',
																		children: []
																	},
																	{
																		name: 'signer',
																		path: 'third_party/move/move-compiler-v2/tests/more-v1/translated_ir_tests/move/signer',
																		children: []
																	}
																]
															}
														]
													},
													{
														name: 'typing',
														path: 'third_party/move/move-compiler-v2/tests/more-v1/typing',
														children: []
													},
													{
														name: 'v2-not-supported',
														path: 'third_party/move/move-compiler-v2/tests/more-v1/v2-not-supported',
														children: []
													}
												]
											},
											{
												name: 'no-simplifier',
												path: 'third_party/move/move-compiler-v2/tests/no-simplifier',
												children: []
											},
											{
												name: 'op-equal',
												path: 'third_party/move/move-compiler-v2/tests/op-equal',
												children: []
											},
											{
												name: 'reference-safety',
												path: 'third_party/move/move-compiler-v2/tests/reference-safety',
												children: [
													{
														name: 'v1-borrow-tests',
														path: 'third_party/move/move-compiler-v2/tests/reference-safety/v1-borrow-tests',
														children: []
													},
													{
														name: 'v1-locals',
														path: 'third_party/move/move-compiler-v2/tests/reference-safety/v1-locals',
														children: []
													},
													{
														name: 'v1-tests',
														path: 'third_party/move/move-compiler-v2/tests/reference-safety/v1-tests',
														children: []
													},
													{
														name: 'v1-typing',
														path: 'third_party/move/move-compiler-v2/tests/reference-safety/v1-typing',
														children: []
													}
												]
											},
											{
												name: 'simplifier',
												path: 'third_party/move/move-compiler-v2/tests/simplifier',
												children: []
											},
											{
												name: 'simplifier-elimination',
												path: 'third_party/move/move-compiler-v2/tests/simplifier-elimination',
												children: []
											},
											{
												name: 'skip_attribute_checks',
												path: 'third_party/move/move-compiler-v2/tests/skip_attribute_checks',
												children: []
											},
											{
												name: 'uninit-use-checker',
												path: 'third_party/move/move-compiler-v2/tests/uninit-use-checker',
												children: [
													{
														name: 'v1-borrow-tests',
														path: 'third_party/move/move-compiler-v2/tests/uninit-use-checker/v1-borrow-tests',
														children: []
													},
													{
														name: 'v1-borrows',
														path: 'third_party/move/move-compiler-v2/tests/uninit-use-checker/v1-borrows',
														children: []
													},
													{
														name: 'v1-commands',
														path: 'third_party/move/move-compiler-v2/tests/uninit-use-checker/v1-commands',
														children: []
													},
													{
														name: 'v1-locals',
														path: 'third_party/move/move-compiler-v2/tests/uninit-use-checker/v1-locals',
														children: []
													}
												]
											},
											{
												name: 'unit_test',
												path: 'third_party/move/move-compiler-v2/tests/unit_test',
												children: [
													{
														name: 'notest',
														path: 'third_party/move/move-compiler-v2/tests/unit_test/notest',
														children: []
													},
													{
														name: 'test',
														path: 'third_party/move/move-compiler-v2/tests/unit_test/test',
														children: []
													}
												]
											},
											{
												name: 'unreachable-code-remover',
												path: 'third_party/move/move-compiler-v2/tests/unreachable-code-remover',
												children: []
											},
											{
												name: 'unused-assignment',
												path: 'third_party/move/move-compiler-v2/tests/unused-assignment',
												children: [
													{
														name: 'typing',
														path: 'third_party/move/move-compiler-v2/tests/unused-assignment/typing',
														children: []
													},
													{
														name: 'v1-commands',
														path: 'third_party/move/move-compiler-v2/tests/unused-assignment/v1-commands',
														children: []
													},
													{
														name: 'v1-liveness',
														path: 'third_party/move/move-compiler-v2/tests/unused-assignment/v1-liveness',
														children: []
													},
													{
														name: 'v1-locals',
														path: 'third_party/move/move-compiler-v2/tests/unused-assignment/v1-locals',
														children: []
													}
												]
											},
											{
												name: 'variable-coalescing',
												path: 'third_party/move/move-compiler-v2/tests/variable-coalescing',
												children: []
											},
											{
												name: 'verex-rust',
												path: 'third_party/move/move-compiler-v2/tests/verex-rust',
												children: []
											},
											{
												name: 'verex-sources',
												path: 'third_party/move/move-compiler-v2/tests/verex-sources',
												children: []
											},
											{
												name: 'verification',
												path: 'third_party/move/move-compiler-v2/tests/verification',
												children: [
													{
														name: 'noverify',
														path: 'third_party/move/move-compiler-v2/tests/verification/noverify',
														children: []
													},
													{
														name: 'verify',
														path: 'third_party/move/move-compiler-v2/tests/verification/verify',
														children: []
													}
												]
											},
											{
												name: 'visibility-checker',
												path: 'third_party/move/move-compiler-v2/tests/visibility-checker',
												children: [
													{
														name: 'v1-naming',
														path: 'third_party/move/move-compiler-v2/tests/visibility-checker/v1-naming',
														children: []
													},
													{
														name: 'v1-typing',
														path: 'third_party/move/move-compiler-v2/tests/visibility-checker/v1-typing',
														children: []
													}
												]
											},
											{
												name: 'xir',
												path: 'third_party/move/move-compiler-v2/tests/xir',
												children: []
											}
										]
									},
									{
										name: 'transactional-tests',
										path: 'third_party/move/move-compiler-v2/transactional-tests',
										crateNames: ['move-compiler-v2-transactional-tests', 'tests'],
										children: [
											{
												name: 'src',
												path: 'third_party/move/move-compiler-v2/transactional-tests/src',
												children: []
											},
											{
												name: 'tests',
												path: 'third_party/move/move-compiler-v2/transactional-tests/tests',
												children: [
													{
														name: 'constants',
														path: 'third_party/move/move-compiler-v2/transactional-tests/tests/constants',
														children: [
															{
																name: 'round-trip',
																path: 'third_party/move/move-compiler-v2/transactional-tests/tests/constants/round-trip',
																children: []
															}
														]
													},
													{
														name: 'control_flow',
														path: 'third_party/move/move-compiler-v2/transactional-tests/tests/control_flow',
														children: [
															{
																name: 'round-trip',
																path: 'third_party/move/move-compiler-v2/transactional-tests/tests/control_flow/round-trip',
																children: []
															}
														]
													},
													{
														name: 'dependencies',
														path: 'third_party/move/move-compiler-v2/transactional-tests/tests/dependencies',
														children: [
															{
																name: 'round-trip',
																path: 'third_party/move/move-compiler-v2/transactional-tests/tests/dependencies/round-trip',
																children: []
															}
														]
													},
													{
														name: 'evaluation_order',
														path: 'third_party/move/move-compiler-v2/transactional-tests/tests/evaluation_order',
														children: [
															{
																name: 'round-trip',
																path: 'third_party/move/move-compiler-v2/transactional-tests/tests/evaluation_order/round-trip',
																children: []
															}
														]
													},
													{
														name: 'for_loop_lang_2_4',
														path: 'third_party/move/move-compiler-v2/transactional-tests/tests/for_loop_lang_2_4',
														children: []
													},
													{
														name: 'inlining',
														path: 'third_party/move/move-compiler-v2/transactional-tests/tests/inlining',
														children: [
															{
																name: 'round-trip',
																path: 'third_party/move/move-compiler-v2/transactional-tests/tests/inlining/round-trip',
																children: []
															}
														]
													},
													{
														name: 'misc',
														path: 'third_party/move/move-compiler-v2/transactional-tests/tests/misc',
														children: [
															{
																name: 'round-trip',
																path: 'third_party/move/move-compiler-v2/transactional-tests/tests/misc/round-trip',
																children: []
															}
														]
													},
													{
														name: 'more-v1',
														path: 'third_party/move/move-compiler-v2/transactional-tests/tests/more-v1',
														children: [
															{
																name: 'evaluation_order',
																path: 'third_party/move/move-compiler-v2/transactional-tests/tests/more-v1/evaluation_order',
																children: [
																	{
																		name: 'round-trip',
																		path: 'third_party/move/move-compiler-v2/transactional-tests/tests/more-v1/evaluation_order/round-trip',
																		children: []
																	}
																]
															},
															{
																name: 'generics',
																path: 'third_party/move/move-compiler-v2/transactional-tests/tests/more-v1/generics',
																children: []
															},
															{
																name: 'parser',
																path: 'third_party/move/move-compiler-v2/transactional-tests/tests/more-v1/parser',
																children: [
																	{
																		name: 'round-trip',
																		path: 'third_party/move/move-compiler-v2/transactional-tests/tests/more-v1/parser/round-trip',
																		children: []
																	}
																]
															}
														]
													},
													{
														name: 'no-access-check',
														path: 'third_party/move/move-compiler-v2/transactional-tests/tests/no-access-check',
														children: []
													},
													{
														name: 'no-recursive-check',
														path: 'third_party/move/move-compiler-v2/transactional-tests/tests/no-recursive-check',
														children: []
													},
													{
														name: 'no-recursive-type-check',
														path: 'third_party/move/move-compiler-v2/transactional-tests/tests/no-recursive-type-check',
														children: []
													},
													{
														name: 'no-safety',
														path: 'third_party/move/move-compiler-v2/transactional-tests/tests/no-safety',
														children: []
													},
													{
														name: 'no-v1-comparison',
														path: 'third_party/move/move-compiler-v2/transactional-tests/tests/no-v1-comparison',
														children: [
															{
																name: 'closures',
																path: 'third_party/move/move-compiler-v2/transactional-tests/tests/no-v1-comparison/closures',
																children: [
																	{
																		name: 'round-trip',
																		path: 'third_party/move/move-compiler-v2/transactional-tests/tests/no-v1-comparison/closures/round-trip',
																		children: []
																	}
																]
															},
															{
																name: 'dotdot',
																path: 'third_party/move/move-compiler-v2/transactional-tests/tests/no-v1-comparison/dotdot',
																children: [
																	{
																		name: 'round-trip',
																		path: 'third_party/move/move-compiler-v2/transactional-tests/tests/no-v1-comparison/dotdot/round-trip',
																		children: []
																	}
																]
															},
															{
																name: 'enum',
																path: 'third_party/move/move-compiler-v2/transactional-tests/tests/no-v1-comparison/enum',
																children: [
																	{
																		name: 'round-trip',
																		path: 'third_party/move/move-compiler-v2/transactional-tests/tests/no-v1-comparison/enum/round-trip',
																		children: []
																	}
																]
															},
															{
																name: 'inlining_optimization',
																path: 'third_party/move/move-compiler-v2/transactional-tests/tests/no-v1-comparison/inlining_optimization',
																children: [
																	{
																		name: 'round-trip',
																		path: 'third_party/move/move-compiler-v2/transactional-tests/tests/no-v1-comparison/inlining_optimization/round-trip',
																		children: []
																	}
																]
															},
															{
																name: 'match_extensions',
																path: 'third_party/move/move-compiler-v2/transactional-tests/tests/no-v1-comparison/match_extensions',
																children: [
																	{
																		name: 'round-trip',
																		path: 'third_party/move/move-compiler-v2/transactional-tests/tests/no-v1-comparison/match_extensions/round-trip',
																		children: []
																	}
																]
															},
															{
																name: 'op_equal',
																path: 'third_party/move/move-compiler-v2/transactional-tests/tests/no-v1-comparison/op_equal',
																children: [
																	{
																		name: 'round-trip',
																		path: 'third_party/move/move-compiler-v2/transactional-tests/tests/no-v1-comparison/op_equal/round-trip',
																		children: []
																	}
																]
															},
															{
																name: 'positional_fields',
																path: 'third_party/move/move-compiler-v2/transactional-tests/tests/no-v1-comparison/positional_fields',
																children: [
																	{
																		name: 'round-trip',
																		path: 'third_party/move/move-compiler-v2/transactional-tests/tests/no-v1-comparison/positional_fields/round-trip',
																		children: []
																	}
																]
															},
															{
																name: 'public_const',
																path: 'third_party/move/move-compiler-v2/transactional-tests/tests/no-v1-comparison/public_const',
																children: []
															},
															{
																name: 'round-trip',
																path: 'third_party/move/move-compiler-v2/transactional-tests/tests/no-v1-comparison/round-trip',
																children: []
															},
															{
																name: 'structs_visibility',
																path: 'third_party/move/move-compiler-v2/transactional-tests/tests/no-v1-comparison/structs_visibility',
																children: []
															}
														]
													},
													{
														name: 'operator_eval',
														path: 'third_party/move/move-compiler-v2/transactional-tests/tests/operator_eval',
														children: [
															{
																name: 'control_flow',
																path: 'third_party/move/move-compiler-v2/transactional-tests/tests/operator_eval/control_flow',
																children: [
																	{
																		name: 'round-trip',
																		path: 'third_party/move/move-compiler-v2/transactional-tests/tests/operator_eval/control_flow/round-trip',
																		children: []
																	}
																]
															},
															{
																name: 'round-trip',
																path: 'third_party/move/move-compiler-v2/transactional-tests/tests/operator_eval/round-trip',
																children: []
															}
														]
													},
													{
														name: 'operators',
														path: 'third_party/move/move-compiler-v2/transactional-tests/tests/operators',
														children: [
															{
																name: 'round-trip',
																path: 'third_party/move/move-compiler-v2/transactional-tests/tests/operators/round-trip',
																children: []
															}
														]
													},
													{
														name: 'optimization',
														path: 'third_party/move/move-compiler-v2/transactional-tests/tests/optimization',
														children: [
															{
																name: 'round-trip',
																path: 'third_party/move/move-compiler-v2/transactional-tests/tests/optimization/round-trip',
																children: []
															}
														]
													},
													{
														name: 'signed-int',
														path: 'third_party/move/move-compiler-v2/transactional-tests/tests/signed-int',
														children: [
															{
																name: 'round-trip',
																path: 'third_party/move/move-compiler-v2/transactional-tests/tests/signed-int/round-trip',
																children: []
															}
														]
													},
													{
														name: 'simplifier',
														path: 'third_party/move/move-compiler-v2/transactional-tests/tests/simplifier',
														children: [
															{
																name: 'round-trip',
																path: 'third_party/move/move-compiler-v2/transactional-tests/tests/simplifier/round-trip',
																children: []
															}
														]
													},
													{
														name: 'testing-constant',
														path: 'third_party/move/move-compiler-v2/transactional-tests/tests/testing-constant',
														children: []
													},
													{
														name: 'verex',
														path: 'third_party/move/move-compiler-v2/transactional-tests/tests/verex',
														children: [
															{
																name: 'borrow_checker',
																path: 'third_party/move/move-compiler-v2/transactional-tests/tests/verex/borrow_checker',
																children: []
															}
														]
													},
													{
														name: 'verex-rust',
														path: 'third_party/move/move-compiler-v2/transactional-tests/tests/verex-rust',
														children: []
													}
												]
											}
										]
									}
								]
							},
							{
								name: 'move-core',
								path: 'third_party/move/move-core',
								children: [
									{
										name: 'types',
										path: 'third_party/move/move-core/types',
										crateNames: ['move-core-types'],
										children: [
											{
												name: 'src',
												path: 'third_party/move/move-core/types/src',
												children: [
													{
														name: 'unit_tests',
														path: 'third_party/move/move-core/types/src/unit_tests',
														children: []
													}
												]
											}
										]
									}
								]
							},
							{
								name: 'move-examples',
								path: 'third_party/move/move-examples',
								crateNames: ['move-examples'],
								children: [
									{
										name: 'diem-framework',
										path: 'third_party/move/move-examples/diem-framework',
										children: [
											{
												name: 'crates',
												path: 'third_party/move/move-examples/diem-framework/crates',
												children: [
													{
														name: 'crypto',
														path: 'third_party/move/move-examples/diem-framework/crates/crypto',
														crateNames: ['diem-crypto', 'noise', 'ed25519'],
														children: [
															{
																name: 'benches',
																path: 'third_party/move/move-examples/diem-framework/crates/crypto/benches',
																children: []
															},
															{
																name: 'src',
																path: 'third_party/move/move-examples/diem-framework/crates/crypto/src',
																children: [
																	{
																		name: 'unit_tests',
																		path: 'third_party/move/move-examples/diem-framework/crates/crypto/src/unit_tests',
																		children: [
																			{
																				name: 'compilation',
																				path: 'third_party/move/move-examples/diem-framework/crates/crypto/src/unit_tests/compilation',
																				children: []
																			}
																		]
																	}
																]
															},
															{
																name: 'test_vectors',
																path: 'third_party/move/move-examples/diem-framework/crates/crypto/test_vectors',
																children: []
															}
														]
													},
													{
														name: 'crypto-derive',
														path: 'third_party/move/move-examples/diem-framework/crates/crypto-derive',
														crateNames: ['diem-crypto-derive'],
														children: [
															{
																name: 'src',
																path: 'third_party/move/move-examples/diem-framework/crates/crypto-derive/src',
																children: []
															}
														]
													},
													{
														name: 'natives',
														path: 'third_party/move/move-examples/diem-framework/crates/natives',
														crateNames: ['diem-framework-natives'],
														children: [
															{
																name: 'src',
																path: 'third_party/move/move-examples/diem-framework/crates/natives/src',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'move-packages',
												path: 'third_party/move/move-examples/diem-framework/move-packages',
												children: [
													{
														name: 'core',
														path: 'third_party/move/move-examples/diem-framework/move-packages/core',
														children: [
															{
																name: 'sources',
																path: 'third_party/move/move-examples/diem-framework/move-packages/core/sources',
																children: [
																	{
																		name: 'configs',
																		path: 'third_party/move/move-examples/diem-framework/move-packages/core/sources/configs',
																		children: []
																	}
																]
															}
														]
													},
													{
														name: 'DPN',
														path: 'third_party/move/move-examples/diem-framework/move-packages/DPN',
														children: [
															{
																name: 'sources',
																path: 'third_party/move/move-examples/diem-framework/move-packages/DPN/sources',
																children: []
															},
															{
																name: 'tests',
																path: 'third_party/move/move-examples/diem-framework/move-packages/DPN/tests',
																children: []
															}
														]
													},
													{
														name: 'experimental',
														path: 'third_party/move/move-examples/diem-framework/move-packages/experimental',
														children: [
															{
																name: 'sources',
																path: 'third_party/move/move-examples/diem-framework/move-packages/experimental/sources',
																children: [
																	{
																		name: 'configs',
																		path: 'third_party/move/move-examples/diem-framework/move-packages/experimental/sources/configs',
																		children: []
																	}
																]
															},
															{
																name: 'tests',
																path: 'third_party/move/move-examples/diem-framework/move-packages/experimental/tests',
																children: []
															}
														]
													}
												]
											}
										]
									},
									{
										name: 'experimental',
										path: 'third_party/move/move-examples/experimental',
										children: [
											{
												name: 'basic-coin',
												path: 'third_party/move/move-examples/experimental/basic-coin',
												children: [
													{
														name: 'sources',
														path: 'third_party/move/move-examples/experimental/basic-coin/sources',
														children: []
													}
												]
											},
											{
												name: 'coin-swap',
												path: 'third_party/move/move-examples/experimental/coin-swap',
												children: [
													{
														name: 'sources',
														path: 'third_party/move/move-examples/experimental/coin-swap/sources',
														children: []
													}
												]
											},
											{
												name: 'defi',
												path: 'third_party/move/move-examples/experimental/defi',
												children: [
													{
														name: 'sources',
														path: 'third_party/move/move-examples/experimental/defi/sources',
														children: []
													}
												]
											},
											{
												name: 'math-puzzle',
												path: 'third_party/move/move-examples/experimental/math-puzzle',
												children: [
													{
														name: 'sources',
														path: 'third_party/move/move-examples/experimental/math-puzzle/sources',
														children: []
													}
												]
											},
											{
												name: 'verify-sort',
												path: 'third_party/move/move-examples/experimental/verify-sort',
												children: [
													{
														name: 'sources',
														path: 'third_party/move/move-examples/experimental/verify-sort/sources',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'src',
										path: 'third_party/move/move-examples/src',
										children: []
									},
									{
										name: 'tests',
										path: 'third_party/move/move-examples/tests',
										children: []
									}
								]
							},
							{
								name: 'move-ir',
								path: 'third_party/move/move-ir',
								children: [
									{
										name: 'types',
										path: 'third_party/move/move-ir/types',
										crateNames: ['move-ir-types'],
										children: [
											{
												name: 'src',
												path: 'third_party/move/move-ir/types/src',
												children: []
											}
										]
									}
								]
							},
							{
								name: 'move-ir-compiler',
								path: 'third_party/move/move-ir-compiler',
								children: [
									{
										name: 'move-bytecode-source-map',
										path: 'third_party/move/move-ir-compiler/move-bytecode-source-map',
										crateNames: ['move-bytecode-source-map'],
										children: [
											{
												name: 'src',
												path: 'third_party/move/move-ir-compiler/move-bytecode-source-map/src',
												children: []
											},
											{
												name: 'tests',
												path: 'third_party/move/move-ir-compiler/move-bytecode-source-map/tests',
												children: []
											}
										]
									}
								]
							},
							{
								name: 'move-model',
								path: 'third_party/move/move-model',
								crateNames: ['move-model', 'testsuite'],
								children: [
									{
										name: 'bytecode',
										path: 'third_party/move/move-model/bytecode',
										crateNames: ['move-stackless-bytecode', 'testsuite'],
										children: [
											{
												name: 'abstract_domain_derive',
												path: 'third_party/move/move-model/bytecode/abstract_domain_derive',
												crateNames: ['abstract-domain-derive'],
												children: [
													{
														name: 'src',
														path: 'third_party/move/move-model/bytecode/abstract_domain_derive/src',
														children: []
													},
													{
														name: 'tests',
														path: 'third_party/move/move-model/bytecode/abstract_domain_derive/tests',
														children: []
													}
												]
											},
											{
												name: 'ast-generator-tests',
												path: 'third_party/move/move-model/bytecode/ast-generator-tests',
												crateNames: ['move-ast-generator-tests', 'testsuite'],
												children: [
													{
														name: 'src',
														path: 'third_party/move/move-model/bytecode/ast-generator-tests/src',
														children: []
													},
													{
														name: 'tests',
														path: 'third_party/move/move-model/bytecode/ast-generator-tests/tests',
														children: []
													}
												]
											},
											{
												name: 'src',
												path: 'third_party/move/move-model/bytecode/src',
												children: []
											},
											{
												name: 'tests',
												path: 'third_party/move/move-model/bytecode/tests',
												children: [
													{
														name: 'borrow',
														path: 'third_party/move/move-model/bytecode/tests/borrow',
														children: []
													},
													{
														name: 'borrow_strong',
														path: 'third_party/move/move-model/bytecode/tests/borrow_strong',
														children: []
													},
													{
														name: 'from_move',
														path: 'third_party/move/move-model/bytecode/tests/from_move',
														children: []
													},
													{
														name: 'livevar',
														path: 'third_party/move/move-model/bytecode/tests/livevar',
														children: []
													},
													{
														name: 'reaching_def',
														path: 'third_party/move/move-model/bytecode/tests/reaching_def',
														children: []
													},
													{
														name: 'usage_analysis',
														path: 'third_party/move/move-model/bytecode/tests/usage_analysis',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'bytecode-test-utils',
										path: 'third_party/move/move-model/bytecode-test-utils',
										crateNames: ['move-stackless-bytecode-test-utils'],
										children: [
											{
												name: 'src',
												path: 'third_party/move/move-model/bytecode-test-utils/src',
												children: []
											}
										]
									},
									{
										name: 'exchange',
										path: 'third_party/move/move-model/exchange',
										crateNames: ['move-model-exchange', 'testsuite', 'ast_testsuite'],
										children: [
											{
												name: 'src',
												path: 'third_party/move/move-model/exchange/src',
												children: []
											},
											{
												name: 'tests',
												path: 'third_party/move/move-model/exchange/tests',
												children: [
													{
														name: 'ast_sources',
														path: 'third_party/move/move-model/exchange/tests/ast_sources',
														children: []
													},
													{
														name: 'sources',
														path: 'third_party/move/move-model/exchange/tests/sources',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'src',
										path: 'third_party/move/move-model/src',
										children: [
											{
												name: 'builder',
												path: 'third_party/move/move-model/src/builder',
												children: []
											}
										]
									},
									{
										name: 'tests',
										path: 'third_party/move/move-model/tests',
										children: [
											{
												name: 'sources',
												path: 'third_party/move/move-model/tests/sources',
												children: [
													{
														name: 'compile_via_model',
														path: 'third_party/move/move-model/tests/sources/compile_via_model',
														children: []
													}
												]
											}
										]
									}
								]
							},
							{
								name: 'move-prover',
								path: 'third_party/move/move-prover',
								crateNames: ['move-prover', 'testsuite', 'inference_testsuite'],
								children: [
									{
										name: 'boogie-backend',
										path: 'third_party/move/move-prover/boogie-backend',
										crateNames: ['move-prover-boogie-backend'],
										children: [
											{
												name: 'src',
												path: 'third_party/move/move-prover/boogie-backend/src',
												children: [
													{
														name: 'prelude',
														path: 'third_party/move/move-prover/boogie-backend/src/prelude',
														children: []
													}
												]
											},
											{
												name: 'tests',
												path: 'third_party/move/move-prover/boogie-backend/tests',
												children: [
													{
														name: 'timeout_analysis',
														path: 'third_party/move/move-prover/boogie-backend/tests/timeout_analysis',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'bytecode-pipeline',
										path: 'third_party/move/move-prover/bytecode-pipeline',
										crateNames: ['move-prover-bytecode-pipeline', 'testsuite'],
										children: [
											{
												name: 'src',
												path: 'third_party/move/move-prover/bytecode-pipeline/src',
												children: []
											},
											{
												name: 'tests',
												path: 'third_party/move/move-prover/bytecode-pipeline/tests',
												children: [
													{
														name: 'data_invariant_instrumentation',
														path: 'third_party/move/move-prover/bytecode-pipeline/tests/data_invariant_instrumentation',
														children: []
													},
													{
														name: 'eliminate_imm_refs',
														path: 'third_party/move/move-prover/bytecode-pipeline/tests/eliminate_imm_refs',
														children: []
													},
													{
														name: 'global_invariant_analysis',
														path: 'third_party/move/move-prover/bytecode-pipeline/tests/global_invariant_analysis',
														children: []
													},
													{
														name: 'global_invariant_instrumentation',
														path: 'third_party/move/move-prover/bytecode-pipeline/tests/global_invariant_instrumentation',
														children: []
													},
													{
														name: 'memory_instr',
														path: 'third_party/move/move-prover/bytecode-pipeline/tests/memory_instr',
														children: []
													},
													{
														name: 'mono_analysis',
														path: 'third_party/move/move-prover/bytecode-pipeline/tests/mono_analysis',
														children: []
													},
													{
														name: 'mut_ref_instrumentation',
														path: 'third_party/move/move-prover/bytecode-pipeline/tests/mut_ref_instrumentation',
														children: []
													},
													{
														name: 'spec_instrumentation',
														path: 'third_party/move/move-prover/bytecode-pipeline/tests/spec_instrumentation',
														children: [
															{
																name: 'proofs',
																path: 'third_party/move/move-prover/bytecode-pipeline/tests/spec_instrumentation/proofs',
																children: []
															}
														]
													},
													{
														name: 'verification_analysis',
														path: 'third_party/move/move-prover/bytecode-pipeline/tests/verification_analysis',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'doc',
										path: 'third_party/move/move-prover/doc',
										children: [
											{
												name: 'dev',
												path: 'third_party/move/move-prover/doc/dev',
												children: [
													{
														name: 'prophecies',
														path: 'third_party/move/move-prover/doc/dev/prophecies',
														children: []
													}
												]
											},
											{
												name: 'higher-order-paper-26',
												path: 'third_party/move/move-prover/doc/higher-order-paper-26',
												children: [
													{
														name: 'copyright',
														path: 'third_party/move/move-prover/doc/higher-order-paper-26/copyright',
														children: []
													},
													{
														name: 'examples',
														path: 'third_party/move/move-prover/doc/higher-order-paper-26/examples',
														children: [
															{
																name: 'sources',
																path: 'third_party/move/move-prover/doc/higher-order-paper-26/examples/sources',
																children: []
															}
														]
													},
													{
														name: 'talk',
														path: 'third_party/move/move-prover/doc/higher-order-paper-26/talk',
														children: []
													}
												]
											},
											{
												name: 'inference-paper-26',
												path: 'third_party/move/move-prover/doc/inference-paper-26',
												children: [
													{
														name: 'v1',
														path: 'third_party/move/move-prover/doc/inference-paper-26/v1',
														children: [
															{
																name: 'examples',
																path: 'third_party/move/move-prover/doc/inference-paper-26/v1/examples',
																children: [
																	{
																		name: 'sources',
																		path: 'third_party/move/move-prover/doc/inference-paper-26/v1/examples/sources',
																		children: []
																	}
																]
															}
														]
													},
													{
														name: 'v2',
														path: 'third_party/move/move-prover/doc/inference-paper-26/v2',
														children: [
															{
																name: 'examples',
																path: 'third_party/move/move-prover/doc/inference-paper-26/v2/examples',
																children: [
																	{
																		name: 'sources',
																		path: 'third_party/move/move-prover/doc/inference-paper-26/v2/examples/sources',
																		children: []
																	}
																]
															},
															{
																name: 'tables',
																path: 'third_party/move/move-prover/doc/inference-paper-26/v2/tables',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'paper21',
												path: 'third_party/move/move-prover/doc/paper21',
												children: [
													{
														name: 'examples',
														path: 'third_party/move/move-prover/doc/paper21/examples',
														children: []
													}
												]
											},
											{
												name: 'report',
												path: 'third_party/move/move-prover/doc/report',
												children: []
											},
											{
												name: 'user',
												path: 'third_party/move/move-prover/doc/user',
												children: []
											}
										]
									},
									{
										name: 'e2e-tests',
										path: 'third_party/move/move-prover/e2e-tests',
										crateNames: ['move-prover-e2e-tests'],
										children: [
											{
												name: 'src',
												path: 'third_party/move/move-prover/e2e-tests/src',
												children: []
											},
											{
												name: 'tests',
												path: 'third_party/move/move-prover/e2e-tests/tests',
												children: []
											}
										]
									},
									{
										name: 'lab',
										path: 'third_party/move/move-prover/lab',
										crateNames: ['move-prover-lab'],
										children: [
											{
												name: 'data',
												path: 'third_party/move/move-prover/lab/data',
												children: [
													{
														name: 'aptos-framework',
														path: 'third_party/move/move-prover/lab/data/aptos-framework',
														children: []
													},
													{
														name: 'cvc',
														path: 'third_party/move/move-prover/lab/data/cvc',
														children: [
															{
																name: 'experiments',
																path: 'third_party/move/move-prover/lab/data/cvc/experiments',
																children: []
															}
														]
													},
													{
														name: 'diem-framework',
														path: 'third_party/move/move-prover/lab/data/diem-framework',
														children: []
													},
													{
														name: 'mono',
														path: 'third_party/move/move-prover/lab/data/mono',
														children: []
													},
													{
														name: 'new-boogie-aptos-framework',
														path: 'third_party/move/move-prover/lab/data/new-boogie-aptos-framework',
														children: []
													},
													{
														name: 'new-boogie-aptos-stdlib',
														path: 'third_party/move/move-prover/lab/data/new-boogie-aptos-stdlib',
														children: []
													},
													{
														name: 'new-boogie-diem-framework',
														path: 'third_party/move/move-prover/lab/data/new-boogie-diem-framework',
														children: []
													},
													{
														name: 'quantifiers',
														path: 'third_party/move/move-prover/lab/data/quantifiers',
														children: []
													},
													{
														name: 'struct-as-adt',
														path: 'third_party/move/move-prover/lab/data/struct-as-adt',
														children: []
													},
													{
														name: 'test',
														path: 'third_party/move/move-prover/lab/data/test',
														children: []
													},
													{
														name: 'vector-theories',
														path: 'third_party/move/move-prover/lab/data/vector-theories',
														children: []
													}
												]
											},
											{
												name: 'src',
												path: 'third_party/move/move-prover/lab/src',
												children: []
											}
										]
									},
									{
										name: 'src',
										path: 'third_party/move/move-prover/src',
										children: []
									},
									{
										name: 'test-utils',
										path: 'third_party/move/move-prover/test-utils',
										crateNames: ['move-prover-test-utils'],
										children: [
											{
												name: 'src',
												path: 'third_party/move/move-prover/test-utils/src',
												children: []
											}
										]
									},
									{
										name: 'tests',
										path: 'third_party/move/move-prover/tests',
										children: [
											{
												name: 'inference',
												path: 'third_party/move/move-prover/tests/inference',
												children: []
											},
											{
												name: 'sources',
												path: 'third_party/move/move-prover/tests/sources',
												children: [
													{
														name: 'functional',
														path: 'third_party/move/move-prover/tests/sources/functional',
														children: [
															{
																name: 'closures',
																path: 'third_party/move/move-prover/tests/sources/functional/closures',
																children: [
																	{
																		name: 'inline',
																		path: 'third_party/move/move-prover/tests/sources/functional/closures/inline',
																		children: []
																	}
																]
															},
															{
																name: 'proof',
																path: 'third_party/move/move-prover/tests/sources/functional/proof',
																children: []
															},
															{
																name: 'signed_int',
																path: 'third_party/move/move-prover/tests/sources/functional/signed_int',
																children: []
															},
															{
																name: 'state_labels',
																path: 'third_party/move/move-prover/tests/sources/functional/state_labels',
																children: []
															}
														]
													},
													{
														name: 'regression',
														path: 'third_party/move/move-prover/tests/sources/regression',
														children: [
															{
																name: 'z3',
																path: 'third_party/move/move-prover/tests/sources/regression/z3',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'xsources',
												path: 'third_party/move/move-prover/tests/xsources',
												children: [
													{
														name: 'design',
														path: 'third_party/move/move-prover/tests/xsources/design',
														children: []
													},
													{
														name: 'timeout',
														path: 'third_party/move/move-prover/tests/xsources/timeout',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'tools',
										path: 'third_party/move/move-prover/tools',
										children: []
									}
								]
							},
							{
								name: 'move-stdlib',
								path: 'third_party/move/move-stdlib',
								crateNames: ['move-stdlib'],
								children: [
									{
										name: 'doc_templates',
										path: 'third_party/move/move-stdlib/doc_templates',
										children: []
									},
									{
										name: 'docs',
										path: 'third_party/move/move-stdlib/docs',
										children: []
									},
									{
										name: 'nursery',
										path: 'third_party/move/move-stdlib/nursery',
										children: [
											{
												name: 'docs',
												path: 'third_party/move/move-stdlib/nursery/docs',
												children: []
											},
											{
												name: 'sources',
												path: 'third_party/move/move-stdlib/nursery/sources',
												children: []
											},
											{
												name: 'tests',
												path: 'third_party/move/move-stdlib/nursery/tests',
												children: []
											}
										]
									},
									{
										name: 'sources',
										path: 'third_party/move/move-stdlib/sources',
										children: []
									},
									{
										name: 'src',
										path: 'third_party/move/move-stdlib/src',
										children: [
											{
												name: 'natives',
												path: 'third_party/move/move-stdlib/src/natives',
												children: []
											}
										]
									},
									{
										name: 'tests',
										path: 'third_party/move/move-stdlib/tests',
										children: []
									}
								]
							},
							{
								name: 'move-symbol-pool',
								path: 'third_party/move/move-symbol-pool',
								crateNames: ['move-symbol-pool'],
								children: [
									{
										name: 'src',
										path: 'third_party/move/move-symbol-pool/src',
										children: []
									},
									{
										name: 'tests',
										path: 'third_party/move/move-symbol-pool/tests',
										children: []
									}
								]
							},
							{
								name: 'move-value-view',
								path: 'third_party/move/move-value-view',
								crateNames: ['move-value-view'],
								children: [
									{
										name: 'src',
										path: 'third_party/move/move-value-view/src',
										children: []
									}
								]
							},
							{
								name: 'move-value-view-derive',
								path: 'third_party/move/move-value-view-derive',
								crateNames: ['move-value-view-derive'],
								children: [
									{
										name: 'src',
										path: 'third_party/move/move-value-view-derive/src',
										children: []
									}
								]
							},
							{
								name: 'move-vm',
								path: 'third_party/move/move-vm',
								children: [
									{
										name: 'integration-tests',
										path: 'third_party/move/move-vm/integration-tests',
										crateNames: ['move-vm-integration-tests'],
										children: [
											{
												name: 'src',
												path: 'third_party/move/move-vm/integration-tests/src',
												children: [
													{
														name: 'tests',
														path: 'third_party/move/move-vm/integration-tests/src/tests',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'metrics',
										path: 'third_party/move/move-vm/metrics',
										crateNames: ['move-vm-metrics'],
										children: [
											{
												name: 'src',
												path: 'third_party/move/move-vm/metrics/src',
												children: []
											}
										]
									},
									{
										name: 'profiler',
										path: 'third_party/move/move-vm/profiler',
										crateNames: ['move-vm-profiler'],
										children: [
											{
												name: 'src',
												path: 'third_party/move/move-vm/profiler/src',
												children: []
											}
										]
									},
									{
										name: 'runtime',
										path: 'third_party/move/move-vm/runtime',
										crateNames: ['move-vm-runtime'],
										children: [
											{
												name: 'src',
												path: 'third_party/move/move-vm/runtime/src',
												children: [
													{
														name: 'execution_tracing',
														path: 'third_party/move/move-vm/runtime/src/execution_tracing',
														children: []
													},
													{
														name: 'loader',
														path: 'third_party/move/move-vm/runtime/src/loader',
														children: []
													},
													{
														name: 'storage',
														path: 'third_party/move/move-vm/runtime/src/storage',
														children: [
															{
																name: 'implementations',
																path: 'third_party/move/move-vm/runtime/src/storage/implementations',
																children: []
															},
															{
																name: 'loader',
																path: 'third_party/move/move-vm/runtime/src/storage/loader',
																children: []
															}
														]
													}
												]
											}
										]
									},
									{
										name: 'test-utils',
										path: 'third_party/move/move-vm/test-utils',
										crateNames: ['move-vm-test-utils'],
										children: [
											{
												name: 'src',
												path: 'third_party/move/move-vm/test-utils/src',
												children: []
											}
										]
									},
									{
										name: 'transactional-tests',
										path: 'third_party/move/move-vm/transactional-tests',
										crateNames: ['move-vm-transactional-tests', 'tests'],
										children: [
											{
												name: 'src',
												path: 'third_party/move/move-vm/transactional-tests/src',
												children: []
											},
											{
												name: 'tests',
												path: 'third_party/move/move-vm/transactional-tests/tests',
												children: [
													{
														name: 'builtins',
														path: 'third_party/move/move-vm/transactional-tests/tests/builtins',
														children: []
													},
													{
														name: 'commands',
														path: 'third_party/move/move-vm/transactional-tests/tests/commands',
														children: []
													},
													{
														name: 'compatibility',
														path: 'third_party/move/move-vm/transactional-tests/tests/compatibility',
														children: []
													},
													{
														name: 'control_flow',
														path: 'third_party/move/move-vm/transactional-tests/tests/control_flow',
														children: [
															{
																name: 'abort',
																path: 'third_party/move/move-vm/transactional-tests/tests/control_flow/abort',
																children: []
															}
														]
													},
													{
														name: 'display',
														path: 'third_party/move/move-vm/transactional-tests/tests/display',
														children: []
													},
													{
														name: 'entry_points',
														path: 'third_party/move/move-vm/transactional-tests/tests/entry_points',
														children: []
													},
													{
														name: 'example_programs',
														path: 'third_party/move/move-vm/transactional-tests/tests/example_programs',
														children: []
													},
													{
														name: 'function_values_safety',
														path: 'third_party/move/move-vm/transactional-tests/tests/function_values_safety',
														children: []
													},
													{
														name: 'instructions',
														path: 'third_party/move/move-vm/transactional-tests/tests/instructions',
														children: []
													},
													{
														name: 'lazy_loading',
														path: 'third_party/move/move-vm/transactional-tests/tests/lazy_loading',
														children: []
													},
													{
														name: 'limits',
														path: 'third_party/move/move-vm/transactional-tests/tests/limits',
														children: []
													},
													{
														name: 'module_publishing',
														path: 'third_party/move/move-vm/transactional-tests/tests/module_publishing',
														children: []
													},
													{
														name: 'native_functions',
														path: 'third_party/move/move-vm/transactional-tests/tests/native_functions',
														children: []
													},
													{
														name: 'paranoid-tests',
														path: 'third_party/move/move-vm/transactional-tests/tests/paranoid-tests',
														children: [
															{
																name: 'ability',
																path: 'third_party/move/move-vm/transactional-tests/tests/paranoid-tests/ability',
																children: [
																	{
																		name: 'copy',
																		path: 'third_party/move/move-vm/transactional-tests/tests/paranoid-tests/ability/copy',
																		children: []
																	},
																	{
																		name: 'drop',
																		path: 'third_party/move/move-vm/transactional-tests/tests/paranoid-tests/ability/drop',
																		children: []
																	},
																	{
																		name: 'store',
																		path: 'third_party/move/move-vm/transactional-tests/tests/paranoid-tests/ability/store',
																		children: []
																	}
																]
															},
															{
																name: 'encapsulation_safety',
																path: 'third_party/move/move-vm/transactional-tests/tests/paranoid-tests/encapsulation_safety',
																children: []
															},
															{
																name: 'indexed_ref_tag',
																path: 'third_party/move/move-vm/transactional-tests/tests/paranoid-tests/indexed_ref_tag',
																children: []
															},
															{
																name: 'type_safety',
																path: 'third_party/move/move-vm/transactional-tests/tests/paranoid-tests/type_safety',
																children: [
																	{
																		name: 'invocation',
																		path: 'third_party/move/move-vm/transactional-tests/tests/paranoid-tests/type_safety/invocation',
																		children: []
																	},
																	{
																		name: 'natives',
																		path: 'third_party/move/move-vm/transactional-tests/tests/paranoid-tests/type_safety/natives',
																		children: []
																	},
																	{
																		name: 'primitives',
																		path: 'third_party/move/move-vm/transactional-tests/tests/paranoid-tests/type_safety/primitives',
																		children: []
																	},
																	{
																		name: 'references',
																		path: 'third_party/move/move-vm/transactional-tests/tests/paranoid-tests/type_safety/references',
																		children: []
																	},
																	{
																		name: 'simple_instruction',
																		path: 'third_party/move/move-vm/transactional-tests/tests/paranoid-tests/type_safety/simple_instruction',
																		children: []
																	},
																	{
																		name: 'struct',
																		path: 'third_party/move/move-vm/transactional-tests/tests/paranoid-tests/type_safety/struct',
																		children: []
																	},
																	{
																		name: 'vectors',
																		path: 'third_party/move/move-vm/transactional-tests/tests/paranoid-tests/type_safety/vectors',
																		children: []
																	}
																]
															}
														]
													},
													{
														name: 're_entrancy',
														path: 'third_party/move/move-vm/transactional-tests/tests/re_entrancy',
														children: []
													},
													{
														name: 'recursion',
														path: 'third_party/move/move-vm/transactional-tests/tests/recursion',
														children: []
													},
													{
														name: 'references',
														path: 'third_party/move/move-vm/transactional-tests/tests/references',
														children: []
													},
													{
														name: 'runtime_ref_checks',
														path: 'third_party/move/move-vm/transactional-tests/tests/runtime_ref_checks',
														children: []
													},
													{
														name: 'stack_and_function_calls',
														path: 'third_party/move/move-vm/transactional-tests/tests/stack_and_function_calls',
														children: []
													},
													{
														name: 'stack_size',
														path: 'third_party/move/move-vm/transactional-tests/tests/stack_size',
														children: []
													},
													{
														name: 'struct_api',
														path: 'third_party/move/move-vm/transactional-tests/tests/struct_api',
														children: []
													},
													{
														name: 'tracing',
														path: 'third_party/move/move-vm/transactional-tests/tests/tracing',
														children: [
															{
																name: 'complex',
																path: 'third_party/move/move-vm/transactional-tests/tests/tracing/complex',
																children: []
															},
															{
																name: 'simple',
																path: 'third_party/move/move-vm/transactional-tests/tests/tracing/simple',
																children: []
															}
														]
													},
													{
														name: 'trusted_code',
														path: 'third_party/move/move-vm/transactional-tests/tests/trusted_code',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'types',
										path: 'third_party/move/move-vm/types',
										crateNames: ['move-vm-types', 'drop_bench'],
										children: [
											{
												name: 'benches',
												path: 'third_party/move/move-vm/types/benches',
												children: []
											},
											{
												name: 'src',
												path: 'third_party/move/move-vm/types/src',
												children: [
													{
														name: 'code',
														path: 'third_party/move/move-vm/types/src/code',
														children: [
															{
																name: 'cache',
																path: 'third_party/move/move-vm/types/src/code/cache',
																children: []
															}
														]
													},
													{
														name: 'delayed_values',
														path: 'third_party/move/move-vm/types/src/delayed_values',
														children: []
													},
													{
														name: 'loaded_data',
														path: 'third_party/move/move-vm/types/src/loaded_data',
														children: []
													},
													{
														name: 'natives',
														path: 'third_party/move/move-vm/types/src/natives',
														children: []
													},
													{
														name: 'unit_tests',
														path: 'third_party/move/move-vm/types/src/unit_tests',
														children: []
													},
													{
														name: 'values',
														path: 'third_party/move/move-vm/types/src/values',
														children: []
													}
												]
											}
										]
									}
								]
							},
							{
								name: 'scripts',
								path: 'third_party/move/scripts',
								children: []
							},
							{
								name: 'shared-dsa',
								path: 'third_party/move/shared-dsa',
								crateNames: ['shared-dsa'],
								children: [
									{
										name: 'src',
										path: 'third_party/move/shared-dsa/src',
										children: []
									}
								]
							},
							{
								name: 'testing-infra',
								path: 'third_party/move/testing-infra',
								children: [
									{
										name: 'transactional-test-matrix',
										path: 'third_party/move/testing-infra/transactional-test-matrix',
										crateNames: ['move-transactional-test-matrix'],
										children: [
											{
												name: 'src',
												path: 'third_party/move/testing-infra/transactional-test-matrix/src',
												children: []
											}
										]
									},
									{
										name: 'transactional-test-runner',
										path: 'third_party/move/testing-infra/transactional-test-runner',
										crateNames: ['move-transactional-test-runner', 'tests', 'baseline_target'],
										children: [
											{
												name: 'src',
												path: 'third_party/move/testing-infra/transactional-test-runner/src',
												children: []
											},
											{
												name: 'tests',
												path: 'third_party/move/testing-infra/transactional-test-runner/tests',
												children: [
													{
														name: 'vm_test_harness',
														path: 'third_party/move/testing-infra/transactional-test-runner/tests/vm_test_harness',
														children: [
															{
																name: 'round-trip',
																path: 'third_party/move/testing-infra/transactional-test-runner/tests/vm_test_harness/round-trip',
																children: []
															}
														]
													}
												]
											}
										]
									}
								]
							},
							{
								name: 'tools',
								path: 'third_party/move/tools',
								children: [
									{
										name: 'masm-smith',
										path: 'third_party/move/tools/masm-smith',
										crateNames: ['masm-smith'],
										children: [
											{
												name: 'fuzz',
												path: 'third_party/move/tools/masm-smith/fuzz',
												crateNames: [
													'masm-smith-fuzz',
													'round_trip',
													'assemble_only',
													'verify_prod',
													'run_vm_prod',
													'run_vm_mutate',
													'run_vm_diff'
												],
												children: [
													{
														name: 'fuzz_targets',
														path: 'third_party/move/tools/masm-smith/fuzz/fuzz_targets',
														children: [
															{
																name: 'common',
																path: 'third_party/move/tools/masm-smith/fuzz/fuzz_targets/common',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'src',
												path: 'third_party/move/tools/masm-smith/src',
												children: [
													{
														name: 'bin',
														path: 'third_party/move/tools/masm-smith/src/bin',
														children: []
													}
												]
											},
											{
												name: 'tests',
												path: 'third_party/move/tools/masm-smith/tests',
												children: [
													{
														name: 'common',
														path: 'third_party/move/tools/masm-smith/tests/common',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'move-abigen',
										path: 'third_party/move/tools/move-abigen',
										crateNames: ['move-abigen', 'testsuite'],
										children: [
											{
												name: 'src',
												path: 'third_party/move/tools/move-abigen/src',
												children: []
											},
											{
												name: 'tests',
												path: 'third_party/move/tools/move-abigen/tests',
												children: [
													{
														name: 'sources',
														path: 'third_party/move/tools/move-abigen/tests/sources',
														children: [
															{
																name: 'script_fun_in_module',
																path: 'third_party/move/tools/move-abigen/tests/sources/script_fun_in_module',
																children: []
															}
														]
													}
												]
											}
										]
									},
									{
										name: 'move-asm',
										path: 'third_party/move/tools/move-asm',
										crateNames: ['move-asm', 'move-bytecode-stats', 'testsuite'],
										children: [
											{
												name: 'src',
												path: 'third_party/move/tools/move-asm/src',
												children: []
											},
											{
												name: 'tests',
												path: 'third_party/move/tools/move-asm/tests',
												children: [
													{
														name: 'assembler',
														path: 'third_party/move/tools/move-asm/tests/assembler',
														children: [
															{
																name: 'round-trip',
																path: 'third_party/move/tools/move-asm/tests/assembler/round-trip',
																children: []
															}
														]
													},
													{
														name: 'txn-test-integration',
														path: 'third_party/move/tools/move-asm/tests/txn-test-integration',
														children: [
															{
																name: 'round-trip',
																path: 'third_party/move/tools/move-asm/tests/txn-test-integration/round-trip',
																children: []
															}
														]
													}
												]
											}
										]
									},
									{
										name: 'move-bytecode-utils',
										path: 'third_party/move/tools/move-bytecode-utils',
										crateNames: ['move-bytecode-utils'],
										children: [
											{
												name: 'src',
												path: 'third_party/move/tools/move-bytecode-utils/src',
												children: []
											}
										]
									},
									{
										name: 'move-coverage',
										path: 'third_party/move/tools/move-coverage',
										crateNames: ['move-coverage'],
										children: [
											{
												name: 'src',
												path: 'third_party/move/tools/move-coverage/src',
												children: [
													{
														name: 'bin',
														path: 'third_party/move/tools/move-coverage/src/bin',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'move-decompiler',
										path: 'third_party/move/tools/move-decompiler',
										crateNames: ['move-decompiler', 'testsuite'],
										children: [
											{
												name: 'src',
												path: 'third_party/move/tools/move-decompiler/src',
												children: []
											},
											{
												name: 'tests',
												path: 'third_party/move/tools/move-decompiler/tests',
												children: [
													{
														name: 'compiler-v2-test',
														path: 'third_party/move/tools/move-decompiler/tests/compiler-v2-test',
														children: []
													},
													{
														name: 'control-flow-recovery',
														path: 'third_party/move/tools/move-decompiler/tests/control-flow-recovery',
														children: []
													},
													{
														name: 'legacy-move-stdlib',
														path: 'third_party/move/tools/move-decompiler/tests/legacy-move-stdlib',
														children: []
													},
													{
														name: 'move-v2-features',
														path: 'third_party/move/tools/move-decompiler/tests/move-v2-features',
														children: []
													},
													{
														name: 'public-struct',
														path: 'third_party/move/tools/move-decompiler/tests/public-struct',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'move-docgen',
										path: 'third_party/move/tools/move-docgen',
										crateNames: ['move-docgen', 'testsuite'],
										children: [
											{
												name: 'src',
												path: 'third_party/move/tools/move-docgen/src',
												children: []
											},
											{
												name: 'tests',
												path: 'third_party/move/tools/move-docgen/tests',
												children: [
													{
														name: 'sources',
														path: 'third_party/move/tools/move-docgen/tests/sources',
														children: [
															{
																name: 'test-compiler-v2',
																path: 'third_party/move/tools/move-docgen/tests/sources/test-compiler-v2',
																children: []
															}
														]
													}
												]
											}
										]
									},
									{
										name: 'move-linter',
										path: 'third_party/move/tools/move-linter',
										crateNames: ['move-linter', 'testsuite'],
										children: [
											{
												name: 'src',
												path: 'third_party/move/tools/move-linter/src',
												children: [
													{
														name: 'model_ast_lints',
														path: 'third_party/move/tools/move-linter/src/model_ast_lints',
														children: []
													},
													{
														name: 'stackless_bytecode_lints',
														path: 'third_party/move/tools/move-linter/src/stackless_bytecode_lints',
														children: []
													}
												]
											},
											{
												name: 'tests',
												path: 'third_party/move/tools/move-linter/tests',
												children: [
													{
														name: 'default-only',
														path: 'third_party/move/tools/move-linter/tests/default-only',
														children: []
													},
													{
														name: 'model_ast_lints',
														path: 'third_party/move/tools/move-linter/tests/model_ast_lints',
														children: [
															{
																name: 'unused',
																path: 'third_party/move/tools/move-linter/tests/model_ast_lints/unused',
																children: [
																	{
																		name: 'all_used',
																		path: 'third_party/move/tools/move-linter/tests/model_ast_lints/unused/all_used',
																		children: []
																	},
																	{
																		name: 'false_positives',
																		path: 'third_party/move/tools/move-linter/tests/model_ast_lints/unused/false_positives',
																		children: []
																	},
																	{
																		name: 'suppressed',
																		path: 'third_party/move/tools/move-linter/tests/model_ast_lints/unused/suppressed',
																		children: []
																	},
																	{
																		name: 'truly_unused',
																		path: 'third_party/move/tools/move-linter/tests/model_ast_lints/unused/truly_unused',
																		children: []
																	}
																]
															}
														]
													},
													{
														name: 'stackless_bytecode_lints',
														path: 'third_party/move/tools/move-linter/tests/stackless_bytecode_lints',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'move-package',
										path: 'third_party/move/tools/move-package',
										crateNames: ['move-package', 'test_runner'],
										children: [
											{
												name: 'src',
												path: 'third_party/move/tools/move-package/src',
												children: [
													{
														name: 'compilation',
														path: 'third_party/move/tools/move-package/src/compilation',
														children: []
													},
													{
														name: 'resolution',
														path: 'third_party/move/tools/move-package/src/resolution',
														children: []
													},
													{
														name: 'source_package',
														path: 'third_party/move/tools/move-package/src/source_package',
														children: []
													}
												]
											},
											{
												name: 'tests',
												path: 'third_party/move/tools/move-package/tests',
												children: [
													{
														name: 'test_sources',
														path: 'third_party/move/tools/move-package/tests/test_sources',
														children: [
															{
																name: 'compilation',
																path: 'third_party/move/tools/move-package/tests/test_sources/compilation',
																children: [
																	{
																		name: 'basic_no_deps',
																		path: 'third_party/move/tools/move-package/tests/test_sources/compilation/basic_no_deps',
																		children: [
																			{
																				name: 'sources',
																				path: 'third_party/move/tools/move-package/tests/test_sources/compilation/basic_no_deps/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'basic_no_deps_address_assigned',
																		path: 'third_party/move/tools/move-package/tests/test_sources/compilation/basic_no_deps_address_assigned',
																		children: [
																			{
																				name: 'sources',
																				path: 'third_party/move/tools/move-package/tests/test_sources/compilation/basic_no_deps_address_assigned/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'basic_no_deps_address_not_assigned_with_dev_assignment',
																		path: 'third_party/move/tools/move-package/tests/test_sources/compilation/basic_no_deps_address_not_assigned_with_dev_assignment',
																		children: [
																			{
																				name: 'sources',
																				path: 'third_party/move/tools/move-package/tests/test_sources/compilation/basic_no_deps_address_not_assigned_with_dev_assignment/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'basic_no_deps_test_mode',
																		path: 'third_party/move/tools/move-package/tests/test_sources/compilation/basic_no_deps_test_mode',
																		children: [
																			{
																				name: 'sources',
																				path: 'third_party/move/tools/move-package/tests/test_sources/compilation/basic_no_deps_test_mode/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'call_package_fun_from_other_package',
																		path: 'third_party/move/tools/move-package/tests/test_sources/compilation/call_package_fun_from_other_package',
																		children: [
																			{
																				name: 'deps_only',
																				path: 'third_party/move/tools/move-package/tests/test_sources/compilation/call_package_fun_from_other_package/deps_only',
																				children: [
																					{
																						name: 'sources',
																						path: 'third_party/move/tools/move-package/tests/test_sources/compilation/call_package_fun_from_other_package/deps_only/sources',
																						children: []
																					}
																				]
																			},
																			{
																				name: 'sources',
																				path: 'third_party/move/tools/move-package/tests/test_sources/compilation/call_package_fun_from_other_package/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'case_insensitive_check',
																		path: 'third_party/move/tools/move-package/tests/test_sources/compilation/case_insensitive_check',
																		children: [
																			{
																				name: 'sources',
																				path: 'third_party/move/tools/move-package/tests/test_sources/compilation/case_insensitive_check/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'multiple_deps',
																		path: 'third_party/move/tools/move-package/tests/test_sources/compilation/multiple_deps',
																		children: [
																			{
																				name: 'deps_only',
																				path: 'third_party/move/tools/move-package/tests/test_sources/compilation/multiple_deps/deps_only',
																				children: [
																					{
																						name: 'C',
																						path: 'third_party/move/tools/move-package/tests/test_sources/compilation/multiple_deps/deps_only/C',
																						children: [
																							{
																								name: 'sources',
																								path: 'third_party/move/tools/move-package/tests/test_sources/compilation/multiple_deps/deps_only/C/sources',
																								children: []
																							}
																						]
																					},
																					{
																						name: 'D',
																						path: 'third_party/move/tools/move-package/tests/test_sources/compilation/multiple_deps/deps_only/D',
																						children: [
																							{
																								name: 'sources',
																								path: 'third_party/move/tools/move-package/tests/test_sources/compilation/multiple_deps/deps_only/D/sources',
																								children: []
																							}
																						]
																					}
																				]
																			},
																			{
																				name: 'sources',
																				path: 'third_party/move/tools/move-package/tests/test_sources/compilation/multiple_deps/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'one_dep_assigned_address',
																		path: 'third_party/move/tools/move-package/tests/test_sources/compilation/one_dep_assigned_address',
																		children: [
																			{
																				name: 'deps_only',
																				path: 'third_party/move/tools/move-package/tests/test_sources/compilation/one_dep_assigned_address/deps_only',
																				children: [
																					{
																						name: 'other_dep',
																						path: 'third_party/move/tools/move-package/tests/test_sources/compilation/one_dep_assigned_address/deps_only/other_dep',
																						children: [
																							{
																								name: 'sources',
																								path: 'third_party/move/tools/move-package/tests/test_sources/compilation/one_dep_assigned_address/deps_only/other_dep/sources',
																								children: []
																							}
																						]
																					}
																				]
																			},
																			{
																				name: 'sources',
																				path: 'third_party/move/tools/move-package/tests/test_sources/compilation/one_dep_assigned_address/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'one_dep_with_scripts',
																		path: 'third_party/move/tools/move-package/tests/test_sources/compilation/one_dep_with_scripts',
																		children: [
																			{
																				name: 'deps_only',
																				path: 'third_party/move/tools/move-package/tests/test_sources/compilation/one_dep_with_scripts/deps_only',
																				children: [
																					{
																						name: 'other_dep',
																						path: 'third_party/move/tools/move-package/tests/test_sources/compilation/one_dep_with_scripts/deps_only/other_dep',
																						children: [
																							{
																								name: 'scripts',
																								path: 'third_party/move/tools/move-package/tests/test_sources/compilation/one_dep_with_scripts/deps_only/other_dep/scripts',
																								children: []
																							},
																							{
																								name: 'sources',
																								path: 'third_party/move/tools/move-package/tests/test_sources/compilation/one_dep_with_scripts/deps_only/other_dep/sources',
																								children: []
																							}
																						]
																					}
																				]
																			},
																			{
																				name: 'doc_templates',
																				path: 'third_party/move/tools/move-package/tests/test_sources/compilation/one_dep_with_scripts/doc_templates',
																				children: []
																			},
																			{
																				name: 'examples',
																				path: 'third_party/move/tools/move-package/tests/test_sources/compilation/one_dep_with_scripts/examples',
																				children: []
																			},
																			{
																				name: 'sources',
																				path: 'third_party/move/tools/move-package/tests/test_sources/compilation/one_dep_with_scripts/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'std-lib-override',
																		path: 'third_party/move/tools/move-package/tests/test_sources/compilation/std-lib-override',
																		children: [
																			{
																				name: 'deps_only',
																				path: 'third_party/move/tools/move-package/tests/test_sources/compilation/std-lib-override/deps_only',
																				children: [
																					{
																						name: 'sources',
																						path: 'third_party/move/tools/move-package/tests/test_sources/compilation/std-lib-override/deps_only/sources',
																						children: []
																					}
																				]
																			},
																			{
																				name: 'sources',
																				path: 'third_party/move/tools/move-package/tests/test_sources/compilation/std-lib-override/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'test_symlinks',
																		path: 'third_party/move/tools/move-package/tests/test_sources/compilation/test_symlinks',
																		children: [
																			{
																				name: 'sources',
																				path: 'third_party/move/tools/move-package/tests/test_sources/compilation/test_symlinks/sources',
																				children: []
																			}
																		]
																	}
																]
															},
															{
																name: 'dep_dev_dep_diamond',
																path: 'third_party/move/tools/move-package/tests/test_sources/dep_dev_dep_diamond',
																children: []
															},
															{
																name: 'model',
																path: 'third_party/move/tools/move-package/tests/test_sources/model',
																children: [
																	{
																		name: 'basic_no_deps',
																		path: 'third_party/move/tools/move-package/tests/test_sources/model/basic_no_deps',
																		children: [
																			{
																				name: 'sources',
																				path: 'third_party/move/tools/move-package/tests/test_sources/model/basic_no_deps/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'multiple_deps_no_rename',
																		path: 'third_party/move/tools/move-package/tests/test_sources/model/multiple_deps_no_rename',
																		children: [
																			{
																				name: 'deps_only',
																				path: 'third_party/move/tools/move-package/tests/test_sources/model/multiple_deps_no_rename/deps_only',
																				children: [
																					{
																						name: 'C',
																						path: 'third_party/move/tools/move-package/tests/test_sources/model/multiple_deps_no_rename/deps_only/C',
																						children: [
																							{
																								name: 'sources',
																								path: 'third_party/move/tools/move-package/tests/test_sources/model/multiple_deps_no_rename/deps_only/C/sources',
																								children: []
																							}
																						]
																					},
																					{
																						name: 'D',
																						path: 'third_party/move/tools/move-package/tests/test_sources/model/multiple_deps_no_rename/deps_only/D',
																						children: [
																							{
																								name: 'sources',
																								path: 'third_party/move/tools/move-package/tests/test_sources/model/multiple_deps_no_rename/deps_only/D/sources',
																								children: []
																							}
																						]
																					}
																				]
																			},
																			{
																				name: 'sources',
																				path: 'third_party/move/tools/move-package/tests/test_sources/model/multiple_deps_no_rename/sources',
																				children: []
																			}
																		]
																	}
																]
															},
															{
																name: 'nested_deps_git_local',
																path: 'third_party/move/tools/move-package/tests/test_sources/nested_deps_git_local',
																children: []
															},
															{
																name: 'parsing',
																path: 'third_party/move/tools/move-package/tests/test_sources/parsing',
																children: [
																	{
																		name: 'duplicate_address_names',
																		path: 'third_party/move/tools/move-package/tests/test_sources/parsing/duplicate_address_names',
																		children: []
																	},
																	{
																		name: 'duplicate_top_level_field',
																		path: 'third_party/move/tools/move-package/tests/test_sources/parsing/duplicate_top_level_field',
																		children: []
																	},
																	{
																		name: 'full_manifest',
																		path: 'third_party/move/tools/move-package/tests/test_sources/parsing/full_manifest',
																		children: []
																	},
																	{
																		name: 'full_manifest_with_extra_field',
																		path: 'third_party/move/tools/move-package/tests/test_sources/parsing/full_manifest_with_extra_field',
																		children: []
																	},
																	{
																		name: 'integer_subst_in_dependency',
																		path: 'third_party/move/tools/move-package/tests/test_sources/parsing/integer_subst_in_dependency',
																		children: []
																	},
																	{
																		name: 'invalid_author',
																		path: 'third_party/move/tools/move-package/tests/test_sources/parsing/invalid_author',
																		children: []
																	},
																	{
																		name: 'invalid_authors',
																		path: 'third_party/move/tools/move-package/tests/test_sources/parsing/invalid_authors',
																		children: []
																	},
																	{
																		name: 'invalid_identifier_package_name',
																		path: 'third_party/move/tools/move-package/tests/test_sources/parsing/invalid_identifier_package_name',
																		children: []
																	},
																	{
																		name: 'minimal_manifest',
																		path: 'third_party/move/tools/move-package/tests/test_sources/parsing/minimal_manifest',
																		children: []
																	},
																	{
																		name: 'missing_minimal_required_field_name',
																		path: 'third_party/move/tools/move-package/tests/test_sources/parsing/missing_minimal_required_field_name',
																		children: []
																	},
																	{
																		name: 'missing_minimal_required_field_version',
																		path: 'third_party/move/tools/move-package/tests/test_sources/parsing/missing_minimal_required_field_version',
																		children: []
																	},
																	{
																		name: 'missing_required_package_segment',
																		path: 'third_party/move/tools/move-package/tests/test_sources/parsing/missing_required_package_segment',
																		children: []
																	},
																	{
																		name: 'no_path_set_for_dependency',
																		path: 'third_party/move/tools/move-package/tests/test_sources/parsing/no_path_set_for_dependency',
																		children: []
																	},
																	{
																		name: 'non_string_address_name',
																		path: 'third_party/move/tools/move-package/tests/test_sources/parsing/non_string_address_name',
																		children: []
																	},
																	{
																		name: 'non_string_address_value',
																		path: 'third_party/move/tools/move-package/tests/test_sources/parsing/non_string_address_value',
																		children: []
																	},
																	{
																		name: 'non_string_local_dep_path',
																		path: 'third_party/move/tools/move-package/tests/test_sources/parsing/non_string_local_dep_path',
																		children: []
																	},
																	{
																		name: 'non_string_package_name',
																		path: 'third_party/move/tools/move-package/tests/test_sources/parsing/non_string_package_name',
																		children: []
																	},
																	{
																		name: 'too_many_entries_renaming_instantiation',
																		path: 'third_party/move/tools/move-package/tests/test_sources/parsing/too_many_entries_renaming_instantiation',
																		children: []
																	},
																	{
																		name: 'uninstantiated_dev_address',
																		path: 'third_party/move/tools/move-package/tests/test_sources/parsing/uninstantiated_dev_address',
																		children: []
																	},
																	{
																		name: 'unknown_toplevel_field',
																		path: 'third_party/move/tools/move-package/tests/test_sources/parsing/unknown_toplevel_field',
																		children: []
																	},
																	{
																		name: 'version_not_a_string',
																		path: 'third_party/move/tools/move-package/tests/test_sources/parsing/version_not_a_string',
																		children: []
																	},
																	{
																		name: 'version_not_a_valid_version',
																		path: 'third_party/move/tools/move-package/tests/test_sources/parsing/version_not_a_valid_version',
																		children: []
																	},
																	{
																		name: 'version_not_a_valid_version_not_numbers',
																		path: 'third_party/move/tools/move-package/tests/test_sources/parsing/version_not_a_valid_version_not_numbers',
																		children: []
																	}
																]
															},
															{
																name: 'resolution',
																path: 'third_party/move/tools/move-package/tests/test_sources/resolution',
																children: [
																	{
																		name: 'addr_subst_no_longer_supported',
																		path: 'third_party/move/tools/move-package/tests/test_sources/resolution/addr_subst_no_longer_supported',
																		children: [
																			{
																				name: 'deps_only',
																				path: 'third_party/move/tools/move-package/tests/test_sources/resolution/addr_subst_no_longer_supported/deps_only',
																				children: [
																					{
																						name: 'other_dep',
																						path: 'third_party/move/tools/move-package/tests/test_sources/resolution/addr_subst_no_longer_supported/deps_only/other_dep',
																						children: []
																					}
																				]
																			}
																		]
																	},
																	{
																		name: 'basic_no_deps',
																		path: 'third_party/move/tools/move-package/tests/test_sources/resolution/basic_no_deps',
																		children: []
																	},
																	{
																		name: 'basic_no_deps_address_assigned',
																		path: 'third_party/move/tools/move-package/tests/test_sources/resolution/basic_no_deps_address_assigned',
																		children: []
																	},
																	{
																		name: 'basic_no_deps_address_not_assigned',
																		path: 'third_party/move/tools/move-package/tests/test_sources/resolution/basic_no_deps_address_not_assigned',
																		children: []
																	},
																	{
																		name: 'basic_no_deps_address_not_assigned_with_dev_assignment',
																		path: 'third_party/move/tools/move-package/tests/test_sources/resolution/basic_no_deps_address_not_assigned_with_dev_assignment',
																		children: []
																	},
																	{
																		name: 'basic_no_deps_invalid_dev_address_assignment',
																		path: 'third_party/move/tools/move-package/tests/test_sources/resolution/basic_no_deps_invalid_dev_address_assignment',
																		children: []
																	},
																	{
																		name: 'conflicting_dependencies',
																		path: 'third_party/move/tools/move-package/tests/test_sources/resolution/conflicting_dependencies',
																		children: [
																			{
																				name: 'deps_only',
																				path: 'third_party/move/tools/move-package/tests/test_sources/resolution/conflicting_dependencies/deps_only',
																				children: [
																					{
																						name: 'different_dep',
																						path: 'third_party/move/tools/move-package/tests/test_sources/resolution/conflicting_dependencies/deps_only/different_dep',
																						children: []
																					},
																					{
																						name: 'other_dep',
																						path: 'third_party/move/tools/move-package/tests/test_sources/resolution/conflicting_dependencies/deps_only/other_dep',
																						children: []
																					}
																				]
																			}
																		]
																	},
																	{
																		name: 'conflicting_dev_address_with_dep',
																		path: 'third_party/move/tools/move-package/tests/test_sources/resolution/conflicting_dev_address_with_dep',
																		children: [
																			{
																				name: 'deps_only',
																				path: 'third_party/move/tools/move-package/tests/test_sources/resolution/conflicting_dev_address_with_dep/deps_only',
																				children: [
																					{
																						name: 'A',
																						path: 'third_party/move/tools/move-package/tests/test_sources/resolution/conflicting_dev_address_with_dep/deps_only/A',
																						children: []
																					}
																				]
																			}
																		]
																	},
																	{
																		name: 'conflicting_dev_address_with_dev_dep',
																		path: 'third_party/move/tools/move-package/tests/test_sources/resolution/conflicting_dev_address_with_dev_dep',
																		children: [
																			{
																				name: 'deps_only',
																				path: 'third_party/move/tools/move-package/tests/test_sources/resolution/conflicting_dev_address_with_dev_dep/deps_only',
																				children: [
																					{
																						name: 'A',
																						path: 'third_party/move/tools/move-package/tests/test_sources/resolution/conflicting_dev_address_with_dev_dep/deps_only/A',
																						children: []
																					}
																				]
																			}
																		]
																	},
																	{
																		name: 'conflicting_dev_addresses',
																		path: 'third_party/move/tools/move-package/tests/test_sources/resolution/conflicting_dev_addresses',
																		children: []
																	},
																	{
																		name: 'dep_good_digest',
																		path: 'third_party/move/tools/move-package/tests/test_sources/resolution/dep_good_digest',
																		children: [
																			{
																				name: 'deps_only',
																				path: 'third_party/move/tools/move-package/tests/test_sources/resolution/dep_good_digest/deps_only',
																				children: [
																					{
																						name: 'other_dep',
																						path: 'third_party/move/tools/move-package/tests/test_sources/resolution/dep_good_digest/deps_only/other_dep',
																						children: [
																							{
																								name: 'sources',
																								path: 'third_party/move/tools/move-package/tests/test_sources/resolution/dep_good_digest/deps_only/other_dep/sources',
																								children: []
																							}
																						]
																					}
																				]
																			}
																		]
																	},
																	{
																		name: 'direct_cyclic_dep',
																		path: 'third_party/move/tools/move-package/tests/test_sources/resolution/direct_cyclic_dep',
																		children: [
																			{
																				name: 'deps_only',
																				path: 'third_party/move/tools/move-package/tests/test_sources/resolution/direct_cyclic_dep/deps_only',
																				children: [
																					{
																						name: 'other',
																						path: 'third_party/move/tools/move-package/tests/test_sources/resolution/direct_cyclic_dep/deps_only/other',
																						children: []
																					}
																				]
																			}
																		]
																	},
																	{
																		name: 'longer_cyclic_dep',
																		path: 'third_party/move/tools/move-package/tests/test_sources/resolution/longer_cyclic_dep',
																		children: [
																			{
																				name: 'deps_only',
																				path: 'third_party/move/tools/move-package/tests/test_sources/resolution/longer_cyclic_dep/deps_only',
																				children: [
																					{
																						name: 'A',
																						path: 'third_party/move/tools/move-package/tests/test_sources/resolution/longer_cyclic_dep/deps_only/A',
																						children: []
																					},
																					{
																						name: 'B',
																						path: 'third_party/move/tools/move-package/tests/test_sources/resolution/longer_cyclic_dep/deps_only/B',
																						children: []
																					}
																				]
																			}
																		]
																	},
																	{
																		name: 'multiple_deps_no_rename',
																		path: 'third_party/move/tools/move-package/tests/test_sources/resolution/multiple_deps_no_rename',
																		children: [
																			{
																				name: 'deps_only',
																				path: 'third_party/move/tools/move-package/tests/test_sources/resolution/multiple_deps_no_rename/deps_only',
																				children: [
																					{
																						name: 'C',
																						path: 'third_party/move/tools/move-package/tests/test_sources/resolution/multiple_deps_no_rename/deps_only/C',
																						children: []
																					},
																					{
																						name: 'D',
																						path: 'third_party/move/tools/move-package/tests/test_sources/resolution/multiple_deps_no_rename/deps_only/D',
																						children: []
																					}
																				]
																			}
																		]
																	},
																	{
																		name: 'no_git_rev_on_git_dependency',
																		path: 'third_party/move/tools/move-package/tests/test_sources/resolution/no_git_rev_on_git_dependency',
																		children: []
																	},
																	{
																		name: 'one_dep_assigned_address',
																		path: 'third_party/move/tools/move-package/tests/test_sources/resolution/one_dep_assigned_address',
																		children: [
																			{
																				name: 'deps_only',
																				path: 'third_party/move/tools/move-package/tests/test_sources/resolution/one_dep_assigned_address/deps_only',
																				children: [
																					{
																						name: 'other_dep',
																						path: 'third_party/move/tools/move-package/tests/test_sources/resolution/one_dep_assigned_address/deps_only/other_dep',
																						children: []
																					}
																				]
																			}
																		]
																	},
																	{
																		name: 'one_dep_bad_digest',
																		path: 'third_party/move/tools/move-package/tests/test_sources/resolution/one_dep_bad_digest',
																		children: [
																			{
																				name: 'deps_only',
																				path: 'third_party/move/tools/move-package/tests/test_sources/resolution/one_dep_bad_digest/deps_only',
																				children: [
																					{
																						name: 'other_dep',
																						path: 'third_party/move/tools/move-package/tests/test_sources/resolution/one_dep_bad_digest/deps_only/other_dep',
																						children: []
																					}
																				]
																			}
																		]
																	},
																	{
																		name: 'one_dep_wrong_name',
																		path: 'third_party/move/tools/move-package/tests/test_sources/resolution/one_dep_wrong_name',
																		children: [
																			{
																				name: 'deps_only',
																				path: 'third_party/move/tools/move-package/tests/test_sources/resolution/one_dep_wrong_name/deps_only',
																				children: [
																					{
																						name: 'other_dep',
																						path: 'third_party/move/tools/move-package/tests/test_sources/resolution/one_dep_wrong_name/deps_only/other_dep',
																						children: []
																					}
																				]
																			}
																		]
																	},
																	{
																		name: 'package_hooks',
																		path: 'third_party/move/tools/move-package/tests/test_sources/resolution/package_hooks',
																		children: []
																	},
																	{
																		name: 'sources',
																		path: 'third_party/move/tools/move-package/tests/test_sources/resolution/sources',
																		children: []
																	}
																]
															}
														]
													},
													{
														name: 'thread_safety_package_test_sources',
														path: 'third_party/move/tools/move-package/tests/thread_safety_package_test_sources',
														children: [
															{
																name: 'Package1',
																path: 'third_party/move/tools/move-package/tests/thread_safety_package_test_sources/Package1',
																children: [
																	{
																		name: 'sources',
																		path: 'third_party/move/tools/move-package/tests/thread_safety_package_test_sources/Package1/sources',
																		children: []
																	}
																]
															},
															{
																name: 'Package2',
																path: 'third_party/move/tools/move-package/tests/thread_safety_package_test_sources/Package2',
																children: [
																	{
																		name: 'sources',
																		path: 'third_party/move/tools/move-package/tests/thread_safety_package_test_sources/Package2/sources',
																		children: []
																	}
																]
															}
														]
													}
												]
											}
										]
									},
									{
										name: 'move-package-cache',
										path: 'third_party/move/tools/move-package-cache',
										crateNames: ['move-package-cache'],
										children: [
											{
												name: 'src',
												path: 'third_party/move/tools/move-package-cache/src',
												children: []
											}
										]
									},
									{
										name: 'move-package-manifest',
										path: 'third_party/move/tools/move-package-manifest',
										crateNames: [
											'move-package-manifest',
											'expected_output',
											'serde_round_trip',
											'framework_manifests',
											'move_example_manifests'
										],
										children: [
											{
												name: 'src',
												path: 'third_party/move/tools/move-package-manifest/src',
												children: []
											},
											{
												name: 'tests',
												path: 'third_party/move/tools/move-package-manifest/tests',
												children: [
													{
														name: 'addresses',
														path: 'third_party/move/tools/move-package-manifest/tests/addresses',
														children: []
													},
													{
														name: 'basic',
														path: 'third_party/move/tools/move-package-manifest/tests/basic',
														children: []
													},
													{
														name: 'build-options',
														path: 'third_party/move/tools/move-package-manifest/tests/build-options',
														children: []
													},
													{
														name: 'dependencies',
														path: 'third_party/move/tools/move-package-manifest/tests/dependencies',
														children: []
													},
													{
														name: 'dev-addresses',
														path: 'third_party/move/tools/move-package-manifest/tests/dev-addresses',
														children: []
													},
													{
														name: 'dev-dependencies',
														path: 'third_party/move/tools/move-package-manifest/tests/dev-dependencies',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'move-package-resolver',
										path: 'third_party/move/tools/move-package-resolver',
										crateNames: [
											'move-package-resolver',
											'resolver_tests_offline',
											'resolver_tests_online'
										],
										children: [
											{
												name: 'src',
												path: 'third_party/move/tools/move-package-resolver/src',
												children: []
											},
											{
												name: 'tests',
												path: 'third_party/move/tools/move-package-resolver/tests',
												children: []
											},
											{
												name: 'testsuite-offline',
												path: 'third_party/move/tools/move-package-resolver/testsuite-offline',
												children: [
													{
														name: 'cycle',
														path: 'third_party/move/tools/move-package-resolver/testsuite-offline/cycle',
														children: [
															{
																name: 'c1',
																path: 'third_party/move/tools/move-package-resolver/testsuite-offline/cycle/c1',
																children: []
															},
															{
																name: 'c2',
																path: 'third_party/move/tools/move-package-resolver/testsuite-offline/cycle/c2',
																children: []
															},
															{
																name: 'c3',
																path: 'third_party/move/tools/move-package-resolver/testsuite-offline/cycle/c3',
																children: []
															},
															{
																name: 'c4',
																path: 'third_party/move/tools/move-package-resolver/testsuite-offline/cycle/c4',
																children: []
															},
															{
																name: 'c5',
																path: 'third_party/move/tools/move-package-resolver/testsuite-offline/cycle/c5',
																children: []
															}
														]
													},
													{
														name: 'dep-directory-does-not-exist',
														path: 'third_party/move/tools/move-package-resolver/testsuite-offline/dep-directory-does-not-exist',
														children: []
													},
													{
														name: 'dep-no-move-toml',
														path: 'third_party/move/tools/move-package-resolver/testsuite-offline/dep-no-move-toml',
														children: [
															{
																name: 'no-move-toml',
																path: 'third_party/move/tools/move-package-resolver/testsuite-offline/dep-no-move-toml/no-move-toml',
																children: []
															}
														]
													},
													{
														name: 'empty-package',
														path: 'third_party/move/tools/move-package-resolver/testsuite-offline/empty-package',
														children: []
													},
													{
														name: 'local-deps',
														path: 'third_party/move/tools/move-package-resolver/testsuite-offline/local-deps',
														children: [
															{
																name: 'bar',
																path: 'third_party/move/tools/move-package-resolver/testsuite-offline/local-deps/bar',
																children: []
															},
															{
																name: 'baz',
																path: 'third_party/move/tools/move-package-resolver/testsuite-offline/local-deps/baz',
																children: []
															},
															{
																name: 'foo',
																path: 'third_party/move/tools/move-package-resolver/testsuite-offline/local-deps/foo',
																children: []
															}
														]
													},
													{
														name: 'self-dep',
														path: 'third_party/move/tools/move-package-resolver/testsuite-offline/self-dep',
														children: []
													}
												]
											},
											{
												name: 'testsuite-online',
												path: 'third_party/move/tools/move-package-resolver/testsuite-online',
												children: [
													{
														name: 'dep-same-name',
														path: 'third_party/move/tools/move-package-resolver/testsuite-online/dep-same-name',
														children: []
													},
													{
														name: 'git',
														path: 'third_party/move/tools/move-package-resolver/testsuite-online/git',
														children: []
													},
													{
														name: 'git-bad-rev',
														path: 'third_party/move/tools/move-package-resolver/testsuite-online/git-bad-rev',
														children: []
													},
													{
														name: 'git-bad-subdir',
														path: 'third_party/move/tools/move-package-resolver/testsuite-online/git-bad-subdir',
														children: []
													},
													{
														name: 'git-bad-url',
														path: 'third_party/move/tools/move-package-resolver/testsuite-online/git-bad-url',
														children: []
													},
													{
														name: 'on-chain',
														path: 'third_party/move/tools/move-package-resolver/testsuite-online/on-chain',
														children: []
													},
													{
														name: 'on-chain-bad-addr',
														path: 'third_party/move/tools/move-package-resolver/testsuite-online/on-chain-bad-addr',
														children: []
													},
													{
														name: 'on-chain-bad-package-name',
														path: 'third_party/move/tools/move-package-resolver/testsuite-online/on-chain-bad-package-name',
														children: []
													},
													{
														name: 'on-chain-bad-url',
														path: 'third_party/move/tools/move-package-resolver/testsuite-online/on-chain-bad-url',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'move-resource-viewer',
										path: 'third_party/move/tools/move-resource-viewer',
										crateNames: ['move-resource-viewer'],
										children: [
											{
												name: 'src',
												path: 'third_party/move/tools/move-resource-viewer/src',
												children: []
											}
										]
									},
									{
										name: 'move-unit-test',
										path: 'third_party/move/tools/move-unit-test',
										crateNames: ['move-unit-test', 'move_unit_test_testsuite'],
										children: [
											{
												name: 'src',
												path: 'third_party/move/tools/move-unit-test/src',
												children: []
											},
											{
												name: 'tests',
												path: 'third_party/move/tools/move-unit-test/tests',
												children: [
													{
														name: 'fail_fast',
														path: 'third_party/move/tools/move-unit-test/tests/fail_fast',
														children: []
													},
													{
														name: 'packages',
														path: 'third_party/move/tools/move-unit-test/tests/packages',
														children: [
															{
																name: 'dep',
																path: 'third_party/move/tools/move-unit-test/tests/packages/dep',
																children: [
																	{
																		name: 'sources',
																		path: 'third_party/move/tools/move-unit-test/tests/packages/dep/sources',
																		children: []
																	}
																]
															},
															{
																name: 'one-bytecode-dep',
																path: 'third_party/move/tools/move-unit-test/tests/packages/one-bytecode-dep',
																children: [
																	{
																		name: 'sources',
																		path: 'third_party/move/tools/move-unit-test/tests/packages/one-bytecode-dep/sources',
																		children: []
																	}
																]
															}
														]
													},
													{
														name: 'sources',
														path: 'third_party/move/tools/move-unit-test/tests/sources',
														children: []
													},
													{
														name: 'test_sources',
														path: 'third_party/move/tools/move-unit-test/tests/test_sources',
														children: []
													}
												]
											}
										]
									}
								]
							}
						]
					}
				]
			},
			{
				name: 'tools',
				path: 'tools',
				children: [
					{
						name: 'calc-dep-sizes',
						path: 'tools/calc-dep-sizes',
						crateNames: ['calc-dep-sizes'],
						children: [
							{
								name: 'src',
								path: 'tools/calc-dep-sizes/src',
								children: []
							}
						]
					},
					{
						name: 'compute-module-expansion-size',
						path: 'tools/compute-module-expansion-size',
						crateNames: ['compute-module-expansion-size'],
						children: [
							{
								name: 'src',
								path: 'tools/compute-module-expansion-size/src',
								children: []
							}
						]
					}
				]
			},
			{
				name: 'types',
				path: 'types',
				crateNames: ['aptos-types', 'keyless', 'state_key'],
				children: [
					{
						name: 'benches',
						path: 'types/benches',
						children: []
					},
					{
						name: 'src',
						path: 'types/src',
						children: [
							{
								name: 'account_config',
								path: 'types/src/account_config',
								children: [
									{
										name: 'constants',
										path: 'types/src/account_config/constants',
										children: []
									},
									{
										name: 'events',
										path: 'types/src/account_config/events',
										children: []
									},
									{
										name: 'resources',
										path: 'types/src/account_config/resources',
										children: []
									}
								]
							},
							{
								name: 'block_executor',
								path: 'types/src/block_executor',
								children: []
							},
							{
								name: 'crypto',
								path: 'types/src/crypto',
								children: []
							},
							{
								name: 'dkg',
								path: 'types/src/dkg',
								children: [
									{
										name: 'dummy_dkg',
										path: 'types/src/dkg/dummy_dkg',
										children: []
									},
									{
										name: 'real_dkg',
										path: 'types/src/dkg/real_dkg',
										children: [
											{
												name: 'rounding',
												path: 'types/src/dkg/real_dkg/rounding',
												children: []
											}
										]
									}
								]
							},
							{
								name: 'indexer',
								path: 'types/src/indexer',
								children: []
							},
							{
								name: 'jwks',
								path: 'types/src/jwks',
								children: [
									{
										name: 'jwk',
										path: 'types/src/jwks/jwk',
										children: []
									},
									{
										name: 'patch',
										path: 'types/src/jwks/patch',
										children: []
									},
									{
										name: 'rsa',
										path: 'types/src/jwks/rsa',
										children: []
									},
									{
										name: 'unsupported',
										path: 'types/src/jwks/unsupported',
										children: []
									}
								]
							},
							{
								name: 'keyless',
								path: 'types/src/keyless',
								children: []
							},
							{
								name: 'move_stdlib',
								path: 'types/src/move_stdlib',
								children: []
							},
							{
								name: 'move_utils',
								path: 'types/src/move_utils',
								children: []
							},
							{
								name: 'network_address',
								path: 'types/src/network_address',
								children: []
							},
							{
								name: 'nibble',
								path: 'types/src/nibble',
								children: [
									{
										name: 'nibble_path',
										path: 'types/src/nibble/nibble_path',
										children: []
									}
								]
							},
							{
								name: 'on_chain_config',
								path: 'types/src/on_chain_config',
								children: []
							},
							{
								name: 'proof',
								path: 'types/src/proof',
								children: [
									{
										name: 'accumulator',
										path: 'types/src/proof/accumulator',
										children: []
									},
									{
										name: 'position',
										path: 'types/src/proof/position',
										children: []
									},
									{
										name: 'unit_tests',
										path: 'types/src/proof/unit_tests',
										children: []
									}
								]
							},
							{
								name: 'quorum_store',
								path: 'types/src/quorum_store',
								children: []
							},
							{
								name: 'serde_helper',
								path: 'types/src/serde_helper',
								children: []
							},
							{
								name: 'state_store',
								path: 'types/src/state_store',
								children: [
									{
										name: 'state_key',
										path: 'types/src/state_store/state_key',
										children: []
									}
								]
							},
							{
								name: 'test_helpers',
								path: 'types/src/test_helpers',
								children: []
							},
							{
								name: 'transaction',
								path: 'types/src/transaction',
								children: []
							},
							{
								name: 'unit_tests',
								path: 'types/src/unit_tests',
								children: []
							},
							{
								name: 'vm',
								path: 'types/src/vm',
								children: []
							}
						]
					}
				]
			},
			{
				name: 'vm-validator',
				path: 'vm-validator',
				crateNames: ['aptos-vm-validator'],
				children: [
					{
						name: 'src',
						path: 'vm-validator/src',
						children: [
							{
								name: 'mocks',
								path: 'vm-validator/src/mocks',
								children: []
							},
							{
								name: 'unit_tests',
								path: 'vm-validator/src/unit_tests',
								children: []
							}
						]
					}
				]
			}
		]
	}
};
