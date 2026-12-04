import type { RepoTree } from './types';

export const suiTree: RepoTree = {
	repoName: 'sui',
	rootPath: '/home/srghma/projects/sui',
	scannedAt: '2026-12-04T15:33:10.779Z',
	dirCount: 4068,
	root: {
		name: 'sui',
		path: '',
		children: [
			{
				name: '.agents',
				path: '.agents',
				children: []
			},
			{
				name: '.cargo',
				path: '.cargo',
				children: []
			},
			{
				name: '.claude',
				path: '.claude',
				children: [
					{
						name: 'skills',
						path: '.claude/skills',
						children: [
							{
								name: 'cherry-pick',
								path: '.claude/skills/cherry-pick',
								children: []
							},
							{
								name: 'protocol-config',
								path: '.claude/skills/protocol-config',
								children: []
							},
							{
								name: 'review-approver',
								path: '.claude/skills/review-approver',
								children: []
							},
							{
								name: 'review-author',
								path: '.claude/skills/review-author',
								children: []
							},
							{
								name: 'send-pr',
								path: '.claude/skills/send-pr',
								children: []
							},
							{
								name: 'simtest-debug',
								path: '.claude/skills/simtest-debug',
								children: []
							}
						]
					}
				]
			},
			{
				name: '.config',
				path: '.config',
				children: []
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
								name: 'diffs',
								path: '.github/actions/diffs',
								children: []
							},
							{
								name: 'setup-sccache',
								path: '.github/actions/setup-sccache',
								children: []
							},
							{
								name: 'simtest-run-phase',
								path: '.github/actions/simtest-run-phase',
								children: []
							},
							{
								name: 'simtest-teleport',
								path: '.github/actions/simtest-teleport',
								children: []
							},
							{
								name: 'simtest-wait-host-idle',
								path: '.github/actions/simtest-wait-host-idle',
								children: []
							},
							{
								name: 'ts-e2e',
								path: '.github/actions/ts-e2e',
								children: []
							},
							{
								name: 'turbo-diffs',
								path: '.github/actions/turbo-diffs',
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
						name: 'matchers',
						path: '.github/matchers',
						children: []
					},
					{
						name: 'scripts',
						path: '.github/scripts',
						children: [
							{
								name: 'rosetta',
								path: '.github/scripts/rosetta',
								children: []
							}
						]
					},
					{
						name: 'workflows',
						path: '.github/workflows',
						children: []
					}
				]
			},
			{
				name: 'bridge',
				path: 'bridge',
				children: [
					{
						name: 'evm',
						path: 'bridge/evm',
						children: [
							{
								name: 'contracts',
								path: 'bridge/evm/contracts',
								children: [
									{
										name: 'interfaces',
										path: 'bridge/evm/contracts/interfaces',
										children: []
									},
									{
										name: 'utils',
										path: 'bridge/evm/contracts/utils',
										children: []
									}
								]
							},
							{
								name: 'deploy_configs',
								path: 'bridge/evm/deploy_configs',
								children: []
							},
							{
								name: 'script',
								path: 'bridge/evm/script',
								children: []
							},
							{
								name: 'test',
								path: 'bridge/evm/test',
								children: [
									{
										name: 'mocks',
										path: 'bridge/evm/test/mocks',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'move',
						path: 'bridge/move',
						children: [
							{
								name: 'tokens',
								path: 'bridge/move/tokens',
								children: [
									{
										name: 'btc',
										path: 'bridge/move/tokens/btc',
										children: [
											{
												name: 'sources',
												path: 'bridge/move/tokens/btc/sources',
												children: []
											}
										]
									},
									{
										name: 'eth',
										path: 'bridge/move/tokens/eth',
										children: [
											{
												name: 'sources',
												path: 'bridge/move/tokens/eth/sources',
												children: []
											}
										]
									},
									{
										name: 'mock',
										path: 'bridge/move/tokens/mock',
										children: [
											{
												name: 'ka',
												path: 'bridge/move/tokens/mock/ka',
												children: [
													{
														name: 'sources',
														path: 'bridge/move/tokens/mock/ka/sources',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'usdc',
										path: 'bridge/move/tokens/usdc',
										children: [
											{
												name: 'sources',
												path: 'bridge/move/tokens/usdc/sources',
												children: []
											}
										]
									},
									{
										name: 'usdt',
										path: 'bridge/move/tokens/usdt',
										children: [
											{
												name: 'sources',
												path: 'bridge/move/tokens/usdt/sources',
												children: []
											}
										]
									}
								]
							}
						]
					},
					{
						name: 'runbook',
						path: 'bridge/runbook',
						children: []
					}
				]
			},
			{
				name: 'chocolatey',
				path: 'chocolatey',
				children: []
			},
			{
				name: 'consensus',
				path: 'consensus',
				children: [
					{
						name: 'config',
						path: 'consensus/config',
						crateNames: ['consensus-config'],
						children: [
							{
								name: 'src',
								path: 'consensus/config/src',
								children: []
							},
							{
								name: 'tests',
								path: 'consensus/config/tests',
								children: [
									{
										name: 'snapshots',
										path: 'consensus/config/tests/snapshots',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'core',
						path: 'consensus/core',
						crateNames: ['consensus-core', 'commit_finalizer_bench'],
						children: [
							{
								name: 'benches',
								path: 'consensus/core/benches',
								children: []
							},
							{
								name: 'src',
								path: 'consensus/core/src',
								children: [
									{
										name: 'network',
										path: 'consensus/core/src/network',
										children: []
									},
									{
										name: 'storage',
										path: 'consensus/core/src/storage',
										children: []
									},
									{
										name: 'tests',
										path: 'consensus/core/src/tests',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'simtests',
						path: 'consensus/simtests',
						crateNames: ['consensus-simtests'],
						children: [
							{
								name: 'src',
								path: 'consensus/simtests/src',
								children: []
							},
							{
								name: 'tests',
								path: 'consensus/simtests/tests',
								children: []
							}
						]
					},
					{
						name: 'types',
						path: 'consensus/types',
						crateNames: ['consensus-types'],
						children: [
							{
								name: 'src',
								path: 'consensus/types/src',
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
						name: 'anemo-benchmark',
						path: 'crates/anemo-benchmark',
						crateNames: ['anemo-benchmark'],
						children: [
							{
								name: 'src',
								path: 'crates/anemo-benchmark/src',
								children: []
							}
						]
					},
					{
						name: 'bin-version',
						path: 'crates/bin-version',
						crateNames: ['bin-version'],
						children: [
							{
								name: 'src',
								path: 'crates/bin-version/src',
								children: []
							}
						]
					},
					{
						name: 'mysten-common',
						path: 'crates/mysten-common',
						crateNames: ['mysten-common'],
						children: [
							{
								name: 'src',
								path: 'crates/mysten-common/src',
								children: [
									{
										name: 'rpc_format',
										path: 'crates/mysten-common/src/rpc_format',
										children: []
									},
									{
										name: 'sync',
										path: 'crates/mysten-common/src/sync',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'mysten-metrics',
						path: 'crates/mysten-metrics',
						crateNames: ['mysten-metrics'],
						children: [
							{
								name: 'src',
								path: 'crates/mysten-metrics/src',
								children: [
									{
										name: 'tests',
										path: 'crates/mysten-metrics/src/tests',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'mysten-network',
						path: 'crates/mysten-network',
						crateNames: ['mysten-network'],
						children: [
							{
								name: 'src',
								path: 'crates/mysten-network/src',
								children: [
									{
										name: 'request_log',
										path: 'crates/mysten-network/src/request_log',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'mysten-service',
						path: 'crates/mysten-service',
						crateNames: ['mysten-service'],
						children: [
							{
								name: 'src',
								path: 'crates/mysten-service/src',
								children: []
							},
							{
								name: 'tests',
								path: 'crates/mysten-service/tests',
								children: []
							}
						]
					},
					{
						name: 'mysten-service-boilerplate',
						path: 'crates/mysten-service-boilerplate',
						children: [
							{
								name: 'src',
								path: 'crates/mysten-service-boilerplate/src',
								children: []
							}
						]
					},
					{
						name: 'prometheus-closure-metric',
						path: 'crates/prometheus-closure-metric',
						crateNames: ['prometheus-closure-metric'],
						children: [
							{
								name: 'src',
								path: 'crates/prometheus-closure-metric/src',
								children: []
							},
							{
								name: 'tests',
								path: 'crates/prometheus-closure-metric/tests',
								children: []
							}
						]
					},
					{
						name: 'shared-crypto',
						path: 'crates/shared-crypto',
						crateNames: ['shared-crypto'],
						children: [
							{
								name: 'src',
								path: 'crates/shared-crypto/src',
								children: []
							}
						]
					},
					{
						name: 'simulacrum',
						path: 'crates/simulacrum',
						crateNames: ['simulacrum'],
						children: [
							{
								name: 'src',
								path: 'crates/simulacrum/src',
								children: [
									{
										name: 'store',
										path: 'crates/simulacrum/src/store',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'sui',
						path: 'crates/sui',
						crateNames: ['sui', 'generate-genesis-checkpoint', 'ptb_files_tests', 'shell_tests'],
						children: [
							{
								name: 'src',
								path: 'crates/sui/src',
								children: [
									{
										name: 'client_ptb',
										path: 'crates/sui/src/client_ptb',
										children: [
											{
												name: 'snapshots',
												path: 'crates/sui/src/client_ptb/snapshots',
												children: []
											}
										]
									},
									{
										name: 'displays',
										path: 'crates/sui/src/displays',
										children: []
									},
									{
										name: 'snapshots',
										path: 'crates/sui/src/snapshots',
										children: []
									},
									{
										name: 'unit_tests',
										path: 'crates/sui/src/unit_tests',
										children: [
											{
												name: 'fixtures',
												path: 'crates/sui/src/unit_tests/fixtures',
												children: [
													{
														name: 'upgrade_errors',
														path: 'crates/sui/src/unit_tests/fixtures/upgrade_errors',
														children: [
															{
																name: 'additive_errors_v1',
																path: 'crates/sui/src/unit_tests/fixtures/upgrade_errors/additive_errors_v1',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui/src/unit_tests/fixtures/upgrade_errors/additive_errors_v1/sources',
																		children: []
																	}
																]
															},
															{
																name: 'additive_errors_v2',
																path: 'crates/sui/src/unit_tests/fixtures/upgrade_errors/additive_errors_v2',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui/src/unit_tests/fixtures/upgrade_errors/additive_errors_v2/sources',
																		children: []
																	}
																]
															},
															{
																name: 'address_change_v1',
																path: 'crates/sui/src/unit_tests/fixtures/upgrade_errors/address_change_v1',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui/src/unit_tests/fixtures/upgrade_errors/address_change_v1/sources',
																		children: []
																	}
																]
															},
															{
																name: 'address_change_v2',
																path: 'crates/sui/src/unit_tests/fixtures/upgrade_errors/address_change_v2',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui/src/unit_tests/fixtures/upgrade_errors/address_change_v2/sources',
																		children: []
																	}
																]
															},
															{
																name: 'all_v1',
																path: 'crates/sui/src/unit_tests/fixtures/upgrade_errors/all_v1',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui/src/unit_tests/fixtures/upgrade_errors/all_v1/sources',
																		children: []
																	}
																]
															},
															{
																name: 'all_v2',
																path: 'crates/sui/src/unit_tests/fixtures/upgrade_errors/all_v2',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui/src/unit_tests/fixtures/upgrade_errors/all_v2/sources',
																		children: []
																	}
																]
															},
															{
																name: 'declaration_errors_v1',
																path: 'crates/sui/src/unit_tests/fixtures/upgrade_errors/declaration_errors_v1',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui/src/unit_tests/fixtures/upgrade_errors/declaration_errors_v1/sources',
																		children: []
																	}
																]
															},
															{
																name: 'declaration_errors_v2',
																path: 'crates/sui/src/unit_tests/fixtures/upgrade_errors/declaration_errors_v2',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui/src/unit_tests/fixtures/upgrade_errors/declaration_errors_v2/sources',
																		children: []
																	}
																]
															},
															{
																name: 'deponly_errors_v1',
																path: 'crates/sui/src/unit_tests/fixtures/upgrade_errors/deponly_errors_v1',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui/src/unit_tests/fixtures/upgrade_errors/deponly_errors_v1/sources',
																		children: []
																	}
																]
															},
															{
																name: 'deponly_errors_v2',
																path: 'crates/sui/src/unit_tests/fixtures/upgrade_errors/deponly_errors_v2',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui/src/unit_tests/fixtures/upgrade_errors/deponly_errors_v2/sources',
																		children: []
																	}
																]
															},
															{
																name: 'entry_linking_v1',
																path: 'crates/sui/src/unit_tests/fixtures/upgrade_errors/entry_linking_v1',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui/src/unit_tests/fixtures/upgrade_errors/entry_linking_v1/sources',
																		children: []
																	}
																]
															},
															{
																name: 'entry_linking_v2',
																path: 'crates/sui/src/unit_tests/fixtures/upgrade_errors/entry_linking_v2',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui/src/unit_tests/fixtures/upgrade_errors/entry_linking_v2/sources',
																		children: []
																	}
																]
															},
															{
																name: 'enum_errors_v1',
																path: 'crates/sui/src/unit_tests/fixtures/upgrade_errors/enum_errors_v1',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui/src/unit_tests/fixtures/upgrade_errors/enum_errors_v1/sources',
																		children: []
																	}
																]
															},
															{
																name: 'enum_errors_v2',
																path: 'crates/sui/src/unit_tests/fixtures/upgrade_errors/enum_errors_v2',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui/src/unit_tests/fixtures/upgrade_errors/enum_errors_v2/sources',
																		children: []
																	}
																]
															},
															{
																name: 'friend_linking_v1',
																path: 'crates/sui/src/unit_tests/fixtures/upgrade_errors/friend_linking_v1',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui/src/unit_tests/fixtures/upgrade_errors/friend_linking_v1/sources',
																		children: []
																	}
																]
															},
															{
																name: 'friend_linking_v2',
																path: 'crates/sui/src/unit_tests/fixtures/upgrade_errors/friend_linking_v2',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui/src/unit_tests/fixtures/upgrade_errors/friend_linking_v2/sources',
																		children: []
																	}
																]
															},
															{
																name: 'function_errors_v1',
																path: 'crates/sui/src/unit_tests/fixtures/upgrade_errors/function_errors_v1',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui/src/unit_tests/fixtures/upgrade_errors/function_errors_v1/sources',
																		children: []
																	}
																]
															},
															{
																name: 'function_errors_v2',
																path: 'crates/sui/src/unit_tests/fixtures/upgrade_errors/function_errors_v2',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui/src/unit_tests/fixtures/upgrade_errors/function_errors_v2/sources',
																		children: []
																	}
																]
															},
															{
																name: 'missing_module_toml',
																path: 'crates/sui/src/unit_tests/fixtures/upgrade_errors/missing_module_toml',
																children: [
																	{
																		name: 'addresses_first',
																		path: 'crates/sui/src/unit_tests/fixtures/upgrade_errors/missing_module_toml/addresses_first',
																		children: []
																	},
																	{
																		name: 'emoji',
																		path: 'crates/sui/src/unit_tests/fixtures/upgrade_errors/missing_module_toml/emoji',
																		children: []
																	},
																	{
																		name: 'empty',
																		path: 'crates/sui/src/unit_tests/fixtures/upgrade_errors/missing_module_toml/empty',
																		children: []
																	},
																	{
																		name: 'package_no_name',
																		path: 'crates/sui/src/unit_tests/fixtures/upgrade_errors/missing_module_toml/package_no_name',
																		children: []
																	},
																	{
																		name: 'starts_second_line',
																		path: 'crates/sui/src/unit_tests/fixtures/upgrade_errors/missing_module_toml/starts_second_line',
																		children: []
																	},
																	{
																		name: 'whitespace',
																		path: 'crates/sui/src/unit_tests/fixtures/upgrade_errors/missing_module_toml/whitespace',
																		children: []
																	}
																]
															},
															{
																name: 'struct_errors_v1',
																path: 'crates/sui/src/unit_tests/fixtures/upgrade_errors/struct_errors_v1',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui/src/unit_tests/fixtures/upgrade_errors/struct_errors_v1/sources',
																		children: []
																	}
																]
															},
															{
																name: 'struct_errors_v2',
																path: 'crates/sui/src/unit_tests/fixtures/upgrade_errors/struct_errors_v2',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui/src/unit_tests/fixtures/upgrade_errors/struct_errors_v2/sources',
																		children: []
																	}
																]
															},
															{
																name: 'type_param_errors_v1',
																path: 'crates/sui/src/unit_tests/fixtures/upgrade_errors/type_param_errors_v1',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui/src/unit_tests/fixtures/upgrade_errors/type_param_errors_v1/sources',
																		children: []
																	}
																]
															},
															{
																name: 'type_param_errors_v2',
																path: 'crates/sui/src/unit_tests/fixtures/upgrade_errors/type_param_errors_v2',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui/src/unit_tests/fixtures/upgrade_errors/type_param_errors_v2/sources',
																		children: []
																	}
																]
															}
														]
													}
												]
											},
											{
												name: 'snapshots',
												path: 'crates/sui/src/unit_tests/snapshots',
												children: []
											}
										]
									},
									{
										name: 'upgrade_compatibility',
										path: 'crates/sui/src/upgrade_compatibility',
										children: []
									}
								]
							},
							{
								name: 'tests',
								path: 'crates/sui/tests',
								children: [
									{
										name: 'data',
										path: 'crates/sui/tests/data',
										children: [
											{
												name: 'clever_errors',
												path: 'crates/sui/tests/data/clever_errors',
												children: [
													{
														name: 'sources',
														path: 'crates/sui/tests/data/clever_errors/sources',
														children: []
													}
												]
											},
											{
												name: 'dummy_module_publish_with_unpublished_dependency',
												path: 'crates/sui/tests/data/dummy_module_publish_with_unpublished_dependency',
												children: [
													{
														name: 'sources',
														path: 'crates/sui/tests/data/dummy_module_publish_with_unpublished_dependency/sources',
														children: []
													}
												]
											},
											{
												name: 'dummy_module_unpublished_dependency',
												path: 'crates/sui/tests/data/dummy_module_unpublished_dependency',
												children: [
													{
														name: 'sources',
														path: 'crates/sui/tests/data/dummy_module_unpublished_dependency/sources',
														children: []
													}
												]
											},
											{
												name: 'dummy_modules_publish',
												path: 'crates/sui/tests/data/dummy_modules_publish',
												children: [
													{
														name: 'sources',
														path: 'crates/sui/tests/data/dummy_modules_publish/sources',
														children: []
													}
												]
											},
											{
												name: 'dummy_modules_upgrade',
												path: 'crates/sui/tests/data/dummy_modules_upgrade',
												children: [
													{
														name: 'sources',
														path: 'crates/sui/tests/data/dummy_modules_upgrade/sources',
														children: []
													}
												]
											},
											{
												name: 'empty',
												path: 'crates/sui/tests/data/empty',
												children: [
													{
														name: 'sources',
														path: 'crates/sui/tests/data/empty/sources',
														children: []
													}
												]
											},
											{
												name: 'module_dependency_invalid',
												path: 'crates/sui/tests/data/module_dependency_invalid',
												children: [
													{
														name: 'sources',
														path: 'crates/sui/tests/data/module_dependency_invalid/sources',
														children: []
													}
												]
											},
											{
												name: 'module_dependency_nonexistent',
												path: 'crates/sui/tests/data/module_dependency_nonexistent',
												children: [
													{
														name: 'sources',
														path: 'crates/sui/tests/data/module_dependency_nonexistent/sources',
														children: []
													}
												]
											},
											{
												name: 'module_dependency_unpublished',
												path: 'crates/sui/tests/data/module_dependency_unpublished',
												children: [
													{
														name: 'sources',
														path: 'crates/sui/tests/data/module_dependency_unpublished/sources',
														children: []
													}
												]
											},
											{
												name: 'module_publish_failure_invalid',
												path: 'crates/sui/tests/data/module_publish_failure_invalid',
												children: [
													{
														name: 'sources',
														path: 'crates/sui/tests/data/module_publish_failure_invalid/sources',
														children: []
													}
												]
											},
											{
												name: 'module_publish_with_nonexistent_dependency',
												path: 'crates/sui/tests/data/module_publish_with_nonexistent_dependency',
												children: [
													{
														name: 'sources',
														path: 'crates/sui/tests/data/module_publish_with_nonexistent_dependency/sources',
														children: []
													}
												]
											},
											{
												name: 'module_publish_with_unpublished_dependency',
												path: 'crates/sui/tests/data/module_publish_with_unpublished_dependency',
												children: [
													{
														name: 'sources',
														path: 'crates/sui/tests/data/module_publish_with_unpublished_dependency/sources',
														children: []
													}
												]
											},
											{
												name: 'move_call_args_linter',
												path: 'crates/sui/tests/data/move_call_args_linter',
												children: [
													{
														name: 'sources',
														path: 'crates/sui/tests/data/move_call_args_linter/sources',
														children: []
													}
												]
											},
											{
												name: 'pkg_mgmt_modules_publish',
												path: 'crates/sui/tests/data/pkg_mgmt_modules_publish',
												children: [
													{
														name: 'sources',
														path: 'crates/sui/tests/data/pkg_mgmt_modules_publish/sources',
														children: []
													}
												]
											},
											{
												name: 'ptb_complex_args_test_functions',
												path: 'crates/sui/tests/data/ptb_complex_args_test_functions',
												children: [
													{
														name: 'sources',
														path: 'crates/sui/tests/data/ptb_complex_args_test_functions/sources',
														children: []
													}
												]
											},
											{
												name: 'ptb_publish',
												path: 'crates/sui/tests/data/ptb_publish',
												children: [
													{
														name: 'sources',
														path: 'crates/sui/tests/data/ptb_publish/sources',
														children: []
													}
												]
											},
											{
												name: 'sod',
												path: 'crates/sui/tests/data/sod',
												children: [
													{
														name: 'sources',
														path: 'crates/sui/tests/data/sod/sources',
														children: []
													}
												]
											},
											{
												name: 'tree_shaking',
												path: 'crates/sui/tests/data/tree_shaking',
												children: [
													{
														name: 'A',
														path: 'crates/sui/tests/data/tree_shaking/A',
														children: [
															{
																name: 'sources',
																path: 'crates/sui/tests/data/tree_shaking/A/sources',
																children: []
															}
														]
													},
													{
														name: 'A_ALT',
														path: 'crates/sui/tests/data/tree_shaking/A_ALT',
														children: [
															{
																name: 'sources',
																path: 'crates/sui/tests/data/tree_shaking/A_ALT/sources',
																children: []
															}
														]
													},
													{
														name: 'A_v1',
														path: 'crates/sui/tests/data/tree_shaking/A_v1',
														children: [
															{
																name: 'sources',
																path: 'crates/sui/tests/data/tree_shaking/A_v1/sources',
																children: []
															}
														]
													},
													{
														name: 'A_v2',
														path: 'crates/sui/tests/data/tree_shaking/A_v2',
														children: [
															{
																name: 'sources',
																path: 'crates/sui/tests/data/tree_shaking/A_v2/sources',
																children: []
															}
														]
													},
													{
														name: 'B_A',
														path: 'crates/sui/tests/data/tree_shaking/B_A',
														children: [
															{
																name: 'sources',
																path: 'crates/sui/tests/data/tree_shaking/B_A/sources',
																children: []
															}
														]
													},
													{
														name: 'B_A1',
														path: 'crates/sui/tests/data/tree_shaking/B_A1',
														children: [
															{
																name: 'sources',
																path: 'crates/sui/tests/data/tree_shaking/B_A1/sources',
																children: []
															}
														]
													},
													{
														name: 'C_B',
														path: 'crates/sui/tests/data/tree_shaking/C_B',
														children: [
															{
																name: 'sources',
																path: 'crates/sui/tests/data/tree_shaking/C_B/sources',
																children: []
															}
														]
													},
													{
														name: 'C_B_A',
														path: 'crates/sui/tests/data/tree_shaking/C_B_A',
														children: [
															{
																name: 'sources',
																path: 'crates/sui/tests/data/tree_shaking/C_B_A/sources',
																children: []
															}
														]
													},
													{
														name: 'D_A',
														path: 'crates/sui/tests/data/tree_shaking/D_A',
														children: [
															{
																name: 'sources',
																path: 'crates/sui/tests/data/tree_shaking/D_A/sources',
																children: []
															}
														]
													},
													{
														name: 'D_A_v1',
														path: 'crates/sui/tests/data/tree_shaking/D_A_v1',
														children: [
															{
																name: 'sources',
																path: 'crates/sui/tests/data/tree_shaking/D_A_v1/sources',
																children: []
															}
														]
													},
													{
														name: 'DuplicateDirect',
														path: 'crates/sui/tests/data/tree_shaking/DuplicateDirect',
														children: [
															{
																name: 'sources',
																path: 'crates/sui/tests/data/tree_shaking/DuplicateDirect/sources',
																children: []
															}
														]
													},
													{
														name: 'DuplicateSingle',
														path: 'crates/sui/tests/data/tree_shaking/DuplicateSingle',
														children: [
															{
																name: 'sources',
																path: 'crates/sui/tests/data/tree_shaking/DuplicateSingle/sources',
																children: []
															}
														]
													},
													{
														name: 'E',
														path: 'crates/sui/tests/data/tree_shaking/E',
														children: [
															{
																name: 'sources',
																path: 'crates/sui/tests/data/tree_shaking/E/sources',
																children: []
															}
														]
													},
													{
														name: 'E_A_v1',
														path: 'crates/sui/tests/data/tree_shaking/E_A_v1',
														children: [
															{
																name: 'sources',
																path: 'crates/sui/tests/data/tree_shaking/E_A_v1/sources',
																children: []
															}
														]
													},
													{
														name: 'F',
														path: 'crates/sui/tests/data/tree_shaking/F',
														children: [
															{
																name: 'sources',
																path: 'crates/sui/tests/data/tree_shaking/F/sources',
																children: []
															}
														]
													},
													{
														name: 'G',
														path: 'crates/sui/tests/data/tree_shaking/G',
														children: [
															{
																name: 'sources',
																path: 'crates/sui/tests/data/tree_shaking/G/sources',
																children: []
															}
														]
													},
													{
														name: 'H',
														path: 'crates/sui/tests/data/tree_shaking/H',
														children: [
															{
																name: 'sources',
																path: 'crates/sui/tests/data/tree_shaking/H/sources',
																children: []
															}
														]
													},
													{
														name: 'I',
														path: 'crates/sui/tests/data/tree_shaking/I',
														children: [
															{
																name: 'sources',
																path: 'crates/sui/tests/data/tree_shaking/I/sources',
																children: []
															}
														]
													},
													{
														name: 'J',
														path: 'crates/sui/tests/data/tree_shaking/J',
														children: [
															{
																name: 'sources',
																path: 'crates/sui/tests/data/tree_shaking/J/sources',
																children: []
															}
														]
													},
													{
														name: 'K',
														path: 'crates/sui/tests/data/tree_shaking/K',
														children: [
															{
																name: 'sources',
																path: 'crates/sui/tests/data/tree_shaking/K/sources',
																children: []
															}
														]
													},
													{
														name: 'K_v2',
														path: 'crates/sui/tests/data/tree_shaking/K_v2',
														children: [
															{
																name: 'sources',
																path: 'crates/sui/tests/data/tree_shaking/K_v2/sources',
																children: []
															}
														]
													},
													{
														name: 'L',
														path: 'crates/sui/tests/data/tree_shaking/L',
														children: [
															{
																name: 'sources',
																path: 'crates/sui/tests/data/tree_shaking/L/sources',
																children: []
															}
														]
													},
													{
														name: 'M',
														path: 'crates/sui/tests/data/tree_shaking/M',
														children: [
															{
																name: 'sources',
																path: 'crates/sui/tests/data/tree_shaking/M/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'tto',
												path: 'crates/sui/tests/data/tto',
												children: [
													{
														name: 'sources',
														path: 'crates/sui/tests/data/tto/sources',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'ptb_files',
										path: 'crates/sui/tests/ptb_files',
										children: [
											{
												name: 'assign',
												path: 'crates/sui/tests/ptb_files/assign',
												children: []
											},
											{
												name: 'comments',
												path: 'crates/sui/tests/ptb_files/comments',
												children: []
											},
											{
												name: 'gas',
												path: 'crates/sui/tests/ptb_files/gas',
												children: []
											},
											{
												name: 'inferrence',
												path: 'crates/sui/tests/ptb_files/inferrence',
												children: []
											},
											{
												name: 'make_move_vec',
												path: 'crates/sui/tests/ptb_files/make_move_vec',
												children: []
											},
											{
												name: 'merge_coins',
												path: 'crates/sui/tests/ptb_files/merge_coins',
												children: []
											},
											{
												name: 'move_call',
												path: 'crates/sui/tests/ptb_files/move_call',
												children: []
											},
											{
												name: 'parsing',
												path: 'crates/sui/tests/ptb_files/parsing',
												children: []
											},
											{
												name: 'publish',
												path: 'crates/sui/tests/ptb_files/publish',
												children: []
											},
											{
												name: 'resolution',
												path: 'crates/sui/tests/ptb_files/resolution',
												children: []
											},
											{
												name: 'sender',
												path: 'crates/sui/tests/ptb_files/sender',
												children: []
											},
											{
												name: 'split_coins',
												path: 'crates/sui/tests/ptb_files/split_coins',
												children: []
											},
											{
												name: 'transfer_objects',
												path: 'crates/sui/tests/ptb_files/transfer_objects',
												children: []
											},
											{
												name: 'withdrawal',
												path: 'crates/sui/tests/ptb_files/withdrawal',
												children: []
											}
										]
									},
									{
										name: 'shell_tests',
										path: 'crates/sui/tests/shell_tests',
										children: [
											{
												name: 'cache_package',
												path: 'crates/sui/tests/shell_tests/cache_package',
												children: [
													{
														name: 'a',
														path: 'crates/sui/tests/shell_tests/cache_package/a',
														children: []
													}
												]
											},
											{
												name: 'default_config',
												path: 'crates/sui/tests/shell_tests/default_config',
												children: []
											},
											{
												name: 'dont_repin',
												path: 'crates/sui/tests/shell_tests/dont_repin',
												children: [
													{
														name: 'another_dep',
														path: 'crates/sui/tests/shell_tests/dont_repin/another_dep',
														children: []
													},
													{
														name: 'locked_dep_path',
														path: 'crates/sui/tests/shell_tests/dont_repin/locked_dep_path',
														children: []
													}
												]
											},
											{
												name: 'dummy',
												path: 'crates/sui/tests/shell_tests/dummy',
												children: [
													{
														name: 'data',
														path: 'crates/sui/tests/shell_tests/dummy/data',
														children: []
													}
												]
											},
											{
												name: 'dvx-953',
												path: 'crates/sui/tests/shell_tests/dvx-953',
												children: [
													{
														name: 'A',
														path: 'crates/sui/tests/shell_tests/dvx-953/A',
														children: [
															{
																name: 'sources',
																path: 'crates/sui/tests/shell_tests/dvx-953/A/sources',
																children: []
															}
														]
													},
													{
														name: 'B',
														path: 'crates/sui/tests/shell_tests/dvx-953/B',
														children: [
															{
																name: 'sources',
																path: 'crates/sui/tests/shell_tests/dvx-953/B/sources',
																children: []
															}
														]
													},
													{
														name: 'C',
														path: 'crates/sui/tests/shell_tests/dvx-953/C',
														children: [
															{
																name: 'sources',
																path: 'crates/sui/tests/shell_tests/dvx-953/C/sources',
																children: []
															}
														]
													},
													{
														name: 'D',
														path: 'crates/sui/tests/shell_tests/dvx-953/D',
														children: [
															{
																name: 'sources',
																path: 'crates/sui/tests/shell_tests/dvx-953/D/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'env_error',
												path: 'crates/sui/tests/shell_tests/env_error',
												children: []
											},
											{
												name: 'env_overrides',
												path: 'crates/sui/tests/shell_tests/env_overrides',
												children: []
											},
											{
												name: 'ephemeral_dump',
												path: 'crates/sui/tests/shell_tests/ephemeral_dump',
												children: [
													{
														name: 'dep_pkg',
														path: 'crates/sui/tests/shell_tests/ephemeral_dump/dep_pkg',
														children: [
															{
																name: 'sources',
																path: 'crates/sui/tests/shell_tests/ephemeral_dump/dep_pkg/sources',
																children: []
															}
														]
													},
													{
														name: 'main_pkg',
														path: 'crates/sui/tests/shell_tests/ephemeral_dump/main_pkg',
														children: [
															{
																name: 'sources',
																path: 'crates/sui/tests/shell_tests/ephemeral_dump/main_pkg/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'explicit_implicits',
												path: 'crates/sui/tests/shell_tests/explicit_implicits',
												children: [
													{
														name: 'legacy_can_use_legacy',
														path: 'crates/sui/tests/shell_tests/explicit_implicits/legacy_can_use_legacy',
														children: []
													},
													{
														name: 'modern_depending_on_legacy',
														path: 'crates/sui/tests/shell_tests/explicit_implicits/modern_depending_on_legacy',
														children: []
													},
													{
														name: 'modern_using_legacy_name',
														path: 'crates/sui/tests/shell_tests/explicit_implicits/modern_using_legacy_name',
														children: []
													},
													{
														name: 'modern_using_legacy_name_as_replacement',
														path: 'crates/sui/tests/shell_tests/explicit_implicits/modern_using_legacy_name_as_replacement',
														children: []
													}
												]
											},
											{
												name: 'external_keys_bootstrap',
												path: 'crates/sui/tests/shell_tests/external_keys_bootstrap',
												children: []
											},
											{
												name: 'find_env',
												path: 'crates/sui/tests/shell_tests/find_env',
												children: [
													{
														name: 'configs',
														path: 'crates/sui/tests/shell_tests/find_env/configs',
														children: []
													}
												]
											},
											{
												name: 'git',
												path: 'crates/sui/tests/shell_tests/git',
												children: [
													{
														name: 'a',
														path: 'crates/sui/tests/shell_tests/git/a',
														children: []
													}
												]
											},
											{
												name: 'implicits',
												path: 'crates/sui/tests/shell_tests/implicits',
												children: [
													{
														name: 'example',
														path: 'crates/sui/tests/shell_tests/implicits/example',
														children: [
															{
																name: 'sources',
																path: 'crates/sui/tests/shell_tests/implicits/example/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'linter',
												path: 'crates/sui/tests/shell_tests/linter',
												children: [
													{
														name: 'example',
														path: 'crates/sui/tests/shell_tests/linter/example',
														children: [
															{
																name: 'sources',
																path: 'crates/sui/tests/shell_tests/linter/example/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'lockfile',
												path: 'crates/sui/tests/shell_tests/lockfile',
												children: [
													{
														name: 'a',
														path: 'crates/sui/tests/shell_tests/lockfile/a',
														children: []
													}
												]
											},
											{
												name: 'rename_same_package_and_module',
												path: 'crates/sui/tests/shell_tests/rename_same_package_and_module',
												children: [
													{
														name: 'math_a',
														path: 'crates/sui/tests/shell_tests/rename_same_package_and_module/math_a',
														children: [
															{
																name: 'sources',
																path: 'crates/sui/tests/shell_tests/rename_same_package_and_module/math_a/sources',
																children: []
															}
														]
													},
													{
														name: 'math_b',
														path: 'crates/sui/tests/shell_tests/rename_same_package_and_module/math_b',
														children: [
															{
																name: 'sources',
																path: 'crates/sui/tests/shell_tests/rename_same_package_and_module/math_b/sources',
																children: []
															}
														]
													},
													{
														name: 'use_math',
														path: 'crates/sui/tests/shell_tests/rename_same_package_and_module/use_math',
														children: [
															{
																name: 'sources',
																path: 'crates/sui/tests/shell_tests/rename_same_package_and_module/use_math/sources',
																children: []
															},
															{
																name: 'tests',
																path: 'crates/sui/tests/shell_tests/rename_same_package_and_module/use_math/tests',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'sui_move_format_tests',
												path: 'crates/sui/tests/shell_tests/sui_move_format_tests',
												children: [
													{
														name: 'check_clean',
														path: 'crates/sui/tests/shell_tests/sui_move_format_tests/check_clean',
														children: [
															{
																name: 'stubs',
																path: 'crates/sui/tests/shell_tests/sui_move_format_tests/check_clean/stubs',
																children: []
															}
														]
													},
													{
														name: 'check_dirty',
														path: 'crates/sui/tests/shell_tests/sui_move_format_tests/check_dirty',
														children: [
															{
																name: 'stubs',
																path: 'crates/sui/tests/shell_tests/sui_move_format_tests/check_dirty/stubs',
																children: []
															}
														]
													},
													{
														name: 'help',
														path: 'crates/sui/tests/shell_tests/sui_move_format_tests/help',
														children: [
															{
																name: 'stubs',
																path: 'crates/sui/tests/shell_tests/sui_move_format_tests/help/stubs',
																children: []
															}
														]
													},
													{
														name: 'missing_tool_no_npm',
														path: 'crates/sui/tests/shell_tests/sui_move_format_tests/missing_tool_no_npm',
														children: []
													},
													{
														name: 'missing_tool_npm_present_no_tty',
														path: 'crates/sui/tests/shell_tests/sui_move_format_tests/missing_tool_npm_present_no_tty',
														children: [
															{
																name: 'stubs',
																path: 'crates/sui/tests/shell_tests/sui_move_format_tests/missing_tool_npm_present_no_tty/stubs',
																children: []
															}
														]
													},
													{
														name: 'passthrough',
														path: 'crates/sui/tests/shell_tests/sui_move_format_tests/passthrough',
														children: [
															{
																name: 'stubs',
																path: 'crates/sui/tests/shell_tests/sui_move_format_tests/passthrough/stubs',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'sui_move_lint',
												path: 'crates/sui/tests/shell_tests/sui_move_lint',
												children: [
													{
														name: 'example',
														path: 'crates/sui/tests/shell_tests/sui_move_lint/example',
														children: [
															{
																name: 'sources',
																path: 'crates/sui/tests/shell_tests/sui_move_lint/example/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'sui_move_new_tests',
												path: 'crates/sui/tests/shell_tests/sui_move_new_tests',
												children: []
											},
											{
												name: 'summaries',
												path: 'crates/sui/tests/shell_tests/summaries',
												children: [
													{
														name: 'data',
														path: 'crates/sui/tests/shell_tests/summaries/data',
														children: [
															{
																name: 'move_package',
																path: 'crates/sui/tests/shell_tests/summaries/data/move_package',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui/tests/shell_tests/summaries/data/move_package/sources',
																		children: []
																	}
																]
															},
															{
																name: 'overlapping_summaries',
																path: 'crates/sui/tests/shell_tests/summaries/data/overlapping_summaries',
																children: [
																	{
																		name: 'child_pkg',
																		path: 'crates/sui/tests/shell_tests/summaries/data/overlapping_summaries/child_pkg',
																		children: [
																			{
																				name: 'sources',
																				path: 'crates/sui/tests/shell_tests/summaries/data/overlapping_summaries/child_pkg/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'other_child',
																		path: 'crates/sui/tests/shell_tests/summaries/data/overlapping_summaries/other_child',
																		children: [
																			{
																				name: 'sources',
																				path: 'crates/sui/tests/shell_tests/summaries/data/overlapping_summaries/other_child/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'sources',
																		path: 'crates/sui/tests/shell_tests/summaries/data/overlapping_summaries/sources',
																		children: []
																	}
																]
															},
															{
																name: 'pkg_with_hardcoded_addr',
																path: 'crates/sui/tests/shell_tests/summaries/data/pkg_with_hardcoded_addr',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui/tests/shell_tests/summaries/data/pkg_with_hardcoded_addr/sources',
																		children: []
																	}
																]
															}
														]
													}
												]
											},
											{
												name: 'with_network',
												path: 'crates/sui/tests/shell_tests/with_network',
												children: [
													{
														name: 'chain_id_caching',
														path: 'crates/sui/tests/shell_tests/with_network/chain_id_caching',
														children: []
													},
													{
														name: 'dump_with_published',
														path: 'crates/sui/tests/shell_tests/with_network/dump_with_published',
														children: [
															{
																name: 'dep_pkg',
																path: 'crates/sui/tests/shell_tests/with_network/dump_with_published/dep_pkg',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui/tests/shell_tests/with_network/dump_with_published/dep_pkg/sources',
																		children: []
																	}
																]
															},
															{
																name: 'main_pkg',
																path: 'crates/sui/tests/shell_tests/with_network/dump_with_published/main_pkg',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui/tests/shell_tests/with_network/dump_with_published/main_pkg/sources',
																		children: []
																	}
																]
															}
														]
													},
													{
														name: 'ephemeral',
														path: 'crates/sui/tests/shell_tests/with_network/ephemeral',
														children: [
															{
																name: 'a',
																path: 'crates/sui/tests/shell_tests/with_network/ephemeral/a',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui/tests/shell_tests/with_network/ephemeral/a/sources',
																		children: []
																	}
																]
															},
															{
																name: 'b',
																path: 'crates/sui/tests/shell_tests/with_network/ephemeral/b',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui/tests/shell_tests/with_network/ephemeral/b/sources',
																		children: []
																	}
																]
															},
															{
																name: 'c',
																path: 'crates/sui/tests/shell_tests/with_network/ephemeral/c',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui/tests/shell_tests/with_network/ephemeral/c/sources',
																		children: []
																	}
																]
															},
															{
																name: 'd',
																path: 'crates/sui/tests/shell_tests/with_network/ephemeral/d',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui/tests/shell_tests/with_network/ephemeral/d/sources',
																		children: []
																	}
																]
															},
															{
																name: 'e',
																path: 'crates/sui/tests/shell_tests/with_network/ephemeral/e',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui/tests/shell_tests/with_network/ephemeral/e/sources',
																		children: []
																	}
																]
															}
														]
													},
													{
														name: 'legacy',
														path: 'crates/sui/tests/shell_tests/with_network/legacy',
														children: [
															{
																name: 'legacy',
																path: 'crates/sui/tests/shell_tests/with_network/legacy/legacy',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui/tests/shell_tests/with_network/legacy/legacy/sources',
																		children: []
																	}
																]
															},
															{
																name: 'legacy_dep',
																path: 'crates/sui/tests/shell_tests/with_network/legacy/legacy_dep',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui/tests/shell_tests/with_network/legacy/legacy_dep/sources',
																		children: []
																	}
																]
															},
															{
																name: 'legacy_depends_on_modern',
																path: 'crates/sui/tests/shell_tests/with_network/legacy/legacy_depends_on_modern',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui/tests/shell_tests/with_network/legacy/legacy_depends_on_modern/sources',
																		children: []
																	}
																]
															},
															{
																name: 'modern',
																path: 'crates/sui/tests/shell_tests/with_network/legacy/modern',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui/tests/shell_tests/with_network/legacy/modern/sources',
																		children: []
																	}
																]
															}
														]
													},
													{
														name: 'ptb_publish',
														path: 'crates/sui/tests/shell_tests/with_network/ptb_publish',
														children: [
															{
																name: 'test_pkg',
																path: 'crates/sui/tests/shell_tests/with_network/ptb_publish/test_pkg',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui/tests/shell_tests/with_network/ptb_publish/test_pkg/sources',
																		children: []
																	}
																]
															}
														]
													},
													{
														name: 'publish_upgrade',
														path: 'crates/sui/tests/shell_tests/with_network/publish_upgrade',
														children: [
															{
																name: 'a',
																path: 'crates/sui/tests/shell_tests/with_network/publish_upgrade/a',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui/tests/shell_tests/with_network/publish_upgrade/a/sources',
																		children: []
																	}
																]
															},
															{
																name: 'b',
																path: 'crates/sui/tests/shell_tests/with_network/publish_upgrade/b',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui/tests/shell_tests/with_network/publish_upgrade/b/sources',
																		children: []
																	}
																]
															},
															{
																name: 'c',
																path: 'crates/sui/tests/shell_tests/with_network/publish_upgrade/c',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui/tests/shell_tests/with_network/publish_upgrade/c/sources',
																		children: []
																	}
																]
															},
															{
																name: 'd',
																path: 'crates/sui/tests/shell_tests/with_network/publish_upgrade/d',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui/tests/shell_tests/with_network/publish_upgrade/d/sources',
																		children: []
																	}
																]
															},
															{
																name: 'e',
																path: 'crates/sui/tests/shell_tests/with_network/publish_upgrade/e',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui/tests/shell_tests/with_network/publish_upgrade/e/sources',
																		children: []
																	}
																]
															}
														]
													},
													{
														name: 'publish_with_flags',
														path: 'crates/sui/tests/shell_tests/with_network/publish_with_flags',
														children: [
															{
																name: 'test_pkg',
																path: 'crates/sui/tests/shell_tests/with_network/publish_with_flags/test_pkg',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui/tests/shell_tests/with_network/publish_with_flags/test_pkg/sources',
																		children: []
																	}
																]
															}
														]
													},
													{
														name: 'summaries',
														path: 'crates/sui/tests/shell_tests/with_network/summaries',
														children: []
													},
													{
														name: 'with_unpublished_deps',
														path: 'crates/sui/tests/shell_tests/with_network/with_unpublished_deps',
														children: [
															{
																name: 'a',
																path: 'crates/sui/tests/shell_tests/with_network/with_unpublished_deps/a',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui/tests/shell_tests/with_network/with_unpublished_deps/a/sources',
																		children: []
																	}
																]
															},
															{
																name: 'b',
																path: 'crates/sui/tests/shell_tests/with_network/with_unpublished_deps/b',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui/tests/shell_tests/with_network/with_unpublished_deps/b/sources',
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
										name: 'snapshots',
										path: 'crates/sui/tests/snapshots',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'sui-adapter-transactional-tests',
						path: 'crates/sui-adapter-transactional-tests',
						crateNames: ['sui-adapter-transactional-tests', 'tests'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-adapter-transactional-tests/src',
								children: []
							},
							{
								name: 'tests',
								path: 'crates/sui-adapter-transactional-tests/tests',
								children: [
									{
										name: 'address_balances',
										path: 'crates/sui-adapter-transactional-tests/tests/address_balances',
										children: []
									},
									{
										name: 'allowances',
										path: 'crates/sui-adapter-transactional-tests/tests/allowances',
										children: []
									},
									{
										name: 'call',
										path: 'crates/sui-adapter-transactional-tests/tests/call',
										children: []
									},
									{
										name: 'checkpoint',
										path: 'crates/sui-adapter-transactional-tests/tests/checkpoint',
										children: []
									},
									{
										name: 'child_count',
										path: 'crates/sui-adapter-transactional-tests/tests/child_count',
										children: []
									},
									{
										name: 'children',
										path: 'crates/sui-adapter-transactional-tests/tests/children',
										children: []
									},
									{
										name: 'clock',
										path: 'crates/sui-adapter-transactional-tests/tests/clock',
										children: []
									},
									{
										name: 'coin_regulation',
										path: 'crates/sui-adapter-transactional-tests/tests/coin_regulation',
										children: []
									},
									{
										name: 'deny_list_v1',
										path: 'crates/sui-adapter-transactional-tests/tests/deny_list_v1',
										children: []
									},
									{
										name: 'deny_list_v2',
										path: 'crates/sui-adapter-transactional-tests/tests/deny_list_v2',
										children: []
									},
									{
										name: 'derived_objects',
										path: 'crates/sui-adapter-transactional-tests/tests/derived_objects',
										children: []
									},
									{
										name: 'dev_inspect',
										path: 'crates/sui-adapter-transactional-tests/tests/dev_inspect',
										children: []
									},
									{
										name: 'dry_run',
										path: 'crates/sui-adapter-transactional-tests/tests/dry_run',
										children: []
									},
									{
										name: 'dynamic_fields',
										path: 'crates/sui-adapter-transactional-tests/tests/dynamic_fields',
										children: []
									},
									{
										name: 'entry_points',
										path: 'crates/sui-adapter-transactional-tests/tests/entry_points',
										children: []
									},
									{
										name: 'enums',
										path: 'crates/sui-adapter-transactional-tests/tests/enums',
										children: []
									},
									{
										name: 'epoch',
										path: 'crates/sui-adapter-transactional-tests/tests/epoch',
										children: []
									},
									{
										name: 'event_streams',
										path: 'crates/sui-adapter-transactional-tests/tests/event_streams',
										children: []
									},
									{
										name: 'gas_surplus',
										path: 'crates/sui-adapter-transactional-tests/tests/gas_surplus',
										children: []
									},
									{
										name: 'gasless',
										path: 'crates/sui-adapter-transactional-tests/tests/gasless',
										children: []
									},
									{
										name: 'init',
										path: 'crates/sui-adapter-transactional-tests/tests/init',
										children: []
									},
									{
										name: 'internal',
										path: 'crates/sui-adapter-transactional-tests/tests/internal',
										children: []
									},
									{
										name: 'mutable_system_object_charge',
										path: 'crates/sui-adapter-transactional-tests/tests/mutable_system_object_charge',
										children: []
									},
									{
										name: 'mvcc',
										path: 'crates/sui-adapter-transactional-tests/tests/mvcc',
										children: [
											{
												name: 'v0',
												path: 'crates/sui-adapter-transactional-tests/tests/mvcc/v0',
												children: []
											}
										]
									},
									{
										name: 'party',
										path: 'crates/sui-adapter-transactional-tests/tests/party',
										children: []
									},
									{
										name: 'programmable',
										path: 'crates/sui-adapter-transactional-tests/tests/programmable',
										children: [
											{
												name: 'references',
												path: 'crates/sui-adapter-transactional-tests/tests/programmable/references',
												children: []
											}
										]
									},
									{
										name: 'programmable_transaction_examples',
										path: 'crates/sui-adapter-transactional-tests/tests/programmable_transaction_examples',
										children: []
									},
									{
										name: 'publish',
										path: 'crates/sui-adapter-transactional-tests/tests/publish',
										children: []
									},
									{
										name: 'publish_charge',
										path: 'crates/sui-adapter-transactional-tests/tests/publish_charge',
										children: []
									},
									{
										name: 'random',
										path: 'crates/sui-adapter-transactional-tests/tests/random',
										children: []
									},
									{
										name: 'rangeproofs',
										path: 'crates/sui-adapter-transactional-tests/tests/rangeproofs',
										children: []
									},
									{
										name: 'receive_object',
										path: 'crates/sui-adapter-transactional-tests/tests/receive_object',
										children: [
											{
												name: 'shared_parent',
												path: 'crates/sui-adapter-transactional-tests/tests/receive_object/shared_parent',
												children: []
											}
										]
									},
									{
										name: 'runtime_behavior',
										path: 'crates/sui-adapter-transactional-tests/tests/runtime_behavior',
										children: []
									},
									{
										name: 'scratch',
										path: 'crates/sui-adapter-transactional-tests/tests/scratch',
										children: []
									},
									{
										name: 'shared',
										path: 'crates/sui-adapter-transactional-tests/tests/shared',
										children: []
									},
									{
										name: 'size_limits',
										path: 'crates/sui-adapter-transactional-tests/tests/size_limits',
										children: []
									},
									{
										name: 'sponsor',
										path: 'crates/sui-adapter-transactional-tests/tests/sponsor',
										children: []
									},
									{
										name: 'sui',
										path: 'crates/sui-adapter-transactional-tests/tests/sui',
										children: []
									},
									{
										name: 'transfer_object',
										path: 'crates/sui-adapter-transactional-tests/tests/transfer_object',
										children: []
									},
									{
										name: 'txn_gas_api',
										path: 'crates/sui-adapter-transactional-tests/tests/txn_gas_api',
										children: []
									},
									{
										name: 'uid_repack',
										path: 'crates/sui-adapter-transactional-tests/tests/uid_repack',
										children: []
									},
									{
										name: 'upgrade',
										path: 'crates/sui-adapter-transactional-tests/tests/upgrade',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'sui-analytics-indexer',
						path: 'crates/sui-analytics-indexer',
						crateNames: ['sui-analytics-indexer'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-analytics-indexer/src',
								children: [
									{
										name: 'handlers',
										path: 'crates/sui-analytics-indexer/src/handlers',
										children: [
											{
												name: 'tables',
												path: 'crates/sui-analytics-indexer/src/handlers/tables',
												children: []
											}
										]
									},
									{
										name: 'progress_monitoring',
										path: 'crates/sui-analytics-indexer/src/progress_monitoring',
										children: []
									},
									{
										name: 'store',
										path: 'crates/sui-analytics-indexer/src/store',
										children: []
									},
									{
										name: 'writers',
										path: 'crates/sui-analytics-indexer/src/writers',
										children: []
									}
								]
							},
							{
								name: 'tests',
								path: 'crates/sui-analytics-indexer/tests',
								children: []
							}
						]
					},
					{
						name: 'sui-analytics-indexer-derive',
						path: 'crates/sui-analytics-indexer-derive',
						crateNames: ['sui-analytics-indexer-derive'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-analytics-indexer-derive/src',
								children: []
							}
						]
					},
					{
						name: 'sui-authority-aggregation',
						path: 'crates/sui-authority-aggregation',
						crateNames: ['sui-authority-aggregation'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-authority-aggregation/src',
								children: []
							}
						]
					},
					{
						name: 'sui-axelar-cgp',
						path: 'crates/sui-axelar-cgp',
						children: [
							{
								name: 'move',
								path: 'crates/sui-axelar-cgp/move',
								children: [
									{
										name: 'presets',
										path: 'crates/sui-axelar-cgp/move/presets',
										children: []
									},
									{
										name: 'sources',
										path: 'crates/sui-axelar-cgp/move/sources',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'sui-benchmark',
						path: 'crates/sui-benchmark',
						crateNames: ['sui-benchmark'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-benchmark/src',
								children: [
									{
										name: 'bin',
										path: 'crates/sui-benchmark/src/bin',
										children: []
									},
									{
										name: 'drivers',
										path: 'crates/sui-benchmark/src/drivers',
										children: []
									},
									{
										name: 'workloads',
										path: 'crates/sui-benchmark/src/workloads',
										children: [
											{
												name: 'composite',
												path: 'crates/sui-benchmark/src/workloads/composite',
												children: []
											},
											{
												name: 'data',
												path: 'crates/sui-benchmark/src/workloads/data',
												children: [
													{
														name: 'adversarial',
														path: 'crates/sui-benchmark/src/workloads/data/adversarial',
														children: [
															{
																name: 'sources',
																path: 'crates/sui-benchmark/src/workloads/data/adversarial/sources',
																children: []
															}
														]
													},
													{
														name: 'composite',
														path: 'crates/sui-benchmark/src/workloads/data/composite',
														children: [
															{
																name: 'sources',
																path: 'crates/sui-benchmark/src/workloads/data/composite/sources',
																children: []
															}
														]
													},
													{
														name: 'max_package',
														path: 'crates/sui-benchmark/src/workloads/data/max_package',
														children: [
															{
																name: 'sources',
																path: 'crates/sui-benchmark/src/workloads/data/max_package/sources',
																children: []
															}
														]
													},
													{
														name: 'slow',
														path: 'crates/sui-benchmark/src/workloads/data/slow',
														children: [
															{
																name: 'sources',
																path: 'crates/sui-benchmark/src/workloads/data/slow/sources',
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
								path: 'crates/sui-benchmark/tests',
								children: [
									{
										name: 'data',
										path: 'crates/sui-benchmark/tests/data',
										children: [
											{
												name: 'deepbook_client',
												path: 'crates/sui-benchmark/tests/data/deepbook_client',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-benchmark/tests/data/deepbook_client/sources',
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
						name: 'sui-bridge',
						path: 'crates/sui-bridge',
						crateNames: ['sui-bridge'],
						children: [
							{
								name: 'abi',
								path: 'crates/sui-bridge/abi',
								children: [
									{
										name: 'tests',
										path: 'crates/sui-bridge/abi/tests',
										children: []
									}
								]
							},
							{
								name: 'src',
								path: 'crates/sui-bridge/src',
								children: [
									{
										name: 'client',
										path: 'crates/sui-bridge/src/client',
										children: []
									},
									{
										name: 'e2e_tests',
										path: 'crates/sui-bridge/src/e2e_tests',
										children: []
									},
									{
										name: 'server',
										path: 'crates/sui-bridge/src/server',
										children: []
									},
									{
										name: 'sui_bridge_watchdog',
										path: 'crates/sui-bridge/src/sui_bridge_watchdog',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'sui-bridge-cli',
						path: 'crates/sui-bridge-cli',
						crateNames: ['sui-bridge-cli'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-bridge-cli/src',
								children: []
							}
						]
					},
					{
						name: 'sui-bridge-indexer',
						path: 'crates/sui-bridge-indexer',
						crateNames: ['sui-bridge-indexer', 'bridge-indexer'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-bridge-indexer/src',
								children: []
							}
						]
					},
					{
						name: 'sui-bridge-indexer-alt',
						path: 'crates/sui-bridge-indexer-alt',
						crateNames: ['sui-bridge-indexer-alt', 'bridge-indexer-alt'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-bridge-indexer-alt/src',
								children: [
									{
										name: 'handlers',
										path: 'crates/sui-bridge-indexer-alt/src/handlers',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'sui-bridge-schema',
						path: 'crates/sui-bridge-schema',
						crateNames: ['sui-bridge-schema'],
						children: [
							{
								name: 'migrations',
								path: 'crates/sui-bridge-schema/migrations',
								children: [
									{
										name: '00000000000000_diesel_initial_setup',
										path: 'crates/sui-bridge-schema/migrations/00000000000000_diesel_initial_setup',
										children: []
									},
									{
										name: '2024-06-25-112132_smart_progress_store',
										path: 'crates/sui-bridge-schema/migrations/2024-06-25-112132_smart_progress_store',
										children: []
									},
									{
										name: '2024-07-02-101842_error_transaction',
										path: 'crates/sui-bridge-schema/migrations/2024-07-02-101842_error_transaction',
										children: []
									},
									{
										name: '2024-09-05-180103_governance_actions',
										path: 'crates/sui-bridge-schema/migrations/2024-09-05-180103_governance_actions',
										children: []
									},
									{
										name: '2024-09-11-010632_add_finalized_to_token_transfer',
										path: 'crates/sui-bridge-schema/migrations/2024-09-11-010632_add_finalized_to_token_transfer',
										children: []
									},
									{
										name: '2025-02-09-000000_add_message_timestamp_to_token_transfer_data',
										path: 'crates/sui-bridge-schema/migrations/2025-02-09-000000_add_message_timestamp_to_token_transfer_data',
										children: []
									}
								]
							},
							{
								name: 'src',
								path: 'crates/sui-bridge-schema/src',
								children: []
							}
						]
					},
					{
						name: 'sui-checkpoint-blob-indexer',
						path: 'crates/sui-checkpoint-blob-indexer',
						crateNames: ['sui-checkpoint-blob-indexer', 'sui_checkpoint_blob_indexer'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-checkpoint-blob-indexer/src',
								children: [
									{
										name: 'handlers',
										path: 'crates/sui-checkpoint-blob-indexer/src/handlers',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'sui-cluster-test',
						path: 'crates/sui-cluster-test',
						crateNames: ['sui-cluster-test'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-cluster-test/src',
								children: [
									{
										name: 'test_case',
										path: 'crates/sui-cluster-test/src/test_case',
										children: []
									}
								]
							},
							{
								name: 'tests',
								path: 'crates/sui-cluster-test/tests',
								children: []
							}
						]
					},
					{
						name: 'sui-config',
						path: 'crates/sui-config',
						crateNames: ['sui-config'],
						children: [
							{
								name: 'data',
								path: 'crates/sui-config/data',
								children: []
							},
							{
								name: 'src',
								path: 'crates/sui-config/src',
								children: []
							}
						]
					},
					{
						name: 'sui-consistent-store',
						path: 'crates/sui-consistent-store',
						crateNames: ['sui-consistent-store'],
						children: [
							{
								name: 'proto',
								path: 'crates/sui-consistent-store/proto',
								children: [
									{
										name: 'sui',
										path: 'crates/sui-consistent-store/proto/sui',
										children: [
											{
												name: 'db',
												path: 'crates/sui-consistent-store/proto/sui/db',
												children: [
													{
														name: 'v1alpha',
														path: 'crates/sui-consistent-store/proto/sui/db/v1alpha',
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
								path: 'crates/sui-consistent-store/src',
								children: [
									{
										name: 'proto',
										path: 'crates/sui-consistent-store/src/proto',
										children: [
											{
												name: 'generated',
												path: 'crates/sui-consistent-store/src/proto/generated',
												children: []
											}
										]
									},
									{
										name: 'restore',
										path: 'crates/sui-consistent-store/src/restore',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'sui-core',
						path: 'crates/sui-core',
						crateNames: ['sui-core', 'verified_digest_cache_bench'],
						children: [
							{
								name: 'benches',
								path: 'crates/sui-core/benches',
								children: []
							},
							{
								name: 'proto',
								path: 'crates/sui-core/proto',
								children: []
							},
							{
								name: 'src',
								path: 'crates/sui-core/src',
								children: [
									{
										name: 'accumulators',
										path: 'crates/sui-core/src/accumulators',
										children: [
											{
												name: 'design_docs',
												path: 'crates/sui-core/src/accumulators/design_docs',
												children: []
											},
											{
												name: 'object_funds_checker',
												path: 'crates/sui-core/src/accumulators/object_funds_checker',
												children: []
											}
										]
									},
									{
										name: 'authority',
										path: 'crates/sui-core/src/authority',
										children: [
											{
												name: 'snapshots',
												path: 'crates/sui-core/src/authority/snapshots',
												children: []
											}
										]
									},
									{
										name: 'checkpoints',
										path: 'crates/sui-core/src/checkpoints',
										children: [
											{
												name: 'checkpoint_executor',
												path: 'crates/sui-core/src/checkpoints/checkpoint_executor',
												children: []
											}
										]
									},
									{
										name: 'consensus_manager',
										path: 'crates/sui-core/src/consensus_manager',
										children: []
									},
									{
										name: 'consensus_types',
										path: 'crates/sui-core/src/consensus_types',
										children: []
									},
									{
										name: 'epoch',
										path: 'crates/sui-core/src/epoch',
										children: []
									},
									{
										name: 'execution_cache',
										path: 'crates/sui-core/src/execution_cache',
										children: [
											{
												name: 'unit_tests',
												path: 'crates/sui-core/src/execution_cache/unit_tests',
												children: []
											}
										]
									},
									{
										name: 'execution_scheduler',
										path: 'crates/sui-core/src/execution_scheduler',
										children: [
											{
												name: 'funds_withdraw_scheduler',
												path: 'crates/sui-core/src/execution_scheduler/funds_withdraw_scheduler',
												children: [
													{
														name: 'address_funds',
														path: 'crates/sui-core/src/execution_scheduler/funds_withdraw_scheduler/address_funds',
														children: [
															{
																name: 'eager_scheduler',
																path: 'crates/sui-core/src/execution_scheduler/funds_withdraw_scheduler/address_funds/eager_scheduler',
																children: []
															}
														]
													},
													{
														name: 'object_funds',
														path: 'crates/sui-core/src/execution_scheduler/funds_withdraw_scheduler/object_funds',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'traffic_controller',
										path: 'crates/sui-core/src/traffic_controller',
										children: []
									},
									{
										name: 'transaction_driver',
										path: 'crates/sui-core/src/transaction_driver',
										children: [
											{
												name: 'unit_tests',
												path: 'crates/sui-core/src/transaction_driver/unit_tests',
												children: []
											}
										]
									},
									{
										name: 'unit_tests',
										path: 'crates/sui-core/src/unit_tests',
										children: [
											{
												name: 'data',
												path: 'crates/sui-core/src/unit_tests/data',
												children: [
													{
														name: 'aborts',
														path: 'crates/sui-core/src/unit_tests/data/aborts',
														children: [
															{
																name: 'sources',
																path: 'crates/sui-core/src/unit_tests/data/aborts/sources',
																children: []
															}
														]
													},
													{
														name: 'basic_no_deps',
														path: 'crates/sui-core/src/unit_tests/data/basic_no_deps',
														children: [
															{
																name: 'sources',
																path: 'crates/sui-core/src/unit_tests/data/basic_no_deps/sources',
																children: []
															}
														]
													},
													{
														name: 'coin_deny_list_v1',
														path: 'crates/sui-core/src/unit_tests/data/coin_deny_list_v1',
														children: [
															{
																name: 'sources',
																path: 'crates/sui-core/src/unit_tests/data/coin_deny_list_v1/sources',
																children: []
															}
														]
													},
													{
														name: 'coin_deny_list_v2',
														path: 'crates/sui-core/src/unit_tests/data/coin_deny_list_v2',
														children: [
															{
																name: 'sources',
																path: 'crates/sui-core/src/unit_tests/data/coin_deny_list_v2/sources',
																children: []
															}
														]
													},
													{
														name: 'coin_regulation',
														path: 'crates/sui-core/src/unit_tests/data/coin_regulation',
														children: [
															{
																name: 'sources',
																path: 'crates/sui-core/src/unit_tests/data/coin_regulation/sources',
																children: []
															}
														]
													},
													{
														name: 'congestion_control',
														path: 'crates/sui-core/src/unit_tests/data/congestion_control',
														children: [
															{
																name: 'sources',
																path: 'crates/sui-core/src/unit_tests/data/congestion_control/sources',
																children: []
															}
														]
													},
													{
														name: 'custom_properties_in_manifest',
														path: 'crates/sui-core/src/unit_tests/data/custom_properties_in_manifest',
														children: [
															{
																name: 'sources',
																path: 'crates/sui-core/src/unit_tests/data/custom_properties_in_manifest/sources',
																children: []
															}
														]
													},
													{
														name: 'custom_properties_in_manifest_dependency_invalid_published_at',
														path: 'crates/sui-core/src/unit_tests/data/custom_properties_in_manifest_dependency_invalid_published_at',
														children: [
															{
																name: 'sources',
																path: 'crates/sui-core/src/unit_tests/data/custom_properties_in_manifest_dependency_invalid_published_at/sources',
																children: []
															}
														]
													},
													{
														name: 'custom_properties_in_manifest_dependency_missing_published_at',
														path: 'crates/sui-core/src/unit_tests/data/custom_properties_in_manifest_dependency_missing_published_at',
														children: [
															{
																name: 'sources',
																path: 'crates/sui-core/src/unit_tests/data/custom_properties_in_manifest_dependency_missing_published_at/sources',
																children: []
															}
														]
													},
													{
														name: 'custom_properties_in_manifest_ensure_published_at',
														path: 'crates/sui-core/src/unit_tests/data/custom_properties_in_manifest_ensure_published_at',
														children: [
															{
																name: 'sources',
																path: 'crates/sui-core/src/unit_tests/data/custom_properties_in_manifest_ensure_published_at/sources',
																children: []
															}
														]
													},
													{
														name: 'depends_on_basics',
														path: 'crates/sui-core/src/unit_tests/data/depends_on_basics',
														children: [
															{
																name: 'sources',
																path: 'crates/sui-core/src/unit_tests/data/depends_on_basics/sources',
																children: []
															}
														]
													},
													{
														name: 'dynamic_checks',
														path: 'crates/sui-core/src/unit_tests/data/dynamic_checks',
														children: []
													},
													{
														name: 'entry_point_types',
														path: 'crates/sui-core/src/unit_tests/data/entry_point_types',
														children: [
															{
																name: 'sources',
																path: 'crates/sui-core/src/unit_tests/data/entry_point_types/sources',
																children: []
															}
														]
													},
													{
														name: 'entry_point_vector',
														path: 'crates/sui-core/src/unit_tests/data/entry_point_vector',
														children: [
															{
																name: 'sources',
																path: 'crates/sui-core/src/unit_tests/data/entry_point_vector/sources',
																children: []
															}
														]
													},
													{
														name: 'generate_move_lock_file',
														path: 'crates/sui-core/src/unit_tests/data/generate_move_lock_file',
														children: [
															{
																name: 'sources',
																path: 'crates/sui-core/src/unit_tests/data/generate_move_lock_file/sources',
																children: []
															}
														]
													},
													{
														name: 'managed_coin',
														path: 'crates/sui-core/src/unit_tests/data/managed_coin',
														children: [
															{
																name: 'sources',
																path: 'crates/sui-core/src/unit_tests/data/managed_coin/sources',
																children: []
															}
														]
													},
													{
														name: 'move_package',
														path: 'crates/sui-core/src/unit_tests/data/move_package',
														children: [
															{
																name: 'A',
																path: 'crates/sui-core/src/unit_tests/data/move_package/A',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui-core/src/unit_tests/data/move_package/A/sources',
																		children: []
																	}
																]
															},
															{
																name: 'B',
																path: 'crates/sui-core/src/unit_tests/data/move_package/B',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui-core/src/unit_tests/data/move_package/B/sources',
																		children: []
																	}
																]
															},
															{
																name: 'Bv2',
																path: 'crates/sui-core/src/unit_tests/data/move_package/Bv2',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui-core/src/unit_tests/data/move_package/Bv2/sources',
																		children: []
																	}
																]
															},
															{
																name: 'Cv1',
																path: 'crates/sui-core/src/unit_tests/data/move_package/Cv1',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui-core/src/unit_tests/data/move_package/Cv1/sources',
																		children: []
																	}
																]
															},
															{
																name: 'Cv2',
																path: 'crates/sui-core/src/unit_tests/data/move_package/Cv2',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui-core/src/unit_tests/data/move_package/Cv2/sources',
																		children: []
																	}
																]
															},
															{
																name: 'F',
																path: 'crates/sui-core/src/unit_tests/data/move_package/F',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui-core/src/unit_tests/data/move_package/F/sources',
																		children: []
																	}
																]
															},
															{
																name: 'H',
																path: 'crates/sui-core/src/unit_tests/data/move_package/H',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui-core/src/unit_tests/data/move_package/H/sources',
																		children: []
																	}
																]
															}
														]
													},
													{
														name: 'move_random',
														path: 'crates/sui-core/src/unit_tests/data/move_random',
														children: [
															{
																name: 'sources',
																path: 'crates/sui-core/src/unit_tests/data/move_random/sources',
																children: []
															}
														]
													},
													{
														name: 'move_upgrade',
														path: 'crates/sui-core/src/unit_tests/data/move_upgrade',
														children: [
															{
																name: 'additive_upgrade',
																path: 'crates/sui-core/src/unit_tests/data/move_upgrade/additive_upgrade',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui-core/src/unit_tests/data/move_upgrade/additive_upgrade/sources',
																		children: []
																	}
																]
															},
															{
																name: 'additive_upgrade_invalid',
																path: 'crates/sui-core/src/unit_tests/data/move_upgrade/additive_upgrade_invalid',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui-core/src/unit_tests/data/move_upgrade/additive_upgrade_invalid/sources',
																		children: []
																	}
																]
															},
															{
																name: 'base',
																path: 'crates/sui-core/src/unit_tests/data/move_upgrade/base',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui-core/src/unit_tests/data/move_upgrade/base/sources',
																		children: []
																	}
																]
															},
															{
																name: 'base_as_dep',
																path: 'crates/sui-core/src/unit_tests/data/move_upgrade/base_as_dep',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui-core/src/unit_tests/data/move_upgrade/base_as_dep/sources',
																		children: []
																	}
																]
															},
															{
																name: 'compatibility_invalid',
																path: 'crates/sui-core/src/unit_tests/data/move_upgrade/compatibility_invalid',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui-core/src/unit_tests/data/move_upgrade/compatibility_invalid/sources',
																		children: []
																	}
																]
															},
															{
																name: 'dep_on_dep',
																path: 'crates/sui-core/src/unit_tests/data/move_upgrade/dep_on_dep',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui-core/src/unit_tests/data/move_upgrade/dep_on_dep/sources',
																		children: []
																	}
																]
															},
															{
																name: 'dep_on_upgrading_package',
																path: 'crates/sui-core/src/unit_tests/data/move_upgrade/dep_on_upgrading_package',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui-core/src/unit_tests/data/move_upgrade/dep_on_upgrading_package/sources',
																		children: []
																	}
																]
															},
															{
																name: 'dep_on_upgrading_package_transitive',
																path: 'crates/sui-core/src/unit_tests/data/move_upgrade/dep_on_upgrading_package_transitive',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui-core/src/unit_tests/data/move_upgrade/dep_on_upgrading_package_transitive/sources',
																		children: []
																	}
																]
															},
															{
																name: 'dep_on_upgrading_package_upgradeable',
																path: 'crates/sui-core/src/unit_tests/data/move_upgrade/dep_on_upgrading_package_upgradeable',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui-core/src/unit_tests/data/move_upgrade/dep_on_upgrading_package_upgradeable/sources',
																		children: []
																	}
																]
															},
															{
																name: 'dep_only_upgrade',
																path: 'crates/sui-core/src/unit_tests/data/move_upgrade/dep_only_upgrade',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui-core/src/unit_tests/data/move_upgrade/dep_only_upgrade/sources',
																		children: []
																	}
																]
															},
															{
																name: 'makes_another_object',
																path: 'crates/sui-core/src/unit_tests/data/move_upgrade/makes_another_object',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui-core/src/unit_tests/data/move_upgrade/makes_another_object/sources',
																		children: []
																	}
																]
															},
															{
																name: 'makes_new_object',
																path: 'crates/sui-core/src/unit_tests/data/move_upgrade/makes_new_object',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui-core/src/unit_tests/data/move_upgrade/makes_new_object/sources',
																		children: []
																	}
																]
															},
															{
																name: 'missing_type_v1',
																path: 'crates/sui-core/src/unit_tests/data/move_upgrade/missing_type_v1',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui-core/src/unit_tests/data/move_upgrade/missing_type_v1/sources',
																		children: []
																	}
																]
															},
															{
																name: 'missing_type_v2',
																path: 'crates/sui-core/src/unit_tests/data/move_upgrade/missing_type_v2',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui-core/src/unit_tests/data/move_upgrade/missing_type_v2/sources',
																		children: []
																	}
																]
															},
															{
																name: 'missing_type_v2_module_removed',
																path: 'crates/sui-core/src/unit_tests/data/move_upgrade/missing_type_v2_module_removed',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui-core/src/unit_tests/data/move_upgrade/missing_type_v2_module_removed/sources',
																		children: []
																	}
																]
															},
															{
																name: 'new_object',
																path: 'crates/sui-core/src/unit_tests/data/move_upgrade/new_object',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui-core/src/unit_tests/data/move_upgrade/new_object/sources',
																		children: []
																	}
																]
															},
															{
																name: 'object_cross_module_ref',
																path: 'crates/sui-core/src/unit_tests/data/move_upgrade/object_cross_module_ref',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui-core/src/unit_tests/data/move_upgrade/object_cross_module_ref/sources',
																		children: []
																	}
																]
															},
															{
																name: 'object_cross_module_ref1',
																path: 'crates/sui-core/src/unit_tests/data/move_upgrade/object_cross_module_ref1',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui-core/src/unit_tests/data/move_upgrade/object_cross_module_ref1/sources',
																		children: []
																	}
																]
															},
															{
																name: 'object_cross_module_ref2',
																path: 'crates/sui-core/src/unit_tests/data/move_upgrade/object_cross_module_ref2',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui-core/src/unit_tests/data/move_upgrade/object_cross_module_ref2/sources',
																		children: []
																	}
																]
															},
															{
																name: 'stage1_basic_compatibility_valid',
																path: 'crates/sui-core/src/unit_tests/data/move_upgrade/stage1_basic_compatibility_valid',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui-core/src/unit_tests/data/move_upgrade/stage1_basic_compatibility_valid/sources',
																		children: []
																	}
																]
															},
															{
																name: 'stage2_basic_compatibility_valid',
																path: 'crates/sui-core/src/unit_tests/data/move_upgrade/stage2_basic_compatibility_valid',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui-core/src/unit_tests/data/move_upgrade/stage2_basic_compatibility_valid/sources',
																		children: []
																	}
																]
															}
														]
													},
													{
														name: 'object_basics',
														path: 'crates/sui-core/src/unit_tests/data/object_basics',
														children: [
															{
																name: 'sources',
																path: 'crates/sui-core/src/unit_tests/data/object_basics/sources',
																children: []
															}
														]
													},
													{
														name: 'object_no_id',
														path: 'crates/sui-core/src/unit_tests/data/object_no_id',
														children: [
															{
																name: 'sources',
																path: 'crates/sui-core/src/unit_tests/data/object_no_id/sources',
																children: []
															}
														]
													},
													{
														name: 'object_owner',
														path: 'crates/sui-core/src/unit_tests/data/object_owner',
														children: [
															{
																name: 'sources',
																path: 'crates/sui-core/src/unit_tests/data/object_owner/sources',
																children: []
															}
														]
													},
													{
														name: 'object_wrapping',
														path: 'crates/sui-core/src/unit_tests/data/object_wrapping',
														children: [
															{
																name: 'sources',
																path: 'crates/sui-core/src/unit_tests/data/object_wrapping/sources',
																children: []
															}
														]
													},
													{
														name: 'package_deny',
														path: 'crates/sui-core/src/unit_tests/data/package_deny',
														children: [
															{
																name: 'a',
																path: 'crates/sui-core/src/unit_tests/data/package_deny/a',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui-core/src/unit_tests/data/package_deny/a/sources',
																		children: []
																	}
																]
															},
															{
																name: 'b',
																path: 'crates/sui-core/src/unit_tests/data/package_deny/b',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui-core/src/unit_tests/data/package_deny/b/sources',
																		children: []
																	}
																]
															},
															{
																name: 'c',
																path: 'crates/sui-core/src/unit_tests/data/package_deny/c',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui-core/src/unit_tests/data/package_deny/c/sources',
																		children: []
																	}
																]
															}
														]
													},
													{
														name: 'publish_with_event',
														path: 'crates/sui-core/src/unit_tests/data/publish_with_event',
														children: [
															{
																name: 'sources',
																path: 'crates/sui-core/src/unit_tests/data/publish_with_event/sources',
																children: []
															}
														]
													},
													{
														name: 'shared_object_deletion',
														path: 'crates/sui-core/src/unit_tests/data/shared_object_deletion',
														children: [
															{
																name: 'sources',
																path: 'crates/sui-core/src/unit_tests/data/shared_object_deletion/sources',
																children: []
															}
														]
													},
													{
														name: 'transitive_dependencies',
														path: 'crates/sui-core/src/unit_tests/data/transitive_dependencies',
														children: [
															{
																name: 'a',
																path: 'crates/sui-core/src/unit_tests/data/transitive_dependencies/a',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui-core/src/unit_tests/data/transitive_dependencies/a/sources',
																		children: []
																	}
																]
															},
															{
																name: 'b',
																path: 'crates/sui-core/src/unit_tests/data/transitive_dependencies/b',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui-core/src/unit_tests/data/transitive_dependencies/b/sources',
																		children: []
																	}
																]
															},
															{
																name: 'c',
																path: 'crates/sui-core/src/unit_tests/data/transitive_dependencies/c',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui-core/src/unit_tests/data/transitive_dependencies/c/sources',
																		children: []
																	}
																]
															},
															{
																name: 'root',
																path: 'crates/sui-core/src/unit_tests/data/transitive_dependencies/root',
																children: [
																	{
																		name: 'sources',
																		path: 'crates/sui-core/src/unit_tests/data/transitive_dependencies/root/sources',
																		children: []
																	}
																]
															}
														]
													},
													{
														name: 'tto',
														path: 'crates/sui-core/src/unit_tests/data/tto',
														children: [
															{
																name: 'sources',
																path: 'crates/sui-core/src/unit_tests/data/tto/sources',
																children: []
															}
														]
													},
													{
														name: 'type_params',
														path: 'crates/sui-core/src/unit_tests/data/type_params',
														children: [
															{
																name: 'sources',
																path: 'crates/sui-core/src/unit_tests/data/type_params/sources',
																children: []
															}
														]
													},
													{
														name: 'type_params_extra',
														path: 'crates/sui-core/src/unit_tests/data/type_params_extra',
														children: [
															{
																name: 'sources',
																path: 'crates/sui-core/src/unit_tests/data/type_params_extra/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'snapshots',
												path: 'crates/sui-core/src/unit_tests/snapshots',
												children: []
											}
										]
									},
									{
										name: 'validator_client_monitor',
										path: 'crates/sui-core/src/validator_client_monitor',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'sui-cost',
						path: 'crates/sui-cost',
						crateNames: ['sui-cost'],
						children: [
							{
								name: 'tests',
								path: 'crates/sui-cost/tests',
								children: [
									{
										name: 'data',
										path: 'crates/sui-cost/tests/data',
										children: [
											{
												name: 'dummy_modules_publish',
												path: 'crates/sui-cost/tests/data/dummy_modules_publish',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-cost/tests/data/dummy_modules_publish/sources',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'snapshots',
										path: 'crates/sui-cost/tests/snapshots',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'sui-data-ingestion-core',
						path: 'crates/sui-data-ingestion-core',
						crateNames: ['sui-data-ingestion-core'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-data-ingestion-core/src',
								children: [
									{
										name: 'progress_store',
										path: 'crates/sui-data-ingestion-core/src/progress_store',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'sui-data-store',
						path: 'crates/sui-data-store',
						crateNames: ['sui-data-store'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-data-store/src',
								children: [
									{
										name: 'stores',
										path: 'crates/sui-data-store/src/stores',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'sui-display',
						path: 'crates/sui-display',
						crateNames: ['sui-display'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-display/src',
								children: [
									{
										name: 'v1',
										path: 'crates/sui-display/src/v1',
										children: []
									},
									{
										name: 'v2',
										path: 'crates/sui-display/src/v2',
										children: [
											{
												name: 'snapshots',
												path: 'crates/sui-display/src/v2/snapshots',
												children: []
											},
											{
												name: 'visitor',
												path: 'crates/sui-display/src/v2/visitor',
												children: []
											}
										]
									}
								]
							}
						]
					},
					{
						name: 'sui-e2e-tests',
						path: 'crates/sui-e2e-tests',
						crateNames: ['sui-e2e-tests', 'e2e_tokio', 'e2e_sim_a', 'e2e_sim_b', 'e2e_sim_c'],
						children: [
							{
								name: 'tests',
								path: 'crates/sui-e2e-tests/tests',
								children: [
									{
										name: 'allowance_test_code',
										path: 'crates/sui-e2e-tests/tests/allowance_test_code',
										children: [
											{
												name: 'sources',
												path: 'crates/sui-e2e-tests/tests/allowance_test_code/sources',
												children: []
											}
										]
									},
									{
										name: 'coin_regulation_test_code',
										path: 'crates/sui-e2e-tests/tests/coin_regulation_test_code',
										children: [
											{
												name: 'sources',
												path: 'crates/sui-e2e-tests/tests/coin_regulation_test_code/sources',
												children: []
											}
										]
									},
									{
										name: 'data',
										path: 'crates/sui-e2e-tests/tests/data',
										children: [
											{
												name: 'auth_event',
												path: 'crates/sui-e2e-tests/tests/data/auth_event',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-e2e-tests/tests/data/auth_event/sources',
														children: []
													}
												]
											},
											{
												name: 'coins',
												path: 'crates/sui-e2e-tests/tests/data/coins',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-e2e-tests/tests/data/coins/sources',
														children: []
													}
												]
											},
											{
												name: 'derived_object_release',
												path: 'crates/sui-e2e-tests/tests/data/derived_object_release',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-e2e-tests/tests/data/derived_object_release/sources',
														children: []
													}
												]
											},
											{
												name: 'execution_time_test',
												path: 'crates/sui-e2e-tests/tests/data/execution_time_test',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-e2e-tests/tests/data/execution_time_test/sources',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'framework_upgrades',
										path: 'crates/sui-e2e-tests/tests/framework_upgrades',
										children: [
											{
												name: 'extend',
												path: 'crates/sui-e2e-tests/tests/framework_upgrades/extend',
												children: [
													{
														name: 'add_key_ability',
														path: 'crates/sui-e2e-tests/tests/framework_upgrades/extend/add_key_ability',
														children: [
															{
																name: 'sources',
																path: 'crates/sui-e2e-tests/tests/framework_upgrades/extend/add_key_ability/sources',
																children: []
															}
														]
													},
													{
														name: 'add_struct_ability',
														path: 'crates/sui-e2e-tests/tests/framework_upgrades/extend/add_struct_ability',
														children: [
															{
																name: 'sources',
																path: 'crates/sui-e2e-tests/tests/framework_upgrades/extend/add_struct_ability/sources',
																children: []
															}
														]
													},
													{
														name: 'base',
														path: 'crates/sui-e2e-tests/tests/framework_upgrades/extend/base',
														children: [
															{
																name: 'sources',
																path: 'crates/sui-e2e-tests/tests/framework_upgrades/extend/base/sources',
																children: []
															}
														]
													},
													{
														name: 'change_entry_function_signature',
														path: 'crates/sui-e2e-tests/tests/framework_upgrades/extend/change_entry_function_signature',
														children: [
															{
																name: 'sources',
																path: 'crates/sui-e2e-tests/tests/framework_upgrades/extend/change_entry_function_signature/sources',
																children: []
															}
														]
													},
													{
														name: 'change_public_function_signature',
														path: 'crates/sui-e2e-tests/tests/framework_upgrades/extend/change_public_function_signature',
														children: [
															{
																name: 'sources',
																path: 'crates/sui-e2e-tests/tests/framework_upgrades/extend/change_public_function_signature/sources',
																children: []
															}
														]
													},
													{
														name: 'change_struct_ability',
														path: 'crates/sui-e2e-tests/tests/framework_upgrades/extend/change_struct_ability',
														children: [
															{
																name: 'sources',
																path: 'crates/sui-e2e-tests/tests/framework_upgrades/extend/change_struct_ability/sources',
																children: []
															}
														]
													},
													{
														name: 'change_struct_layout',
														path: 'crates/sui-e2e-tests/tests/framework_upgrades/extend/change_struct_layout',
														children: [
															{
																name: 'sources',
																path: 'crates/sui-e2e-tests/tests/framework_upgrades/extend/change_struct_layout/sources',
																children: []
															}
														]
													},
													{
														name: 'change_type_constraint',
														path: 'crates/sui-e2e-tests/tests/framework_upgrades/extend/change_type_constraint',
														children: [
															{
																name: 'sources',
																path: 'crates/sui-e2e-tests/tests/framework_upgrades/extend/change_type_constraint/sources',
																children: []
															}
														]
													},
													{
														name: 'compatible',
														path: 'crates/sui-e2e-tests/tests/framework_upgrades/extend/compatible',
														children: [
															{
																name: 'sources',
																path: 'crates/sui-e2e-tests/tests/framework_upgrades/extend/compatible/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'extra_package',
												path: 'crates/sui-e2e-tests/tests/framework_upgrades/extra_package',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-e2e-tests/tests/framework_upgrades/extra_package/sources',
														children: []
													}
												]
											},
											{
												name: 'mock_sui_systems',
												path: 'crates/sui-e2e-tests/tests/framework_upgrades/mock_sui_systems',
												children: [
													{
														name: 'base',
														path: 'crates/sui-e2e-tests/tests/framework_upgrades/mock_sui_systems/base',
														children: [
															{
																name: 'sources',
																path: 'crates/sui-e2e-tests/tests/framework_upgrades/mock_sui_systems/base/sources',
																children: []
															}
														]
													},
													{
														name: 'deep_upgrade',
														path: 'crates/sui-e2e-tests/tests/framework_upgrades/mock_sui_systems/deep_upgrade',
														children: [
															{
																name: 'sources',
																path: 'crates/sui-e2e-tests/tests/framework_upgrades/mock_sui_systems/deep_upgrade/sources',
																children: []
															}
														]
													},
													{
														name: 'safe_mode',
														path: 'crates/sui-e2e-tests/tests/framework_upgrades/mock_sui_systems/safe_mode',
														children: [
															{
																name: 'sources',
																path: 'crates/sui-e2e-tests/tests/framework_upgrades/mock_sui_systems/safe_mode/sources',
																children: []
															}
														]
													},
													{
														name: 'shallow_upgrade',
														path: 'crates/sui-e2e-tests/tests/framework_upgrades/mock_sui_systems/shallow_upgrade',
														children: [
															{
																name: 'sources',
																path: 'crates/sui-e2e-tests/tests/framework_upgrades/mock_sui_systems/shallow_upgrade/sources',
																children: []
															}
														]
													}
												]
											}
										]
									},
									{
										name: 'move_test_code',
										path: 'crates/sui-e2e-tests/tests/move_test_code',
										children: [
											{
												name: 'sources',
												path: 'crates/sui-e2e-tests/tests/move_test_code/sources',
												children: []
											}
										]
									},
									{
										name: 'move_test_code_clock',
										path: 'crates/sui-e2e-tests/tests/move_test_code_clock',
										children: [
											{
												name: 'sources',
												path: 'crates/sui-e2e-tests/tests/move_test_code_clock/sources',
												children: []
											}
										]
									},
									{
										name: 'rpc',
										path: 'crates/sui-e2e-tests/tests/rpc',
										children: [
											{
												name: 'data',
												path: 'crates/sui-e2e-tests/tests/rpc/data',
												children: [
													{
														name: 'burnonly_coin',
														path: 'crates/sui-e2e-tests/tests/rpc/data/burnonly_coin',
														children: [
															{
																name: 'sources',
																path: 'crates/sui-e2e-tests/tests/rpc/data/burnonly_coin/sources',
																children: []
															}
														]
													},
													{
														name: 'ledger_history',
														path: 'crates/sui-e2e-tests/tests/rpc/data/ledger_history',
														children: [
															{
																name: 'event',
																path: 'crates/sui-e2e-tests/tests/rpc/data/ledger_history/event',
																children: [
																	{
																		name: 'authenticated_event',
																		path: 'crates/sui-e2e-tests/tests/rpc/data/ledger_history/event/authenticated_event',
																		children: [
																			{
																				name: 'sources',
																				path: 'crates/sui-e2e-tests/tests/rpc/data/ledger_history/event/authenticated_event/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'emit_test_event',
																		path: 'crates/sui-e2e-tests/tests/rpc/data/ledger_history/event/emit_test_event',
																		children: [
																			{
																				name: 'sources',
																				path: 'crates/sui-e2e-tests/tests/rpc/data/ledger_history/event/emit_test_event/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'generic_event',
																		path: 'crates/sui-e2e-tests/tests/rpc/data/ledger_history/event/generic_event',
																		children: [
																			{
																				name: 'sources',
																				path: 'crates/sui-e2e-tests/tests/rpc/data/ledger_history/event/generic_event/sources',
																				children: []
																			}
																		]
																	}
																]
															}
														]
													},
													{
														name: 'legacy_coin',
														path: 'crates/sui-e2e-tests/tests/rpc/data/legacy_coin',
														children: [
															{
																name: 'sources',
																path: 'crates/sui-e2e-tests/tests/rpc/data/legacy_coin/sources',
																children: []
															}
														]
													},
													{
														name: 'non_otw_coin',
														path: 'crates/sui-e2e-tests/tests/rpc/data/non_otw_coin',
														children: [
															{
																name: 'sources',
																path: 'crates/sui-e2e-tests/tests/rpc/data/non_otw_coin/sources',
																children: []
															}
														]
													},
													{
														name: 'registry_coin',
														path: 'crates/sui-e2e-tests/tests/rpc/data/registry_coin',
														children: [
															{
																name: 'sources',
																path: 'crates/sui-e2e-tests/tests/rpc/data/registry_coin/sources',
																children: []
															}
														]
													},
													{
														name: 'regulated_coin',
														path: 'crates/sui-e2e-tests/tests/rpc/data/regulated_coin',
														children: [
															{
																name: 'sources',
																path: 'crates/sui-e2e-tests/tests/rpc/data/regulated_coin/sources',
																children: []
															}
														]
													},
													{
														name: 'trusted_coin',
														path: 'crates/sui-e2e-tests/tests/rpc/data/trusted_coin',
														children: [
															{
																name: 'sources',
																path: 'crates/sui-e2e-tests/tests/rpc/data/trusted_coin/sources',
																children: []
															}
														]
													},
													{
														name: 'tto',
														path: 'crates/sui-e2e-tests/tests/rpc/data/tto',
														children: [
															{
																name: 'sources',
																path: 'crates/sui-e2e-tests/tests/rpc/data/tto/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'v2',
												path: 'crates/sui-e2e-tests/tests/rpc/v2',
												children: [
													{
														name: 'ledger_service',
														path: 'crates/sui-e2e-tests/tests/rpc/v2/ledger_service',
														children: []
													},
													{
														name: 'move_package_service',
														path: 'crates/sui-e2e-tests/tests/rpc/v2/move_package_service',
														children: []
													},
													{
														name: 'state_service',
														path: 'crates/sui-e2e-tests/tests/rpc/v2/state_service',
														children: []
													},
													{
														name: 'transaction_execution_service',
														path: 'crates/sui-e2e-tests/tests/rpc/v2/transaction_execution_service',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'snapshots',
										path: 'crates/sui-e2e-tests/tests/snapshots',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'sui-enum-compat-util',
						path: 'crates/sui-enum-compat-util',
						crateNames: ['sui-enum-compat-util'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-enum-compat-util/src',
								children: []
							}
						]
					},
					{
						name: 'sui-execution-backtest',
						path: 'crates/sui-execution-backtest',
						crateNames: ['sui-execution-backtest'],
						children: [
							{
								name: 'migrations',
								path: 'crates/sui-execution-backtest/migrations',
								children: [
									{
										name: '2026-06-17-000001_divergence',
										path: 'crates/sui-execution-backtest/migrations/2026-06-17-000001_divergence',
										children: []
									},
									{
										name: '2026-06-17-000002_run_stats',
										path: 'crates/sui-execution-backtest/migrations/2026-06-17-000002_run_stats',
										children: []
									}
								]
							},
							{
								name: 'src',
								path: 'crates/sui-execution-backtest/src',
								children: []
							}
						]
					},
					{
						name: 'sui-faucet',
						path: 'crates/sui-faucet',
						crateNames: ['sui-faucet'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-faucet/src',
								children: []
							}
						]
					},
					{
						name: 'sui-field-count',
						path: 'crates/sui-field-count',
						crateNames: ['sui-field-count'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-field-count/src',
								children: []
							}
						]
					},
					{
						name: 'sui-field-count-derive',
						path: 'crates/sui-field-count-derive',
						crateNames: ['sui-field-count-derive'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-field-count-derive/src',
								children: []
							}
						]
					},
					{
						name: 'sui-fork',
						path: 'crates/sui-fork',
						crateNames: ['sui-fork'],
						children: [
							{
								name: 'design',
								path: 'crates/sui-fork/design',
								children: []
							},
							{
								name: 'proto',
								path: 'crates/sui-fork/proto',
								children: [
									{
										name: 'sui',
										path: 'crates/sui-fork/proto/sui',
										children: [
											{
												name: 'forking',
												path: 'crates/sui-fork/proto/sui/forking',
												children: [
													{
														name: 'v1alpha',
														path: 'crates/sui-fork/proto/sui/forking/v1alpha',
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
								path: 'crates/sui-fork/src',
								children: [
									{
										name: 'gql',
										path: 'crates/sui-fork/src/gql',
										children: []
									},
									{
										name: 'proto',
										path: 'crates/sui-fork/src/proto',
										children: [
											{
												name: 'generated',
												path: 'crates/sui-fork/src/proto/generated',
												children: []
											}
										]
									},
									{
										name: 'rpc',
										path: 'crates/sui-fork/src/rpc',
										children: []
									},
									{
										name: 'tests',
										path: 'crates/sui-fork/src/tests',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'sui-fork-e2e-tests',
						path: 'crates/sui-fork-e2e-tests',
						crateNames: ['sui-fork-e2e-tests', 'shell_tests'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-fork-e2e-tests/src',
								children: []
							},
							{
								name: 'tests',
								path: 'crates/sui-fork-e2e-tests/tests',
								children: [
									{
										name: 'shell_lib',
										path: 'crates/sui-fork-e2e-tests/tests/shell_lib',
										children: []
									},
									{
										name: 'shell_tests',
										path: 'crates/sui-fork-e2e-tests/tests/shell_tests',
										children: [
											{
												name: 'basic',
												path: 'crates/sui-fork-e2e-tests/tests/shell_tests/basic',
												children: []
											},
											{
												name: 'with_package',
												path: 'crates/sui-fork-e2e-tests/tests/shell_tests/with_package',
												children: [
													{
														name: 'counter',
														path: 'crates/sui-fork-e2e-tests/tests/shell_tests/with_package/counter',
														children: [
															{
																name: 'sources',
																path: 'crates/sui-fork-e2e-tests/tests/shell_tests/with_package/counter/sources',
																children: []
															}
														]
													},
													{
														name: 'counter_app',
														path: 'crates/sui-fork-e2e-tests/tests/shell_tests/with_package/counter_app',
														children: [
															{
																name: 'sources',
																path: 'crates/sui-fork-e2e-tests/tests/shell_tests/with_package/counter_app/sources',
																children: []
															}
														]
													},
													{
														name: 'registry',
														path: 'crates/sui-fork-e2e-tests/tests/shell_tests/with_package/registry',
														children: [
															{
																name: 'sources',
																path: 'crates/sui-fork-e2e-tests/tests/shell_tests/with_package/registry/sources',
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
						name: 'sui-framework',
						path: 'crates/sui-framework',
						crateNames: ['sui-framework'],
						children: [
							{
								name: 'docs',
								path: 'crates/sui-framework/docs',
								children: [
									{
										name: 'bridge',
										path: 'crates/sui-framework/docs/bridge',
										children: []
									},
									{
										name: 'deepbook',
										path: 'crates/sui-framework/docs/deepbook',
										children: []
									},
									{
										name: 'std',
										path: 'crates/sui-framework/docs/std',
										children: []
									},
									{
										name: 'sui',
										path: 'crates/sui-framework/docs/sui',
										children: []
									},
									{
										name: 'sui_system',
										path: 'crates/sui-framework/docs/sui_system',
										children: []
									}
								]
							},
							{
								name: 'packages',
								path: 'crates/sui-framework/packages',
								children: [
									{
										name: 'bridge',
										path: 'crates/sui-framework/packages/bridge',
										children: [
											{
												name: 'sources',
												path: 'crates/sui-framework/packages/bridge/sources',
												children: []
											},
											{
												name: 'tests',
												path: 'crates/sui-framework/packages/bridge/tests',
												children: []
											}
										]
									},
									{
										name: 'deepbook',
										path: 'crates/sui-framework/packages/deepbook',
										children: [
											{
												name: 'sources',
												path: 'crates/sui-framework/packages/deepbook/sources',
												children: []
											}
										]
									},
									{
										name: 'move-stdlib',
										path: 'crates/sui-framework/packages/move-stdlib',
										children: [
											{
												name: 'sources',
												path: 'crates/sui-framework/packages/move-stdlib/sources',
												children: []
											},
											{
												name: 'tests',
												path: 'crates/sui-framework/packages/move-stdlib/tests',
												children: []
											}
										]
									},
									{
										name: 'sui-framework',
										path: 'crates/sui-framework/packages/sui-framework',
										children: [
											{
												name: 'sources',
												path: 'crates/sui-framework/packages/sui-framework/sources',
												children: [
													{
														name: 'crypto',
														path: 'crates/sui-framework/packages/sui-framework/sources/crypto',
														children: []
													},
													{
														name: 'kiosk',
														path: 'crates/sui-framework/packages/sui-framework/sources/kiosk',
														children: []
													},
													{
														name: 'registries',
														path: 'crates/sui-framework/packages/sui-framework/sources/registries',
														children: []
													},
													{
														name: 'test',
														path: 'crates/sui-framework/packages/sui-framework/sources/test',
														children: []
													}
												]
											},
											{
												name: 'tests',
												path: 'crates/sui-framework/packages/sui-framework/tests',
												children: [
													{
														name: 'crypto',
														path: 'crates/sui-framework/packages/sui-framework/tests/crypto',
														children: []
													},
													{
														name: 'kiosk',
														path: 'crates/sui-framework/packages/sui-framework/tests/kiosk',
														children: [
															{
																name: 'policies',
																path: 'crates/sui-framework/packages/sui-framework/tests/kiosk/policies',
																children: []
															}
														]
													},
													{
														name: 'registries',
														path: 'crates/sui-framework/packages/sui-framework/tests/registries',
														children: []
													},
													{
														name: 'token',
														path: 'crates/sui-framework/packages/sui-framework/tests/token',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'sui-system',
										path: 'crates/sui-framework/packages/sui-system',
										children: [
											{
												name: 'sources',
												path: 'crates/sui-framework/packages/sui-system/sources',
												children: []
											},
											{
												name: 'tests',
												path: 'crates/sui-framework/packages/sui-system/tests',
												children: [
													{
														name: 'builders',
														path: 'crates/sui-framework/packages/sui-system/tests/builders',
														children: []
													}
												]
											}
										]
									}
								]
							},
							{
								name: 'packages_compiled',
								path: 'crates/sui-framework/packages_compiled',
								children: []
							},
							{
								name: 'src',
								path: 'crates/sui-framework/src',
								children: []
							},
							{
								name: 'tests',
								path: 'crates/sui-framework/tests',
								children: []
							}
						]
					},
					{
						name: 'sui-framework-snapshot',
						path: 'crates/sui-framework-snapshot',
						crateNames: ['sui-framework-snapshot'],
						children: [
							{
								name: 'bytecode_snapshot',
								path: 'crates/sui-framework-snapshot/bytecode_snapshot',
								children: [
									{
										name: '10',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/10',
										children: []
									},
									{
										name: '100',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/100',
										children: []
									},
									{
										name: '101',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/101',
										children: []
									},
									{
										name: '102',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/102',
										children: []
									},
									{
										name: '103',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/103',
										children: []
									},
									{
										name: '104',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/104',
										children: []
									},
									{
										name: '106',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/106',
										children: []
									},
									{
										name: '108',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/108',
										children: []
									},
									{
										name: '11',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/11',
										children: []
									},
									{
										name: '110',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/110',
										children: []
									},
									{
										name: '112',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/112',
										children: []
									},
									{
										name: '114',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/114',
										children: []
									},
									{
										name: '116',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/116',
										children: []
									},
									{
										name: '117',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/117',
										children: []
									},
									{
										name: '118',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/118',
										children: []
									},
									{
										name: '119',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/119',
										children: []
									},
									{
										name: '12',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/12',
										children: []
									},
									{
										name: '121',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/121',
										children: []
									},
									{
										name: '122',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/122',
										children: []
									},
									{
										name: '124',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/124',
										children: []
									},
									{
										name: '125',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/125',
										children: []
									},
									{
										name: '127',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/127',
										children: []
									},
									{
										name: '129',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/129',
										children: []
									},
									{
										name: '13',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/13',
										children: []
									},
									{
										name: '130',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/130',
										children: []
									},
									{
										name: '132',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/132',
										children: []
									},
									{
										name: '135',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/135',
										children: []
									},
									{
										name: '136',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/136',
										children: []
									},
									{
										name: '137',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/137',
										children: []
									},
									{
										name: '138',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/138',
										children: []
									},
									{
										name: '139',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/139',
										children: []
									},
									{
										name: '14',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/14',
										children: []
									},
									{
										name: '140',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/140',
										children: []
									},
									{
										name: '142',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/142',
										children: []
									},
									{
										name: '144',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/144',
										children: []
									},
									{
										name: '146',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/146',
										children: []
									},
									{
										name: '15',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/15',
										children: []
									},
									{
										name: '16',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/16',
										children: []
									},
									{
										name: '17',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/17',
										children: []
									},
									{
										name: '18',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/18',
										children: []
									},
									{
										name: '19',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/19',
										children: []
									},
									{
										name: '20',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/20',
										children: []
									},
									{
										name: '21',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/21',
										children: []
									},
									{
										name: '22',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/22',
										children: []
									},
									{
										name: '23',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/23',
										children: []
									},
									{
										name: '24',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/24',
										children: []
									},
									{
										name: '25',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/25',
										children: []
									},
									{
										name: '26',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/26',
										children: []
									},
									{
										name: '27',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/27',
										children: []
									},
									{
										name: '28',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/28',
										children: []
									},
									{
										name: '29',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/29',
										children: []
									},
									{
										name: '3',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/3',
										children: []
									},
									{
										name: '30',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/30',
										children: []
									},
									{
										name: '31',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/31',
										children: []
									},
									{
										name: '32',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/32',
										children: []
									},
									{
										name: '33',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/33',
										children: []
									},
									{
										name: '34',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/34',
										children: []
									},
									{
										name: '35',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/35',
										children: []
									},
									{
										name: '36',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/36',
										children: []
									},
									{
										name: '37',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/37',
										children: []
									},
									{
										name: '38',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/38',
										children: []
									},
									{
										name: '39',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/39',
										children: []
									},
									{
										name: '4',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/4',
										children: []
									},
									{
										name: '40',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/40',
										children: []
									},
									{
										name: '42',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/42',
										children: []
									},
									{
										name: '43',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/43',
										children: []
									},
									{
										name: '44',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/44',
										children: []
									},
									{
										name: '45',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/45',
										children: []
									},
									{
										name: '47',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/47',
										children: []
									},
									{
										name: '48',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/48',
										children: []
									},
									{
										name: '49',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/49',
										children: []
									},
									{
										name: '5',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/5',
										children: []
									},
									{
										name: '51',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/51',
										children: []
									},
									{
										name: '52',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/52',
										children: []
									},
									{
										name: '53',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/53',
										children: []
									},
									{
										name: '54',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/54',
										children: []
									},
									{
										name: '55',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/55',
										children: []
									},
									{
										name: '58',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/58',
										children: []
									},
									{
										name: '6',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/6',
										children: []
									},
									{
										name: '60',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/60',
										children: []
									},
									{
										name: '62',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/62',
										children: []
									},
									{
										name: '65',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/65',
										children: []
									},
									{
										name: '66',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/66',
										children: []
									},
									{
										name: '67',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/67',
										children: []
									},
									{
										name: '68',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/68',
										children: []
									},
									{
										name: '69',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/69',
										children: []
									},
									{
										name: '7',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/7',
										children: []
									},
									{
										name: '70',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/70',
										children: []
									},
									{
										name: '71',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/71',
										children: []
									},
									{
										name: '72',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/72',
										children: []
									},
									{
										name: '73',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/73',
										children: []
									},
									{
										name: '74',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/74',
										children: []
									},
									{
										name: '76',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/76',
										children: []
									},
									{
										name: '77',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/77',
										children: []
									},
									{
										name: '78',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/78',
										children: []
									},
									{
										name: '79',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/79',
										children: []
									},
									{
										name: '8',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/8',
										children: []
									},
									{
										name: '81',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/81',
										children: []
									},
									{
										name: '82',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/82',
										children: []
									},
									{
										name: '84',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/84',
										children: []
									},
									{
										name: '85',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/85',
										children: []
									},
									{
										name: '86',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/86',
										children: []
									},
									{
										name: '88',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/88',
										children: []
									},
									{
										name: '89',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/89',
										children: []
									},
									{
										name: '9',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/9',
										children: []
									},
									{
										name: '90',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/90',
										children: []
									},
									{
										name: '91',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/91',
										children: []
									},
									{
										name: '94',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/94',
										children: []
									},
									{
										name: '95',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/95',
										children: []
									},
									{
										name: '96',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/96',
										children: []
									},
									{
										name: '98',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/98',
										children: []
									},
									{
										name: '99',
										path: 'crates/sui-framework-snapshot/bytecode_snapshot/99',
										children: []
									}
								]
							},
							{
								name: 'src',
								path: 'crates/sui-framework-snapshot/src',
								children: []
							},
							{
								name: 'tests',
								path: 'crates/sui-framework-snapshot/tests',
								children: []
							}
						]
					},
					{
						name: 'sui-framework-tests',
						path: 'crates/sui-framework-tests',
						crateNames: ['sui-framework-tests', 'move_tests'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-framework-tests/src',
								children: []
							},
							{
								name: 'tests',
								path: 'crates/sui-framework-tests/tests',
								children: []
							}
						]
					},
					{
						name: 'sui-futures',
						path: 'crates/sui-futures',
						crateNames: ['sui-futures'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-futures/src',
								children: []
							}
						]
					},
					{
						name: 'sui-genesis-builder',
						path: 'crates/sui-genesis-builder',
						crateNames: ['sui-genesis-builder'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-genesis-builder/src',
								children: []
							}
						]
					},
					{
						name: 'sui-indexer-alt',
						path: 'crates/sui-indexer-alt',
						crateNames: ['sui-indexer-alt'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-indexer-alt/src',
								children: [
									{
										name: 'handlers',
										path: 'crates/sui-indexer-alt/src/handlers',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'sui-indexer-alt-consistent-api',
						path: 'crates/sui-indexer-alt-consistent-api',
						crateNames: ['sui-indexer-alt-consistent-api'],
						children: [
							{
								name: 'proto',
								path: 'crates/sui-indexer-alt-consistent-api/proto',
								children: [
									{
										name: 'sui',
										path: 'crates/sui-indexer-alt-consistent-api/proto/sui',
										children: [
											{
												name: 'rpc',
												path: 'crates/sui-indexer-alt-consistent-api/proto/sui/rpc',
												children: [
													{
														name: 'consistent',
														path: 'crates/sui-indexer-alt-consistent-api/proto/sui/rpc/consistent',
														children: [
															{
																name: 'v1alpha',
																path: 'crates/sui-indexer-alt-consistent-api/proto/sui/rpc/consistent/v1alpha',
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
								name: 'src',
								path: 'crates/sui-indexer-alt-consistent-api/src',
								children: [
									{
										name: 'proto',
										path: 'crates/sui-indexer-alt-consistent-api/src/proto',
										children: [
											{
												name: 'generated',
												path: 'crates/sui-indexer-alt-consistent-api/src/proto/generated',
												children: []
											},
											{
												name: 'rpc',
												path: 'crates/sui-indexer-alt-consistent-api/src/proto/rpc',
												children: [
													{
														name: 'consistent',
														path: 'crates/sui-indexer-alt-consistent-api/src/proto/rpc/consistent',
														children: [
															{
																name: 'v1alpha',
																path: 'crates/sui-indexer-alt-consistent-api/src/proto/rpc/consistent/v1alpha',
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
								path: 'crates/sui-indexer-alt-consistent-api/tests',
								children: []
							}
						]
					},
					{
						name: 'sui-indexer-alt-consistent-store',
						path: 'crates/sui-indexer-alt-consistent-store',
						crateNames: ['sui-indexer-alt-consistent-store'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-indexer-alt-consistent-store/src',
								children: [
									{
										name: 'db',
										path: 'crates/sui-indexer-alt-consistent-store/src/db',
										children: []
									},
									{
										name: 'handlers',
										path: 'crates/sui-indexer-alt-consistent-store/src/handlers',
										children: []
									},
									{
										name: 'restore',
										path: 'crates/sui-indexer-alt-consistent-store/src/restore',
										children: []
									},
									{
										name: 'rpc',
										path: 'crates/sui-indexer-alt-consistent-store/src/rpc',
										children: [
											{
												name: 'consistent_service',
												path: 'crates/sui-indexer-alt-consistent-store/src/rpc/consistent_service',
												children: []
											},
											{
												name: 'middleware',
												path: 'crates/sui-indexer-alt-consistent-store/src/rpc/middleware',
												children: []
											}
										]
									},
									{
										name: 'schema',
										path: 'crates/sui-indexer-alt-consistent-store/src/schema',
										children: []
									},
									{
										name: 'store',
										path: 'crates/sui-indexer-alt-consistent-store/src/store',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'sui-indexer-alt-e2e-tests',
						path: 'crates/sui-indexer-alt-e2e-tests',
						crateNames: ['sui-indexer-alt-e2e-tests', 'transactional_tests'],
						children: [
							{
								name: 'packages',
								path: 'crates/sui-indexer-alt-e2e-tests/packages',
								children: [
									{
										name: 'coin',
										path: 'crates/sui-indexer-alt-e2e-tests/packages/coin',
										children: [
											{
												name: 'sources',
												path: 'crates/sui-indexer-alt-e2e-tests/packages/coin/sources',
												children: []
											}
										]
									},
									{
										name: 'coin_registry',
										path: 'crates/sui-indexer-alt-e2e-tests/packages/coin_registry',
										children: [
											{
												name: 'burn_only',
												path: 'crates/sui-indexer-alt-e2e-tests/packages/coin_registry/burn_only',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-indexer-alt-e2e-tests/packages/coin_registry/burn_only/sources',
														children: []
													}
												]
											},
											{
												name: 'dynamic',
												path: 'crates/sui-indexer-alt-e2e-tests/packages/coin_registry/dynamic',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-indexer-alt-e2e-tests/packages/coin_registry/dynamic/sources',
														children: []
													}
												]
											},
											{
												name: 'fixed_supply',
												path: 'crates/sui-indexer-alt-e2e-tests/packages/coin_registry/fixed_supply',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-indexer-alt-e2e-tests/packages/coin_registry/fixed_supply/sources',
														children: []
													}
												]
											},
											{
												name: 'legacy',
												path: 'crates/sui-indexer-alt-e2e-tests/packages/coin_registry/legacy',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-indexer-alt-e2e-tests/packages/coin_registry/legacy/sources',
														children: []
													}
												]
											},
											{
												name: 'legacy_regulated',
												path: 'crates/sui-indexer-alt-e2e-tests/packages/coin_registry/legacy_regulated',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-indexer-alt-e2e-tests/packages/coin_registry/legacy_regulated/sources',
														children: []
													}
												]
											},
											{
												name: 'regulated',
												path: 'crates/sui-indexer-alt-e2e-tests/packages/coin_registry/regulated',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-indexer-alt-e2e-tests/packages/coin_registry/regulated/sources',
														children: []
													}
												]
											},
											{
												name: 'unknown',
												path: 'crates/sui-indexer-alt-e2e-tests/packages/coin_registry/unknown',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-indexer-alt-e2e-tests/packages/coin_registry/unknown/sources',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'command_results',
										path: 'crates/sui-indexer-alt-e2e-tests/packages/command_results',
										children: [
											{
												name: 'sources',
												path: 'crates/sui-indexer-alt-e2e-tests/packages/command_results/sources',
												children: []
											}
										]
									},
									{
										name: 'emit_event',
										path: 'crates/sui-indexer-alt-e2e-tests/packages/emit_event',
										children: [
											{
												name: 'sources',
												path: 'crates/sui-indexer-alt-e2e-tests/packages/emit_event/sources',
												children: []
											}
										]
									},
									{
										name: 'event',
										path: 'crates/sui-indexer-alt-e2e-tests/packages/event',
										children: [
											{
												name: 'authenticated_event',
												path: 'crates/sui-indexer-alt-e2e-tests/packages/event/authenticated_event',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-indexer-alt-e2e-tests/packages/event/authenticated_event/sources',
														children: []
													}
												]
											},
											{
												name: 'emit_test_event',
												path: 'crates/sui-indexer-alt-e2e-tests/packages/event/emit_test_event',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-indexer-alt-e2e-tests/packages/event/emit_test_event/sources',
														children: []
													}
												]
											},
											{
												name: 'generic_event',
												path: 'crates/sui-indexer-alt-e2e-tests/packages/event/generic_event',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-indexer-alt-e2e-tests/packages/event/generic_event/sources',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'object_wrapping',
										path: 'crates/sui-indexer-alt-e2e-tests/packages/object_wrapping',
										children: [
											{
												name: 'sources',
												path: 'crates/sui-indexer-alt-e2e-tests/packages/object_wrapping/sources',
												children: []
											}
										]
									},
									{
										name: 'package_resolver_test',
										path: 'crates/sui-indexer-alt-e2e-tests/packages/package_resolver_test',
										children: [
											{
												name: 'sources',
												path: 'crates/sui-indexer-alt-e2e-tests/packages/package_resolver_test/sources',
												children: []
											}
										]
									},
									{
										name: 'suins',
										path: 'crates/sui-indexer-alt-e2e-tests/packages/suins',
										children: [
											{
												name: 'sources',
												path: 'crates/sui-indexer-alt-e2e-tests/packages/suins/sources',
												children: []
											}
										]
									},
									{
										name: 'type_limits',
										path: 'crates/sui-indexer-alt-e2e-tests/packages/type_limits',
										children: [
											{
												name: 'sources',
												path: 'crates/sui-indexer-alt-e2e-tests/packages/type_limits/sources',
												children: []
											}
										]
									}
								]
							},
							{
								name: 'src',
								path: 'crates/sui-indexer-alt-e2e-tests/src',
								children: []
							},
							{
								name: 'tests',
								path: 'crates/sui-indexer-alt-e2e-tests/tests',
								children: [
									{
										name: 'graphql',
										path: 'crates/sui-indexer-alt-e2e-tests/tests/graphql',
										children: [
											{
												name: 'addressable',
												path: 'crates/sui-indexer-alt-e2e-tests/tests/graphql/addressable',
												children: []
											},
											{
												name: 'available_range',
												path: 'crates/sui-indexer-alt-e2e-tests/tests/graphql/available_range',
												children: []
											},
											{
												name: 'checkpoints',
												path: 'crates/sui-indexer-alt-e2e-tests/tests/graphql/checkpoints',
												children: []
											},
											{
												name: 'coin_metadata',
												path: 'crates/sui-indexer-alt-e2e-tests/tests/graphql/coin_metadata',
												children: []
											},
											{
												name: 'epochs',
												path: 'crates/sui-indexer-alt-e2e-tests/tests/graphql/epochs',
												children: [
													{
														name: 'end_timestamp',
														path: 'crates/sui-indexer-alt-e2e-tests/tests/graphql/epochs/end_timestamp',
														children: []
													},
													{
														name: 'fund_inflow',
														path: 'crates/sui-indexer-alt-e2e-tests/tests/graphql/epochs/fund_inflow',
														children: []
													},
													{
														name: 'fund_outflow',
														path: 'crates/sui-indexer-alt-e2e-tests/tests/graphql/epochs/fund_outflow',
														children: []
													},
													{
														name: 'fund_size',
														path: 'crates/sui-indexer-alt-e2e-tests/tests/graphql/epochs/fund_size',
														children: []
													},
													{
														name: 'net_inflow',
														path: 'crates/sui-indexer-alt-e2e-tests/tests/graphql/epochs/net_inflow',
														children: []
													},
													{
														name: 'safe_mode',
														path: 'crates/sui-indexer-alt-e2e-tests/tests/graphql/epochs/safe_mode',
														children: []
													},
													{
														name: 'storage_fund',
														path: 'crates/sui-indexer-alt-e2e-tests/tests/graphql/epochs/storage_fund',
														children: []
													},
													{
														name: 'total_checkpoints',
														path: 'crates/sui-indexer-alt-e2e-tests/tests/graphql/epochs/total_checkpoints',
														children: []
													},
													{
														name: 'total_gas_fees',
														path: 'crates/sui-indexer-alt-e2e-tests/tests/graphql/epochs/total_gas_fees',
														children: []
													},
													{
														name: 'total_stake_rewards',
														path: 'crates/sui-indexer-alt-e2e-tests/tests/graphql/epochs/total_stake_rewards',
														children: []
													},
													{
														name: 'total_stake_subsidies',
														path: 'crates/sui-indexer-alt-e2e-tests/tests/graphql/epochs/total_stake_subsidies',
														children: []
													},
													{
														name: 'total_transactions',
														path: 'crates/sui-indexer-alt-e2e-tests/tests/graphql/epochs/total_transactions',
														children: []
													},
													{
														name: 'transactions',
														path: 'crates/sui-indexer-alt-e2e-tests/tests/graphql/epochs/transactions',
														children: []
													},
													{
														name: 'validator_set',
														path: 'crates/sui-indexer-alt-e2e-tests/tests/graphql/epochs/validator_set',
														children: []
													}
												]
											},
											{
												name: 'events',
												path: 'crates/sui-indexer-alt-e2e-tests/tests/graphql/events',
												children: [
													{
														name: 'filter',
														path: 'crates/sui-indexer-alt-e2e-tests/tests/graphql/events/filter',
														children: []
													}
												]
											},
											{
												name: 'move_value',
												path: 'crates/sui-indexer-alt-e2e-tests/tests/graphql/move_value',
												children: []
											},
											{
												name: 'objects',
												path: 'crates/sui-indexer-alt-e2e-tests/tests/graphql/objects',
												children: [
													{
														name: 'display',
														path: 'crates/sui-indexer-alt-e2e-tests/tests/graphql/objects/display',
														children: []
													}
												]
											},
											{
												name: 'packages',
												path: 'crates/sui-indexer-alt-e2e-tests/tests/graphql/packages',
												children: [
													{
														name: 'linkage',
														path: 'crates/sui-indexer-alt-e2e-tests/tests/graphql/packages/linkage',
														children: []
													},
													{
														name: 'modules',
														path: 'crates/sui-indexer-alt-e2e-tests/tests/graphql/packages/modules',
														children: []
													},
													{
														name: 'type_origins',
														path: 'crates/sui-indexer-alt-e2e-tests/tests/graphql/packages/type_origins',
														children: []
													}
												]
											},
											{
												name: 'transaction_effects',
												path: 'crates/sui-indexer-alt-e2e-tests/tests/graphql/transaction_effects',
												children: [
													{
														name: 'execution_error',
														path: 'crates/sui-indexer-alt-e2e-tests/tests/graphql/transaction_effects/execution_error',
														children: []
													}
												]
											},
											{
												name: 'transactions',
												path: 'crates/sui-indexer-alt-e2e-tests/tests/graphql/transactions',
												children: [
													{
														name: 'filter',
														path: 'crates/sui-indexer-alt-e2e-tests/tests/graphql/transactions/filter',
														children: []
													},
													{
														name: 'kind',
														path: 'crates/sui-indexer-alt-e2e-tests/tests/graphql/transactions/kind',
														children: [
															{
																name: 'programmable',
																path: 'crates/sui-indexer-alt-e2e-tests/tests/graphql/transactions/kind/programmable',
																children: []
															}
														]
													}
												]
											}
										]
									},
									{
										name: 'graphql_subscription',
										path: 'crates/sui-indexer-alt-e2e-tests/tests/graphql_subscription',
										children: [
											{
												name: 'snapshots',
												path: 'crates/sui-indexer-alt-e2e-tests/tests/graphql_subscription/snapshots',
												children: []
											},
											{
												name: 'testing',
												path: 'crates/sui-indexer-alt-e2e-tests/tests/graphql_subscription/testing',
												children: []
											}
										]
									},
									{
										name: 'snapshots',
										path: 'crates/sui-indexer-alt-e2e-tests/tests/snapshots',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'sui-indexer-alt-framework',
						path: 'crates/sui-indexer-alt-framework',
						crateNames: ['sui-indexer-alt-framework'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-indexer-alt-framework/src',
								children: [
									{
										name: 'ingestion',
										path: 'crates/sui-indexer-alt-framework/src/ingestion',
										children: []
									},
									{
										name: 'mocks',
										path: 'crates/sui-indexer-alt-framework/src/mocks',
										children: []
									},
									{
										name: 'pipeline',
										path: 'crates/sui-indexer-alt-framework/src/pipeline',
										children: [
											{
												name: 'concurrent',
												path: 'crates/sui-indexer-alt-framework/src/pipeline/concurrent',
												children: []
											},
											{
												name: 'sequential',
												path: 'crates/sui-indexer-alt-framework/src/pipeline/sequential',
												children: []
											}
										]
									},
									{
										name: 'postgres',
										path: 'crates/sui-indexer-alt-framework/src/postgres',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'sui-indexer-alt-framework-store-traits',
						path: 'crates/sui-indexer-alt-framework-store-traits',
						crateNames: ['sui-indexer-alt-framework-store-traits'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-indexer-alt-framework-store-traits/src',
								children: [
									{
										name: 'testing',
										path: 'crates/sui-indexer-alt-framework-store-traits/src/testing',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'sui-indexer-alt-graphql',
						path: 'crates/sui-indexer-alt-graphql',
						crateNames: ['sui-indexer-alt-graphql'],
						children: [
							{
								name: 'assets',
								path: 'crates/sui-indexer-alt-graphql/assets',
								children: []
							},
							{
								name: 'src',
								path: 'crates/sui-indexer-alt-graphql/src',
								children: [
									{
										name: 'api',
										path: 'crates/sui-indexer-alt-graphql/src/api',
										children: [
											{
												name: 'scalars',
												path: 'crates/sui-indexer-alt-graphql/src/api/scalars',
												children: []
											},
											{
												name: 'subscription',
												path: 'crates/sui-indexer-alt-graphql/src/api/subscription',
												children: []
											},
											{
												name: 'types',
												path: 'crates/sui-indexer-alt-graphql/src/api/types',
												children: [
													{
														name: 'checkpoint',
														path: 'crates/sui-indexer-alt-graphql/src/api/types/checkpoint',
														children: []
													},
													{
														name: 'event',
														path: 'crates/sui-indexer-alt-graphql/src/api/types/event',
														children: []
													},
													{
														name: 'ledger_cursor',
														path: 'crates/sui-indexer-alt-graphql/src/api/types/ledger_cursor',
														children: []
													},
													{
														name: 'snapshots',
														path: 'crates/sui-indexer-alt-graphql/src/api/types/snapshots',
														children: []
													},
													{
														name: 'transaction',
														path: 'crates/sui-indexer-alt-graphql/src/api/types/transaction',
														children: []
													},
													{
														name: 'transaction_kind',
														path: 'crates/sui-indexer-alt-graphql/src/api/types/transaction_kind',
														children: [
															{
																name: 'programmable',
																path: 'crates/sui-indexer-alt-graphql/src/api/types/transaction_kind/programmable',
																children: [
																	{
																		name: 'commands',
																		path: 'crates/sui-indexer-alt-graphql/src/api/types/transaction_kind/programmable/commands',
																		children: []
																	},
																	{
																		name: 'inputs',
																		path: 'crates/sui-indexer-alt-graphql/src/api/types/transaction_kind/programmable/inputs',
																		children: []
																	}
																]
															}
														]
													},
													{
														name: 'user_signature',
														path: 'crates/sui-indexer-alt-graphql/src/api/types/user_signature',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'extensions',
										path: 'crates/sui-indexer-alt-graphql/src/extensions',
										children: [
											{
												name: 'query_limits',
												path: 'crates/sui-indexer-alt-graphql/src/extensions/query_limits',
												children: []
											}
										]
									},
									{
										name: 'metrics',
										path: 'crates/sui-indexer-alt-graphql/src/metrics',
										children: []
									},
									{
										name: 'middleware',
										path: 'crates/sui-indexer-alt-graphql/src/middleware',
										children: []
									},
									{
										name: 'snapshots',
										path: 'crates/sui-indexer-alt-graphql/src/snapshots',
										children: []
									},
									{
										name: 'task',
										path: 'crates/sui-indexer-alt-graphql/src/task',
										children: [
											{
												name: 'streaming',
												path: 'crates/sui-indexer-alt-graphql/src/task/streaming',
												children: []
											}
										]
									}
								]
							}
						]
					},
					{
						name: 'sui-indexer-alt-metrics',
						path: 'crates/sui-indexer-alt-metrics',
						crateNames: ['sui-indexer-alt-metrics'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-indexer-alt-metrics/src',
								children: []
							}
						]
					},
					{
						name: 'sui-indexer-alt-object-store',
						path: 'crates/sui-indexer-alt-object-store',
						crateNames: ['sui-indexer-alt-object-store'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-indexer-alt-object-store/src',
								children: []
							}
						]
					},
					{
						name: 'sui-indexer-alt-reader',
						path: 'crates/sui-indexer-alt-reader',
						crateNames: ['sui-indexer-alt-reader'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-indexer-alt-reader/src',
								children: []
							}
						]
					},
					{
						name: 'sui-indexer-alt-schema',
						path: 'crates/sui-indexer-alt-schema',
						crateNames: ['sui-indexer-alt-schema'],
						children: [
							{
								name: 'migrations',
								path: 'crates/sui-indexer-alt-schema/migrations',
								children: [
									{
										name: '00000000000000_diesel_initial_setup',
										path: 'crates/sui-indexer-alt-schema/migrations/00000000000000_diesel_initial_setup',
										children: []
									},
									{
										name: '2024-10-14-123213_checkpoints',
										path: 'crates/sui-indexer-alt-schema/migrations/2024-10-14-123213_checkpoints',
										children: []
									},
									{
										name: '2024-10-15-143704_objects',
										path: 'crates/sui-indexer-alt-schema/migrations/2024-10-15-143704_objects',
										children: []
									},
									{
										name: '2024-10-15-170316_transactions',
										path: 'crates/sui-indexer-alt-schema/migrations/2024-10-15-170316_transactions',
										children: []
									},
									{
										name: '2024-10-16-002409_tx_affected_objects',
										path: 'crates/sui-indexer-alt-schema/migrations/2024-10-16-002409_tx_affected_objects',
										children: []
									},
									{
										name: '2024-10-16-211445_tx_balance_changes',
										path: 'crates/sui-indexer-alt-schema/migrations/2024-10-16-211445_tx_balance_changes',
										children: []
									},
									{
										name: '2024-10-19-113135_ev_indices',
										path: 'crates/sui-indexer-alt-schema/migrations/2024-10-19-113135_ev_indices',
										children: []
									},
									{
										name: '2024-10-21-003426_tx_indices',
										path: 'crates/sui-indexer-alt-schema/migrations/2024-10-21-003426_tx_indices',
										children: []
									},
									{
										name: '2024-10-27-150938_sum_obj_types',
										path: 'crates/sui-indexer-alt-schema/migrations/2024-10-27-150938_sum_obj_types',
										children: []
									},
									{
										name: '2024-10-28-144002_sum_coin_balances',
										path: 'crates/sui-indexer-alt-schema/migrations/2024-10-28-144002_sum_coin_balances',
										children: []
									},
									{
										name: '2024-10-30-142219_obj_versions',
										path: 'crates/sui-indexer-alt-schema/migrations/2024-10-30-142219_obj_versions',
										children: []
									},
									{
										name: '2024-10-30-214852_wal_obj_types',
										path: 'crates/sui-indexer-alt-schema/migrations/2024-10-30-214852_wal_obj_types',
										children: []
									},
									{
										name: '2024-10-30-232206_wal_coin_balances',
										path: 'crates/sui-indexer-alt-schema/migrations/2024-10-30-232206_wal_coin_balances',
										children: []
									},
									{
										name: '2024-10-31-174742_sum_displays',
										path: 'crates/sui-indexer-alt-schema/migrations/2024-10-31-174742_sum_displays',
										children: []
									},
									{
										name: '2024-11-01-153859_kv_protocol_configs',
										path: 'crates/sui-indexer-alt-schema/migrations/2024-11-01-153859_kv_protocol_configs',
										children: []
									},
									{
										name: '2024-11-01-182359_kv_genesis',
										path: 'crates/sui-indexer-alt-schema/migrations/2024-11-01-182359_kv_genesis',
										children: []
									},
									{
										name: '2024-11-02-014903_kv_feature_flags',
										path: 'crates/sui-indexer-alt-schema/migrations/2024-11-02-014903_kv_feature_flags',
										children: []
									},
									{
										name: '2024-11-02-160143_kv_epochs',
										path: 'crates/sui-indexer-alt-schema/migrations/2024-11-02-160143_kv_epochs',
										children: []
									},
									{
										name: '2024-11-25-211949_obj_info',
										path: 'crates/sui-indexer-alt-schema/migrations/2024-11-25-211949_obj_info',
										children: []
									},
									{
										name: '2024-12-03-011506_coin_balance_buckets',
										path: 'crates/sui-indexer-alt-schema/migrations/2024-12-03-011506_coin_balance_buckets',
										children: []
									},
									{
										name: '2024-12-17-162230_drop_sum_wal',
										path: 'crates/sui-indexer-alt-schema/migrations/2024-12-17-162230_drop_sum_wal',
										children: []
									},
									{
										name: '2025-01-02-201724_cp-sequence-number-index-on-kv-transactions',
										path: 'crates/sui-indexer-alt-schema/migrations/2025-01-02-201724_cp-sequence-number-index-on-kv-transactions',
										children: []
									},
									{
										name: '2025-01-16-231500_tx_signatures',
										path: 'crates/sui-indexer-alt-schema/migrations/2025-01-16-231500_tx_signatures',
										children: []
									},
									{
										name: '2025-01-17-180320_cp_signatures',
										path: 'crates/sui-indexer-alt-schema/migrations/2025-01-17-180320_cp_signatures',
										children: []
									},
									{
										name: '2025-01-21-161911_tx_digests_tx_sequence_number',
										path: 'crates/sui-indexer-alt-schema/migrations/2025-01-21-161911_tx_digests_tx_sequence_number',
										children: []
									},
									{
										name: '2025-02-05-232254_coin_balance_buckets_object_id_desc',
										path: 'crates/sui-indexer-alt-schema/migrations/2025-02-05-232254_coin_balance_buckets_object_id_desc',
										children: []
									},
									{
										name: '2025-02-17-182226_tx_digests_tx_digest',
										path: 'crates/sui-indexer-alt-schema/migrations/2025-02-17-182226_tx_digests_tx_digest',
										children: []
									},
									{
										name: '2025-02-17-183604_obj_info_object_id_desc',
										path: 'crates/sui-indexer-alt-schema/migrations/2025-02-17-183604_obj_info_object_id_desc',
										children: []
									},
									{
										name: '2025-03-13-125019_obj_version_deletes',
										path: 'crates/sui-indexer-alt-schema/migrations/2025-03-13-125019_obj_version_deletes',
										children: []
									},
									{
										name: '2025-03-27-234958_cp_sequence_numbers',
										path: 'crates/sui-indexer-alt-schema/migrations/2025-03-27-234958_cp_sequence_numbers',
										children: []
									},
									{
										name: '2025-04-20-224820_kv_packages',
										path: 'crates/sui-indexer-alt-schema/migrations/2025-04-20-224820_kv_packages',
										children: []
									},
									{
										name: '2025-04-29-144444_kv_packages_indices',
										path: 'crates/sui-indexer-alt-schema/migrations/2025-04-29-144444_kv_packages_indices',
										children: []
									},
									{
										name: '2025-04-29-151618_kv_epoch_start_indices',
										path: 'crates/sui-indexer-alt-schema/migrations/2025-04-29-151618_kv_epoch_start_indices',
										children: []
									},
									{
										name: '2025-05-19-231614_consistent-pipelines-deletion-reference-table',
										path: 'crates/sui-indexer-alt-schema/migrations/2025-05-19-231614_consistent-pipelines-deletion-reference-table',
										children: []
									},
									{
										name: '2025-11-11-223114_cp_blooms',
										path: 'crates/sui-indexer-alt-schema/migrations/2025-11-11-223114_cp_blooms',
										children: []
									},
									{
										name: '2025-12-30-173000_cp_bloom_blocks',
										path: 'crates/sui-indexer-alt-schema/migrations/2025-12-30-173000_cp_bloom_blocks',
										children: []
									},
									{
										name: '2026-01-06-000000_bytea_or_function',
										path: 'crates/sui-indexer-alt-schema/migrations/2026-01-06-000000_bytea_or_function',
										children: []
									},
									{
										name: '2026-03-03-020728_drop_obj_info',
										path: 'crates/sui-indexer-alt-schema/migrations/2026-03-03-020728_drop_obj_info',
										children: []
									},
									{
										name: '2026-03-13-202302_drop_coin_balance_buckets',
										path: 'crates/sui-indexer-alt-schema/migrations/2026-03-13-202302_drop_coin_balance_buckets',
										children: []
									},
									{
										name: '2026-05-11-000000_cp_digests',
										path: 'crates/sui-indexer-alt-schema/migrations/2026-05-11-000000_cp_digests',
										children: []
									}
								]
							},
							{
								name: 'src',
								path: 'crates/sui-indexer-alt-schema/src',
								children: [
									{
										name: 'blooms',
										path: 'crates/sui-indexer-alt-schema/src/blooms',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'sui-inverted-index',
						path: 'crates/sui-inverted-index',
						crateNames: ['sui-inverted-index'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-inverted-index/src',
								children: [
									{
										name: 'bitmap_query',
										path: 'crates/sui-inverted-index/src/bitmap_query',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'sui-json',
						path: 'crates/sui-json',
						crateNames: ['sui-json'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-json/src',
								children: []
							}
						]
					},
					{
						name: 'sui-json-rpc-types',
						path: 'crates/sui-json-rpc-types',
						crateNames: ['sui-json-rpc-types'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-json-rpc-types/src',
								children: [
									{
										name: 'displays',
										path: 'crates/sui-json-rpc-types/src/displays',
										children: []
									},
									{
										name: 'unit_tests',
										path: 'crates/sui-json-rpc-types/src/unit_tests',
										children: [
											{
												name: 'snapshots',
												path: 'crates/sui-json-rpc-types/src/unit_tests/snapshots',
												children: []
											}
										]
									}
								]
							},
							{
								name: 'tests',
								path: 'crates/sui-json-rpc-types/tests',
								children: [
									{
										name: 'staged',
										path: 'crates/sui-json-rpc-types/tests/staged',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'sui-keys',
						path: 'crates/sui-keys',
						crateNames: ['sui-keys'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-keys/src',
								children: [
									{
										name: 'unit_tests',
										path: 'crates/sui-keys/src/unit_tests',
										children: [
											{
												name: 'fixtures',
												path: 'crates/sui-keys/src/unit_tests/fixtures',
												children: [
													{
														name: 'external_config',
														path: 'crates/sui-keys/src/unit_tests/fixtures/external_config',
														children: []
													}
												]
											}
										]
									}
								]
							},
							{
								name: 'tests',
								path: 'crates/sui-keys/tests',
								children: []
							}
						]
					},
					{
						name: 'sui-kv-rpc',
						path: 'crates/sui-kv-rpc',
						crateNames: ['sui-kv-rpc'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-kv-rpc/src',
								children: [
									{
										name: 'pipeline',
										path: 'crates/sui-kv-rpc/src/pipeline',
										children: []
									},
									{
										name: 'v2',
										path: 'crates/sui-kv-rpc/src/v2',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'sui-kvstore',
						path: 'crates/sui-kvstore',
						crateNames: ['sui-kvstore'],
						children: [
							{
								name: 'proto',
								path: 'crates/sui-kvstore/proto',
								children: [
									{
										name: 'google',
										path: 'crates/sui-kvstore/proto/google',
										children: [
											{
												name: 'api',
												path: 'crates/sui-kvstore/proto/google/api',
												children: []
											},
											{
												name: 'bigtable',
												path: 'crates/sui-kvstore/proto/google/bigtable',
												children: [
													{
														name: 'v2',
														path: 'crates/sui-kvstore/proto/google/bigtable/v2',
														children: []
													}
												]
											},
											{
												name: 'rpc',
												path: 'crates/sui-kvstore/proto/google/rpc',
												children: []
											},
											{
												name: 'type',
												path: 'crates/sui-kvstore/proto/google/type',
												children: []
											}
										]
									},
									{
										name: 'sui',
										path: 'crates/sui-kvstore/proto/sui',
										children: [
											{
												name: 'kvstore',
												path: 'crates/sui-kvstore/proto/sui/kvstore',
												children: [
													{
														name: 'v1alpha',
														path: 'crates/sui-kvstore/proto/sui/kvstore/v1alpha',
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
								path: 'crates/sui-kvstore/src',
								children: [
									{
										name: 'bigtable',
										path: 'crates/sui-kvstore/src/bigtable',
										children: [
											{
												name: 'client',
												path: 'crates/sui-kvstore/src/bigtable/client',
												children: []
											},
											{
												name: 'proto',
												path: 'crates/sui-kvstore/src/bigtable/proto',
												children: []
											}
										]
									},
									{
										name: 'bin',
										path: 'crates/sui-kvstore/src/bin',
										children: []
									},
									{
										name: 'handlers',
										path: 'crates/sui-kvstore/src/handlers',
										children: [
											{
												name: 'bitmap',
												path: 'crates/sui-kvstore/src/handlers/bitmap',
												children: []
											}
										]
									},
									{
										name: 'rpc',
										path: 'crates/sui-kvstore/src/rpc',
										children: [
											{
												name: 'proto',
												path: 'crates/sui-kvstore/src/rpc/proto',
												children: []
											}
										]
									},
									{
										name: 'store',
										path: 'crates/sui-kvstore/src/store',
										children: [
											{
												name: 'bitmap_committer',
												path: 'crates/sui-kvstore/src/store/bitmap_committer',
												children: []
											}
										]
									},
									{
										name: 'tables',
										path: 'crates/sui-kvstore/src/tables',
										children: []
									}
								]
							},
							{
								name: 'tests',
								path: 'crates/sui-kvstore/tests',
								children: []
							}
						]
					},
					{
						name: 'sui-light-client',
						path: 'crates/sui-light-client',
						crateNames: ['sui-light-client'],
						children: [
							{
								name: 'checkpoints_dir',
								path: 'crates/sui-light-client/checkpoints_dir',
								children: []
							},
							{
								name: 'src',
								path: 'crates/sui-light-client/src',
								children: [
									{
										name: 'authenticated_events',
										path: 'crates/sui-light-client/src/authenticated_events',
										children: []
									},
									{
										name: 'proof',
										path: 'crates/sui-light-client/src/proof',
										children: []
									}
								]
							},
							{
								name: 'test_files',
								path: 'crates/sui-light-client/test_files',
								children: [
									{
										name: 'ocs',
										path: 'crates/sui-light-client/test_files/ocs',
										children: []
									}
								]
							},
							{
								name: 'tests',
								path: 'crates/sui-light-client/tests',
								children: []
							}
						]
					},
					{
						name: 'sui-macros',
						path: 'crates/sui-macros',
						crateNames: ['sui-macros'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-macros/src',
								children: []
							}
						]
					},
					{
						name: 'sui-metric-checker',
						path: 'crates/sui-metric-checker',
						crateNames: ['sui-metric-checker'],
						children: [
							{
								name: 'example',
								path: 'crates/sui-metric-checker/example',
								children: []
							},
							{
								name: 'src',
								path: 'crates/sui-metric-checker/src',
								children: []
							}
						]
					},
					{
						name: 'sui-metrics-push-client',
						path: 'crates/sui-metrics-push-client',
						crateNames: ['sui-metrics-push-client'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-metrics-push-client/src',
								children: []
							}
						]
					},
					{
						name: 'sui-move',
						path: 'crates/sui-move',
						crateNames: ['sui-move'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-move/src',
								children: []
							}
						]
					},
					{
						name: 'sui-move-build',
						path: 'crates/sui-move-build',
						crateNames: ['sui-move-build'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-move-build/src',
								children: [
									{
										name: 'unit_tests',
										path: 'crates/sui-move-build/src/unit_tests',
										children: [
											{
												name: 'data',
												path: 'crates/sui-move-build/src/unit_tests/data',
												children: [
													{
														name: 'no_development_mode',
														path: 'crates/sui-move-build/src/unit_tests/data/no_development_mode',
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
						name: 'sui-move-lsp',
						path: 'crates/sui-move-lsp',
						crateNames: ['sui-move-lsp'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-move-lsp/src',
								children: [
									{
										name: 'bin',
										path: 'crates/sui-move-lsp/src/bin',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'sui-name-service',
						path: 'crates/sui-name-service',
						crateNames: ['sui-name-service'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-name-service/src',
								children: []
							}
						]
					},
					{
						name: 'sui-network',
						path: 'crates/sui-network',
						crateNames: ['sui-network'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-network/src',
								children: [
									{
										name: 'discovery',
										path: 'crates/sui-network/src/discovery',
										children: []
									},
									{
										name: 'randomness',
										path: 'crates/sui-network/src/randomness',
										children: []
									},
									{
										name: 'state_sync',
										path: 'crates/sui-network/src/state_sync',
										children: []
									},
									{
										name: 'validator',
										path: 'crates/sui-network/src/validator',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'sui-node',
						path: 'crates/sui-node',
						crateNames: ['sui-node'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-node/src',
								children: []
							}
						]
					},
					{
						name: 'sui-oracle',
						path: 'crates/sui-oracle',
						crateNames: ['sui-oracle'],
						children: [
							{
								name: 'move',
								path: 'crates/sui-oracle/move',
								children: [
									{
										name: 'oracle',
										path: 'crates/sui-oracle/move/oracle',
										children: [
											{
												name: 'sources',
												path: 'crates/sui-oracle/move/oracle/sources',
												children: []
											}
										]
									}
								]
							},
							{
								name: 'src',
								path: 'crates/sui-oracle/src',
								children: []
							},
							{
								name: 'tests',
								path: 'crates/sui-oracle/tests',
								children: [
									{
										name: 'data',
										path: 'crates/sui-oracle/tests/data',
										children: [
											{
												name: 'Test',
												path: 'crates/sui-oracle/tests/data/Test',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-oracle/tests/data/Test/sources',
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
						name: 'sui-package-alt',
						path: 'crates/sui-package-alt',
						crateNames: ['sui-package-alt'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-package-alt/src',
								children: []
							}
						]
					},
					{
						name: 'sui-package-dump',
						path: 'crates/sui-package-dump',
						crateNames: ['sui-package-dump'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-package-dump/src',
								children: []
							}
						]
					},
					{
						name: 'sui-package-management',
						path: 'crates/sui-package-management',
						crateNames: ['sui-package-management'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-package-management/src',
								children: []
							}
						]
					},
					{
						name: 'sui-package-resolver',
						path: 'crates/sui-package-resolver',
						crateNames: ['sui-package-resolver'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-package-resolver/src',
								children: [
									{
										name: 'snapshots',
										path: 'crates/sui-package-resolver/src/snapshots',
										children: []
									}
								]
							},
							{
								name: 'tests',
								path: 'crates/sui-package-resolver/tests',
								children: [
									{
										name: 'packages',
										path: 'crates/sui-package-resolver/tests/packages',
										children: [
											{
												name: 'a0',
												path: 'crates/sui-package-resolver/tests/packages/a0',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-package-resolver/tests/packages/a0/sources',
														children: []
													}
												]
											},
											{
												name: 'a1',
												path: 'crates/sui-package-resolver/tests/packages/a1',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-package-resolver/tests/packages/a1/sources',
														children: []
													}
												]
											},
											{
												name: 'b0',
												path: 'crates/sui-package-resolver/tests/packages/b0',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-package-resolver/tests/packages/b0/sources',
														children: []
													}
												]
											},
											{
												name: 'c0',
												path: 'crates/sui-package-resolver/tests/packages/c0',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-package-resolver/tests/packages/c0/sources',
														children: []
													}
												]
											},
											{
												name: 'd0',
												path: 'crates/sui-package-resolver/tests/packages/d0',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-package-resolver/tests/packages/d0/sources',
														children: []
													}
												]
											},
											{
												name: 'e0',
												path: 'crates/sui-package-resolver/tests/packages/e0',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-package-resolver/tests/packages/e0/sources',
														children: []
													}
												]
											},
											{
												name: 's0',
												path: 'crates/sui-package-resolver/tests/packages/s0',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-package-resolver/tests/packages/s0/sources',
														children: []
													}
												]
											},
											{
												name: 's1',
												path: 'crates/sui-package-resolver/tests/packages/s1',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-package-resolver/tests/packages/s1/sources',
														children: []
													}
												]
											},
											{
												name: 'std',
												path: 'crates/sui-package-resolver/tests/packages/std',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-package-resolver/tests/packages/std/sources',
														children: []
													}
												]
											},
											{
												name: 'sui',
												path: 'crates/sui-package-resolver/tests/packages/sui',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-package-resolver/tests/packages/sui/sources',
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
						name: 'sui-pg-db',
						path: 'crates/sui-pg-db',
						crateNames: ['sui-pg-db'],
						children: [
							{
								name: 'migrations',
								path: 'crates/sui-pg-db/migrations',
								children: [
									{
										name: '00000000000000_diesel_initial_setup',
										path: 'crates/sui-pg-db/migrations/00000000000000_diesel_initial_setup',
										children: []
									},
									{
										name: '2025-03-28-225607_watermarks',
										path: 'crates/sui-pg-db/migrations/2025-03-28-225607_watermarks',
										children: []
									},
									{
										name: '2026-03-20-081396_watermarks_chain_id',
										path: 'crates/sui-pg-db/migrations/2026-03-20-081396_watermarks_chain_id',
										children: []
									}
								]
							},
							{
								name: 'src',
								path: 'crates/sui-pg-db/src',
								children: [
									{
										name: 'metrics',
										path: 'crates/sui-pg-db/src/metrics',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'sui-proc-macros',
						path: 'crates/sui-proc-macros',
						crateNames: ['sui-proc-macros'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-proc-macros/src',
								children: []
							}
						]
					},
					{
						name: 'sui-prompt',
						path: 'crates/sui-prompt',
						crateNames: ['sui-prompt'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-prompt/src',
								children: [
									{
										name: 'categories',
										path: 'crates/sui-prompt/src/categories',
										children: [
											{
												name: 'audit',
												path: 'crates/sui-prompt/src/categories/audit',
												children: []
											},
											{
												name: 'bytecode',
												path: 'crates/sui-prompt/src/categories/bytecode',
												children: []
											}
										]
									},
									{
										name: 'maintenance',
										path: 'crates/sui-prompt/src/maintenance',
										children: [
											{
												name: 'official-sui-skills',
												path: 'crates/sui-prompt/src/maintenance/official-sui-skills',
												children: []
											},
											{
												name: 'sui-move-security-review',
												path: 'crates/sui-prompt/src/maintenance/sui-move-security-review',
												children: []
											}
										]
									},
									{
										name: 'skills',
										path: 'crates/sui-prompt/src/skills',
										children: [
											{
												name: 'move-bytecode-comprehension',
												path: 'crates/sui-prompt/src/skills/move-bytecode-comprehension',
												children: []
											},
											{
												name: 'official-sui-skills',
												path: 'crates/sui-prompt/src/skills/official-sui-skills',
												children: []
											},
											{
												name: 'sui-and-move-tools',
												path: 'crates/sui-prompt/src/skills/sui-and-move-tools',
												children: []
											},
											{
												name: 'sui-move-security-review',
												path: 'crates/sui-prompt/src/skills/sui-move-security-review',
												children: []
											}
										]
									}
								]
							}
						]
					},
					{
						name: 'sui-protocol-config',
						path: 'crates/sui-protocol-config',
						crateNames: ['sui-protocol-config'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-protocol-config/src',
								children: [
									{
										name: 'snapshots',
										path: 'crates/sui-protocol-config/src/snapshots',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'sui-protocol-config-macros',
						path: 'crates/sui-protocol-config-macros',
						crateNames: ['sui-protocol-config-macros'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-protocol-config-macros/src',
								children: []
							}
						]
					},
					{
						name: 'sui-proxy',
						path: 'crates/sui-proxy',
						crateNames: ['sui-proxy'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-proxy/src',
								children: [
									{
										name: 'data',
										path: 'crates/sui-proxy/src/data',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'sui-replay-2',
						path: 'crates/sui-replay-2',
						crateNames: ['sui-replay-2'],
						children: [
							{
								name: 'examples',
								path: 'crates/sui-replay-2/examples',
								children: []
							},
							{
								name: 'src',
								path: 'crates/sui-replay-2/src',
								children: [
									{
										name: 'artifacts',
										path: 'crates/sui-replay-2/src/artifacts',
										children: []
									},
									{
										name: 'displays',
										path: 'crates/sui-replay-2/src/displays',
										children: []
									},
									{
										name: 'tracing',
										path: 'crates/sui-replay-2/src/tracing',
										children: []
									}
								]
							},
							{
								name: 'tests',
								path: 'crates/sui-replay-2/tests',
								children: [
									{
										name: 'data',
										path: 'crates/sui-replay-2/tests/data',
										children: [
											{
												name: 'offline-replay',
												path: 'crates/sui-replay-2/tests/data/offline-replay',
												children: [
													{
														name: '.sui_data_store',
														path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store',
														children: [
															{
																name: '4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S',
																path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S',
																children: [
																	{
																		name: 'epoch',
																		path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/epoch',
																		children: []
																	},
																	{
																		name: 'objects',
																		path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects',
																		children: [
																			{
																				name: '0x0000000000000000000000000000000000000000000000000000000000000001',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x0000000000000000000000000000000000000000000000000000000000000001',
																				children: []
																			},
																			{
																				name: '0x0000000000000000000000000000000000000000000000000000000000000002',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x0000000000000000000000000000000000000000000000000000000000000002',
																				children: []
																			},
																			{
																				name: '0x0000000000000000000000000000000000000000000000000000000000000003',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x0000000000000000000000000000000000000000000000000000000000000003',
																				children: []
																			},
																			{
																				name: '0x0000000000000000000000000000000000000000000000000000000000000005',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x0000000000000000000000000000000000000000000000000000000000000005',
																				children: []
																			},
																			{
																				name: '0x0000000000000000000000000000000000000000000000000000000000000006',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x0000000000000000000000000000000000000000000000000000000000000006',
																				children: []
																			},
																			{
																				name: '0x0000000000000000000000000000000000000000000000000000000000000008',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x0000000000000000000000000000000000000000000000000000000000000008',
																				children: []
																			},
																			{
																				name: '0x0000000000000000000000000000000000000000000000000000000000000acc',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x0000000000000000000000000000000000000000000000000000000000000acc',
																				children: []
																			},
																			{
																				name: '0x000000000000000000000000000000000000000000000000000000000000dee9',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x000000000000000000000000000000000000000000000000000000000000dee9',
																				children: []
																			},
																			{
																				name: '0x0010e44fe8a9fbe59e2b820c047b0a1b0460ce2342d4c8ca7e414984d7be2a7c',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x0010e44fe8a9fbe59e2b820c047b0a1b0460ce2342d4c8ca7e414984d7be2a7c',
																				children: []
																			},
																			{
																				name: '0x0041f9f9344cac094454cd574e333c4fdb132d7bcc9379bcd4aab485b2a63942',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x0041f9f9344cac094454cd574e333c4fdb132d7bcc9379bcd4aab485b2a63942',
																				children: []
																			},
																			{
																				name: '0x01474e1b4e15163ea50ecfb4e8668d29c79c93424d19c9bd48235c8a9a741f39',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x01474e1b4e15163ea50ecfb4e8668d29c79c93424d19c9bd48235c8a9a741f39',
																				children: []
																			},
																			{
																				name: '0x0169eed3f9c1d1867ad019494325ea87a9c347d838521455cbad371233a6bc43',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x0169eed3f9c1d1867ad019494325ea87a9c347d838521455cbad371233a6bc43',
																				children: []
																			},
																			{
																				name: '0x01f7e7cd5151a73c3e1433e30a593b932ebfa7ee5c41f0e8a298c71100db0dd9',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x01f7e7cd5151a73c3e1433e30a593b932ebfa7ee5c41f0e8a298c71100db0dd9',
																				children: []
																			},
																			{
																				name: '0x01f95cbbbaab54a3870347e3c1de22292c6fcdbe3b97abd200af434dd234f65b',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x01f95cbbbaab54a3870347e3c1de22292c6fcdbe3b97abd200af434dd234f65b',
																				children: []
																			},
																			{
																				name: '0x029c48ebcf3d19ec414f2bb89474ed28d9a875f3708f783b7ddeb854e89a8b60',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x029c48ebcf3d19ec414f2bb89474ed28d9a875f3708f783b7ddeb854e89a8b60',
																				children: []
																			},
																			{
																				name: '0x03637b7b60978ef4389124f7683456f0050ab015a0590d52b6e6cadb342af34a',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x03637b7b60978ef4389124f7683456f0050ab015a0590d52b6e6cadb342af34a',
																				children: []
																			},
																			{
																				name: '0x0388ba99e6db7b98fe5e236d1860f1bb56b860f62dc438980e8d04f002b8c1dc',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x0388ba99e6db7b98fe5e236d1860f1bb56b860f62dc438980e8d04f002b8c1dc',
																				children: []
																			},
																			{
																				name: '0x03ae26c2b853325d26c1782a23eef7da7dc645d68e56c633bf915ac76c6506ae',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x03ae26c2b853325d26c1782a23eef7da7dc645d68e56c633bf915ac76c6506ae',
																				children: []
																			},
																			{
																				name: '0x03bbb757a9d4638488d874a205ddf8c4ead2e102748f7d3c9d79c56a2f09357d',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x03bbb757a9d4638488d874a205ddf8c4ead2e102748f7d3c9d79c56a2f09357d',
																				children: []
																			},
																			{
																				name: '0x03db251ba509a8d5d8777b6338836082335d93eecbdd09a11e190a1cff51c352',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x03db251ba509a8d5d8777b6338836082335d93eecbdd09a11e190a1cff51c352',
																				children: []
																			},
																			{
																				name: '0x0425212a03a6dbb286f8a3ba12e70c10a54a186bfe7c494312e0ae8f4e65cca4',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x0425212a03a6dbb286f8a3ba12e70c10a54a186bfe7c494312e0ae8f4e65cca4',
																				children: []
																			},
																			{
																				name: '0x04e20ddf36af412a4096f9014f4a565af9e812db9a05cc40254846cf6ed0ad91',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x04e20ddf36af412a4096f9014f4a565af9e812db9a05cc40254846cf6ed0ad91',
																				children: []
																			},
																			{
																				name: '0x04e8f40f10f695991a2496036d5637bed80a48b7d968f63863494194fe117f94',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x04e8f40f10f695991a2496036d5637bed80a48b7d968f63863494194fe117f94',
																				children: []
																			},
																			{
																				name: '0x052179a235608f64dcb527dbe6fef0e67e7846c952134ffb24ab4e37cd522677',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x052179a235608f64dcb527dbe6fef0e67e7846c952134ffb24ab4e37cd522677',
																				children: []
																			},
																			{
																				name: '0x0543d489b858b8108561ec75e1b395799673ddea3ccffda7e405533df973031a',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x0543d489b858b8108561ec75e1b395799673ddea3ccffda7e405533df973031a',
																				children: []
																			},
																			{
																				name: '0x059e4c35899e4d4916df10f369cf14aa46fbbfd5a66c4da7545e4254f1609b8a',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x059e4c35899e4d4916df10f369cf14aa46fbbfd5a66c4da7545e4254f1609b8a',
																				children: []
																			},
																			{
																				name: '0x063476f3c49bf2bd40ff43f69e6c82dfc1b2868cade07130d8ecfb54d0f48806',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x063476f3c49bf2bd40ff43f69e6c82dfc1b2868cade07130d8ecfb54d0f48806',
																				children: []
																			},
																			{
																				name: '0x06864a6f921804860930db6ddbe2e16acdf8504495ea7481637a1c8b9a8fe54b',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x06864a6f921804860930db6ddbe2e16acdf8504495ea7481637a1c8b9a8fe54b',
																				children: []
																			},
																			{
																				name: '0x06c649f87160c1d0f9de617211c0a05eabb13de8eac7f6922c05125512c525cc',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x06c649f87160c1d0f9de617211c0a05eabb13de8eac7f6922c05125512c525cc',
																				children: []
																			},
																			{
																				name: '0x079c43d94cb2de899fd1e37c4e947eab3106f707934043e0b246e45ddb95a8b9',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x079c43d94cb2de899fd1e37c4e947eab3106f707934043e0b246e45ddb95a8b9',
																				children: []
																			},
																			{
																				name: '0x092ea9c64bf15b620804d82ccb7fc7d31b897f90c0c6be47b17961ce0e5c6a32',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x092ea9c64bf15b620804d82ccb7fc7d31b897f90c0c6be47b17961ce0e5c6a32',
																				children: []
																			},
																			{
																				name: '0x0acd1d187950450ae3e625375f8067a7802e99a05b6e655e1fec124a0e3c891e',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x0acd1d187950450ae3e625375f8067a7802e99a05b6e655e1fec124a0e3c891e',
																				children: []
																			},
																			{
																				name: '0x0b572349baf4526c92c4e5242306e07a1658fa329ae93d1b9db0fc38b8a592bb',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x0b572349baf4526c92c4e5242306e07a1658fa329ae93d1b9db0fc38b8a592bb',
																				children: []
																			},
																			{
																				name: '0x0bc45c832e9261b048356a3cc8299eb24e79699250b69c3b97cc0e7c866dd294',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x0bc45c832e9261b048356a3cc8299eb24e79699250b69c3b97cc0e7c866dd294',
																				children: []
																			},
																			{
																				name: '0x0c347031c6731ef63ea4e5f402f844c312f7ab02a72a857f73fc7d105d0a1495',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x0c347031c6731ef63ea4e5f402f844c312f7ab02a72a857f73fc7d105d0a1495',
																				children: []
																			},
																			{
																				name: '0x0c4d54655bf4ad8d0815410ec3aed80d5ca7dfba8e8f3b67c73dda51a5fc1c27',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x0c4d54655bf4ad8d0815410ec3aed80d5ca7dfba8e8f3b67c73dda51a5fc1c27',
																				children: []
																			},
																			{
																				name: '0x0da73cd22c0cc4dc8bc0239da2fb592e048815fb36423befe469b3b376405f0f',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x0da73cd22c0cc4dc8bc0239da2fb592e048815fb36423befe469b3b376405f0f',
																				children: []
																			},
																			{
																				name: '0x0df4f02d0e210169cb6d5aabd03c3058328c06f2c4dbb0804faa041159c78443',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x0df4f02d0e210169cb6d5aabd03c3058328c06f2c4dbb0804faa041159c78443',
																				children: []
																			},
																			{
																				name: '0x0dfd091688b0fdce0b778ef1a3558aea0d089e22f9f9926c49cfceb654c03fcf',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x0dfd091688b0fdce0b778ef1a3558aea0d089e22f9f9926c49cfceb654c03fcf',
																				children: []
																			},
																			{
																				name: '0x0e21e5c2bb4f3175f4a929bfa176fa8453ec7f2750294bae372467a90827a0e8',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x0e21e5c2bb4f3175f4a929bfa176fa8453ec7f2750294bae372467a90827a0e8',
																				children: []
																			},
																			{
																				name: '0x0e7bffb9755d3f90be7081ca94cdb3936a515775928e127e4787b74d7036ebf2',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x0e7bffb9755d3f90be7081ca94cdb3936a515775928e127e4787b74d7036ebf2',
																				children: []
																			},
																			{
																				name: '0x0e8f51c255f2448038998640adb33c74bdb57b4ab8fa9bdec559dbc835f4ff0d',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x0e8f51c255f2448038998640adb33c74bdb57b4ab8fa9bdec559dbc835f4ff0d',
																				children: []
																			},
																			{
																				name: '0x0ecbe6fd1283de6b506ebb9eb66a0d6ae7fd329770e572e517efb2519eade544',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x0ecbe6fd1283de6b506ebb9eb66a0d6ae7fd329770e572e517efb2519eade544',
																				children: []
																			},
																			{
																				name: '0x0ee28e0f3d61f1f8783efc73ce58319a292eba0b23a38de308addd0025572537',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x0ee28e0f3d61f1f8783efc73ce58319a292eba0b23a38de308addd0025572537',
																				children: []
																			},
																			{
																				name: '0x0f04952424ae5649f0740753241a358a97f9bb737ee4385e8c19b30c30d11c0c',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x0f04952424ae5649f0740753241a358a97f9bb737ee4385e8c19b30c30d11c0c',
																				children: []
																			},
																			{
																				name: '0x0f2e01f8cb2b6eddc53be4dfe85be6c319677c841bee74780f0d6d5c8f40d9e2',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x0f2e01f8cb2b6eddc53be4dfe85be6c319677c841bee74780f0d6d5c8f40d9e2',
																				children: []
																			},
																			{
																				name: '0x0faf21b90a31e7d9a233be3b16138b23da34a243bb1d2497e0c01a2cc566b310',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x0faf21b90a31e7d9a233be3b16138b23da34a243bb1d2497e0c01a2cc566b310',
																				children: []
																			},
																			{
																				name: '0x1049f2b1bdbca90c1d9140df2dbb431a04b4f4566bd8f6816f449d0308e3e69b',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x1049f2b1bdbca90c1d9140df2dbb431a04b4f4566bd8f6816f449d0308e3e69b',
																				children: []
																			},
																			{
																				name: '0x106db4598076bf9d3ed832e267c0bf8208d23a49c9d9ac6d58c0d3549cbdf7e8',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x106db4598076bf9d3ed832e267c0bf8208d23a49c9d9ac6d58c0d3549cbdf7e8',
																				children: []
																			},
																			{
																				name: '0x10c98b7a3d98eb48db887ccca1a982f7ac6206b19b0edf0bd12fa238e5159b5d',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x10c98b7a3d98eb48db887ccca1a982f7ac6206b19b0edf0bd12fa238e5159b5d',
																				children: []
																			},
																			{
																				name: '0x10cd0f1d830557ec565ca2efa018dcede8a9afcdfde98019e0c8c7726edd91f5',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x10cd0f1d830557ec565ca2efa018dcede8a9afcdfde98019e0c8c7726edd91f5',
																				children: []
																			},
																			{
																				name: '0x10cfc5ddd63abcd9c48810695bf9b000ae2751ed78b5240656633e34d7d583d1',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x10cfc5ddd63abcd9c48810695bf9b000ae2751ed78b5240656633e34d7d583d1',
																				children: []
																			},
																			{
																				name: '0x1141b2798c8c1aa63cbf3c3958a536578efd4ff1e184b779a873d3e54ddac7b0',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x1141b2798c8c1aa63cbf3c3958a536578efd4ff1e184b779a873d3e54ddac7b0',
																				children: []
																			},
																			{
																				name: '0x116a8b7a1f42149593ce1bdb57428ceb2830a2ebefcf7784edf3beaf14d653f1',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x116a8b7a1f42149593ce1bdb57428ceb2830a2ebefcf7784edf3beaf14d653f1',
																				children: []
																			},
																			{
																				name: '0x1221a69ef1e1a4415bb3412fee176640b5cfbc76f1807ec821b4bbf0e82f9839',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x1221a69ef1e1a4415bb3412fee176640b5cfbc76f1807ec821b4bbf0e82f9839',
																				children: []
																			},
																			{
																				name: '0x12936bef50c5ce93fd6e0ec805ac760660d7c5c58a860e920a6fd8ff47c26af8',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x12936bef50c5ce93fd6e0ec805ac760660d7c5c58a860e920a6fd8ff47c26af8',
																				children: []
																			},
																			{
																				name: '0x129b54fe2b52b5b644957f384299d6b1468170a44e622aa3961b3ed14df69a7a',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x129b54fe2b52b5b644957f384299d6b1468170a44e622aa3961b3ed14df69a7a',
																				children: []
																			},
																			{
																				name: '0x12e0d6a87f8d85d86e24a0f7538fecc825006efd9f967706d94deed9e69eef7d',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x12e0d6a87f8d85d86e24a0f7538fecc825006efd9f967706d94deed9e69eef7d',
																				children: []
																			},
																			{
																				name: '0x13c32d46d702a6351234249dabb6cb6b21f60f8e89f9926468188c69919c5ce9',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x13c32d46d702a6351234249dabb6cb6b21f60f8e89f9926468188c69919c5ce9',
																				children: []
																			},
																			{
																				name: '0x149dfacb89b8d9e3103702b2cb3f7e12c5b404f74709bac68ae3eb466d13e182',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x149dfacb89b8d9e3103702b2cb3f7e12c5b404f74709bac68ae3eb466d13e182',
																				children: []
																			},
																			{
																				name: '0x14fcb572387894b634515c14c23ca12398b956bd7561294f5f38d632d1b68a28',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x14fcb572387894b634515c14c23ca12398b956bd7561294f5f38d632d1b68a28',
																				children: []
																			},
																			{
																				name: '0x155c2d0844ca62a422c1e6020f503d1d812a574c9e249aa6ace9eb4a4cc072d6',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x155c2d0844ca62a422c1e6020f503d1d812a574c9e249aa6ace9eb4a4cc072d6',
																				children: []
																			},
																			{
																				name: '0x1575034d2729907aefca1ac757d6ccfcd3fc7e9e77927523c06007d8353ad836',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x1575034d2729907aefca1ac757d6ccfcd3fc7e9e77927523c06007d8353ad836',
																				children: []
																			},
																			{
																				name: '0x15dbcac854b1fc68fc9467dbd9ab34270447aabd8cc0e04a5864d95ccb86b74a',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x15dbcac854b1fc68fc9467dbd9ab34270447aabd8cc0e04a5864d95ccb86b74a',
																				children: []
																			},
																			{
																				name: '0x15e1f6ac7f26e62f621e099852a034ae7730b0be7ef9a8aed89e1b69402895a5',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x15e1f6ac7f26e62f621e099852a034ae7730b0be7ef9a8aed89e1b69402895a5',
																				children: []
																			},
																			{
																				name: '0x15e3a120975b4a3bf19d5b7c6857c8eac2466287f27a5ebded540bcae4bfc7e7',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x15e3a120975b4a3bf19d5b7c6857c8eac2466287f27a5ebded540bcae4bfc7e7',
																				children: []
																			},
																			{
																				name: '0x15e7bdaba75b7e06fa58e03bc048cc229a905ff70674cf05c73a4a8734d33629',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x15e7bdaba75b7e06fa58e03bc048cc229a905ff70674cf05c73a4a8734d33629',
																				children: []
																			},
																			{
																				name: '0x15f8ff11852f0328c04baa5a726d8b0dabd97c0ddc61dfe0c2b10d08182142cf',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x15f8ff11852f0328c04baa5a726d8b0dabd97c0ddc61dfe0c2b10d08182142cf',
																				children: []
																			},
																			{
																				name: '0x1652cb5233d38eca2e6d7e8ee9cb3ac671b309f5108da33221ced9dcf4d7b975',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x1652cb5233d38eca2e6d7e8ee9cb3ac671b309f5108da33221ced9dcf4d7b975',
																				children: []
																			},
																			{
																				name: '0x16acb5a1aa70304e38fcdfc4dacd7edde8f72485c45495d42771e4c3cfb7f9a1',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x16acb5a1aa70304e38fcdfc4dacd7edde8f72485c45495d42771e4c3cfb7f9a1',
																				children: []
																			},
																			{
																				name: '0x178cc39423c28804b7263499b8f28cf84a05336cb6362e74d33451a487f15d4d',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x178cc39423c28804b7263499b8f28cf84a05336cb6362e74d33451a487f15d4d',
																				children: []
																			},
																			{
																				name: '0x17c74391ce3667ff36d4086bc162eb7eeb4eed15b219269478c95cfbf8e0254f',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x17c74391ce3667ff36d4086bc162eb7eeb4eed15b219269478c95cfbf8e0254f',
																				children: []
																			},
																			{
																				name: '0x183af2adf115f331105825ae63e1d7d3c848d67beb4d60bc36208a90a5e92f4b',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x183af2adf115f331105825ae63e1d7d3c848d67beb4d60bc36208a90a5e92f4b',
																				children: []
																			},
																			{
																				name: '0x1840b0629ddd4975701790da552d09b35025deabfa30135dff5ad4cba87f1bd6',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x1840b0629ddd4975701790da552d09b35025deabfa30135dff5ad4cba87f1bd6',
																				children: []
																			},
																			{
																				name: '0x184a292d5cf792044af5e26f001e4c879ec64b7a3457a8bc90a0cd77e8839284',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x184a292d5cf792044af5e26f001e4c879ec64b7a3457a8bc90a0cd77e8839284',
																				children: []
																			},
																			{
																				name: '0x187d55dec0b1804ea62fccaed0bdc0b7e4df82f765a3aa3d263205c45e51a696',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x187d55dec0b1804ea62fccaed0bdc0b7e4df82f765a3aa3d263205c45e51a696',
																				children: []
																			},
																			{
																				name: '0x187dff2d8f3158dacc290897b8337ce092e3b14dae3baf8373dfdf96cbf755df',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x187dff2d8f3158dacc290897b8337ce092e3b14dae3baf8373dfdf96cbf755df',
																				children: []
																			},
																			{
																				name: '0x19231aa1f5a57de831a1fc173cc7a0f4fd86dfe0585514ab61deb82a76a3bb41',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x19231aa1f5a57de831a1fc173cc7a0f4fd86dfe0585514ab61deb82a76a3bb41',
																				children: []
																			},
																			{
																				name: '0x19429e9f50756f4b36f252334dbe3533bee9222e21357a062e04c21c951c4fd5',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x19429e9f50756f4b36f252334dbe3533bee9222e21357a062e04c21c951c4fd5',
																				children: []
																			},
																			{
																				name: '0x195758f6b541ecaf4b2ab77daf7378a7a5818dd6a5857af6ce1f21a1b140f51d',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x195758f6b541ecaf4b2ab77daf7378a7a5818dd6a5857af6ce1f21a1b140f51d',
																				children: []
																			},
																			{
																				name: '0x1978ff52f928a66cc03d32cd4510bca89c8df885c527961cd8362dc512c2c7fb',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x1978ff52f928a66cc03d32cd4510bca89c8df885c527961cd8362dc512c2c7fb',
																				children: []
																			},
																			{
																				name: '0x19b15eaedfeae20f5edcfc65678455ef91de5b9cf9729771c8f8183ba1b9dfa5',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x19b15eaedfeae20f5edcfc65678455ef91de5b9cf9729771c8f8183ba1b9dfa5',
																				children: []
																			},
																			{
																				name: '0x19c901168e8f09014b54244e23f4bc9ccd38be99a5ea98e6a5ce6e715f7f6112',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x19c901168e8f09014b54244e23f4bc9ccd38be99a5ea98e6a5ce6e715f7f6112',
																				children: []
																			},
																			{
																				name: '0x19e6ea7f5ced4f090e20da794cc80349a03e638940ddb95155a4e301f5f4967c',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x19e6ea7f5ced4f090e20da794cc80349a03e638940ddb95155a4e301f5f4967c',
																				children: []
																			},
																			{
																				name: '0x1a4e0fdbfaf7ce40a235ef3049111fed203f18d4882a615393cd6d8a244bc75d',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x1a4e0fdbfaf7ce40a235ef3049111fed203f18d4882a615393cd6d8a244bc75d',
																				children: []
																			},
																			{
																				name: '0x1a63cd747640897e87787688b5c114e83686f7dae92fa4102bfe11222ed35ead',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x1a63cd747640897e87787688b5c114e83686f7dae92fa4102bfe11222ed35ead',
																				children: []
																			},
																			{
																				name: '0x1aa2497f14d27b2d7c2ebd9dd607cda0279dc4d54a57e3a8476a1236474b6567',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x1aa2497f14d27b2d7c2ebd9dd607cda0279dc4d54a57e3a8476a1236474b6567',
																				children: []
																			},
																			{
																				name: '0x1af3e42d7ff3bdbcea5748176e4167ff69efda9d3a0e0f2558fccc7974d4f1ba',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x1af3e42d7ff3bdbcea5748176e4167ff69efda9d3a0e0f2558fccc7974d4f1ba',
																				children: []
																			},
																			{
																				name: '0x1b01552327ec8d3fcb87327933893c4fc4fa3e9cd82f5050839254bb86094c12',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x1b01552327ec8d3fcb87327933893c4fc4fa3e9cd82f5050839254bb86094c12',
																				children: []
																			},
																			{
																				name: '0x1b7d27ee064de96c7281bc718214262f1dcf094cce5d6cea637be55a6f62287e',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x1b7d27ee064de96c7281bc718214262f1dcf094cce5d6cea637be55a6f62287e',
																				children: []
																			},
																			{
																				name: '0x1cebfe6ca4338eed67566113580c3f76be5f9e3b7a2a73533b931a40927f48b0',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x1cebfe6ca4338eed67566113580c3f76be5f9e3b7a2a73533b931a40927f48b0',
																				children: []
																			},
																			{
																				name: '0x1cf6016f855153e867c415e194994ddad72f58d4134dd50f1007d04a5d48eec1',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x1cf6016f855153e867c415e194994ddad72f58d4134dd50f1007d04a5d48eec1',
																				children: []
																			},
																			{
																				name: '0x1e4a13a0494d5facdbe8473e74127b838c2d446ecec0ce262e2eddafa77259cb',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x1e4a13a0494d5facdbe8473e74127b838c2d446ecec0ce262e2eddafa77259cb',
																				children: []
																			},
																			{
																				name: '0x1e4a15fc54179591b8decda3e835fa8495035542722721cf4c0e19967f835543',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x1e4a15fc54179591b8decda3e835fa8495035542722721cf4c0e19967f835543',
																				children: []
																			},
																			{
																				name: '0x1e937a02c468aabeed0a50d05a834d560d93d8a0868f6eb71dd198afbdfb63ef',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x1e937a02c468aabeed0a50d05a834d560d93d8a0868f6eb71dd198afbdfb63ef',
																				children: []
																			},
																			{
																				name: '0x1eabed72c53feb3805120a081dc15963c204dc8d091542592abaf7a35689b2fb',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x1eabed72c53feb3805120a081dc15963c204dc8d091542592abaf7a35689b2fb',
																				children: []
																			},
																			{
																				name: '0x1ee7b04f04ef049a6d711d0c0446d7b67b63c27c1397efa9536145085a4d1b7c',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x1ee7b04f04ef049a6d711d0c0446d7b67b63c27c1397efa9536145085a4d1b7c',
																				children: []
																			},
																			{
																				name: '0x1f7045645ac296ca5c7f3c3961db463d4090d6ae17435b9140586300e6a9a0c9',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x1f7045645ac296ca5c7f3c3961db463d4090d6ae17435b9140586300e6a9a0c9',
																				children: []
																			},
																			{
																				name: '0x1f9310238ee9298fb703c3419030b35b22bb1cc37113e3bb5007c99aec79e5b8',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x1f9310238ee9298fb703c3419030b35b22bb1cc37113e3bb5007c99aec79e5b8',
																				children: []
																			},
																			{
																				name: '0x1fad09c3451ee4a6bf64afd5f1bade09c1f5aa65106d00470623a9122b0c11c1',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x1fad09c3451ee4a6bf64afd5f1bade09c1f5aa65106d00470623a9122b0c11c1',
																				children: []
																			},
																			{
																				name: '0x1fd72cc7f2ffae24e7c253d6414c29eeb1a4c53c9c267bb12867e14bcecd03b1',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x1fd72cc7f2ffae24e7c253d6414c29eeb1a4c53c9c267bb12867e14bcecd03b1',
																				children: []
																			},
																			{
																				name: '0x1fd75ee992167e8f933c8c881eaa78344e6dfc6f6e01db8c1b5a7f345162ae76',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x1fd75ee992167e8f933c8c881eaa78344e6dfc6f6e01db8c1b5a7f345162ae76',
																				children: []
																			},
																			{
																				name: '0x201e00fada44f4ed8a9d74e326329e7da9c8f885f5fea119fd27a09d08112acc',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x201e00fada44f4ed8a9d74e326329e7da9c8f885f5fea119fd27a09d08112acc',
																				children: []
																			},
																			{
																				name: '0x203728f46eb10d19f8f8081db849c86aa8f2a19341b7fd84d7a0e74f053f6242',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x203728f46eb10d19f8f8081db849c86aa8f2a19341b7fd84d7a0e74f053f6242',
																				children: []
																			},
																			{
																				name: '0x20b3575da6ba9ae6a34940ae4bf2c052f47939401c87418415bcba21b17de1d3',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x20b3575da6ba9ae6a34940ae4bf2c052f47939401c87418415bcba21b17de1d3',
																				children: []
																			},
																			{
																				name: '0x2140a7c7d62df61d24f7b0157d33c8a9d21c7d8f95b443467d660be5dc40b2a2',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x2140a7c7d62df61d24f7b0157d33c8a9d21c7d8f95b443467d660be5dc40b2a2',
																				children: []
																			},
																			{
																				name: '0x21885db7fcd041644b7a3ebac089a47a13f9b5e0350840af02d2bfce486f6daf',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x21885db7fcd041644b7a3ebac089a47a13f9b5e0350840af02d2bfce486f6daf',
																				children: []
																			},
																			{
																				name: '0x22024b280fb235e70cd6213815d6ec9f90fcde3b6f6296b5afd6e4306c16b04a',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x22024b280fb235e70cd6213815d6ec9f90fcde3b6f6296b5afd6e4306c16b04a',
																				children: []
																			},
																			{
																				name: '0x223a723688f7864edca3941364e9ca8726f7ad01763fd38555ff2606a27b33ba',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x223a723688f7864edca3941364e9ca8726f7ad01763fd38555ff2606a27b33ba',
																				children: []
																			},
																			{
																				name: '0x225a5eb5c580cb6b6c44ffd60c4d79021e79c5a6cea7eb3e60962ee5f9bc6cb2',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x225a5eb5c580cb6b6c44ffd60c4d79021e79c5a6cea7eb3e60962ee5f9bc6cb2',
																				children: []
																			},
																			{
																				name: '0x231e58ef8d18b8170ff9b605031859fb086d9aba58beee17442c2c4df0e2925c',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x231e58ef8d18b8170ff9b605031859fb086d9aba58beee17442c2c4df0e2925c',
																				children: []
																			},
																			{
																				name: '0x2375a0b1ec12010aaea3b2545acfa2ad34cfbba03ce4b59f4c39e1e25eed1b2a',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x2375a0b1ec12010aaea3b2545acfa2ad34cfbba03ce4b59f4c39e1e25eed1b2a',
																				children: []
																			},
																			{
																				name: '0x24100ddc0a0ee59b58c64971d16ce118f652f28c1900fb4cfaf4166bb9f0040e',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x24100ddc0a0ee59b58c64971d16ce118f652f28c1900fb4cfaf4166bb9f0040e',
																				children: []
																			},
																			{
																				name: '0x248b590ed5ac502eeca27d03191a52b484c317ad2bc7581417952271608579ba',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x248b590ed5ac502eeca27d03191a52b484c317ad2bc7581417952271608579ba',
																				children: []
																			},
																			{
																				name: '0x24b49c55c512d04809eb108fe5566fd311a5daae175cdcf36bd45b9756e1f8bc',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x24b49c55c512d04809eb108fe5566fd311a5daae175cdcf36bd45b9756e1f8bc',
																				children: []
																			},
																			{
																				name: '0x252a556a489600d527d1e940707fa7fe59ff44e4b0b788365447ec5ffa667abe',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x252a556a489600d527d1e940707fa7fe59ff44e4b0b788365447ec5ffa667abe',
																				children: []
																			},
																			{
																				name: '0x2545695811bdc485777e15cfe1f659bbcf9a64da82fbb1f5b5555e6185d7d10f',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x2545695811bdc485777e15cfe1f659bbcf9a64da82fbb1f5b5555e6185d7d10f',
																				children: []
																			},
																			{
																				name: '0x25a314bb74d4b47cc28d64d5a74ff4332a056fa6a259dd445ea13dc14dbca693',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x25a314bb74d4b47cc28d64d5a74ff4332a056fa6a259dd445ea13dc14dbca693',
																				children: []
																			},
																			{
																				name: '0x25ebb9a7c50eb17b3fa9c5a30fb8b5ad8f97caaf4928943acbcff7153dfee5e3',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x25ebb9a7c50eb17b3fa9c5a30fb8b5ad8f97caaf4928943acbcff7153dfee5e3',
																				children: []
																			},
																			{
																				name: '0x2618aec300464448473aa4a3e92f5d6762d5cd0700ec537f78922f509fa6609d',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x2618aec300464448473aa4a3e92f5d6762d5cd0700ec537f78922f509fa6609d',
																				children: []
																			},
																			{
																				name: '0x2638a6942a666003b1b51b9f4d7c467048e02f3760a93529f5b3a342eea6dbe9',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x2638a6942a666003b1b51b9f4d7c467048e02f3760a93529f5b3a342eea6dbe9',
																				children: []
																			},
																			{
																				name: '0x26c72bf5494dddce221176f8ade1a4e30e6e42e1e962c18a2cdb06b05afe0326',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x26c72bf5494dddce221176f8ade1a4e30e6e42e1e962c18a2cdb06b05afe0326',
																				children: []
																			},
																			{
																				name: '0x26efee2b51c911237888e5dc6702868abca3c7ac12c53f76ef8eba0697695e3d',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x26efee2b51c911237888e5dc6702868abca3c7ac12c53f76ef8eba0697695e3d',
																				children: []
																			},
																			{
																				name: '0x28229133b4a3cbc2b757872f254c4d21c92c891a4f95701ba81973acb8478a6d',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x28229133b4a3cbc2b757872f254c4d21c92c891a4f95701ba81973acb8478a6d',
																				children: []
																			},
																			{
																				name: '0x28e8719f105b8d5eef84282e308b5b98401ce99ec9a8b79f9efcb6771f865c8b',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x28e8719f105b8d5eef84282e308b5b98401ce99ec9a8b79f9efcb6771f865c8b',
																				children: []
																			},
																			{
																				name: '0x29327669d444c97c35435cace66562c60ca6bc0a01396dc352338bea9e18e3d4',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x29327669d444c97c35435cace66562c60ca6bc0a01396dc352338bea9e18e3d4',
																				children: []
																			},
																			{
																				name: '0x294d0b728cb56759a6686ea0ca672a8f7e66f84f0a426a490377ed939f0ef604',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x294d0b728cb56759a6686ea0ca672a8f7e66f84f0a426a490377ed939f0ef604',
																				children: []
																			},
																			{
																				name: '0x2a4236cbd94d67395f1320dd10faa41f28268db468bb8a8f3f62881821550f78',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x2a4236cbd94d67395f1320dd10faa41f28268db468bb8a8f3f62881821550f78',
																				children: []
																			},
																			{
																				name: '0x2b15f909cd2bb11bce3be0e09fc3983bb1f0b8e82eaa9ce310949baf1503c8f5',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x2b15f909cd2bb11bce3be0e09fc3983bb1f0b8e82eaa9ce310949baf1503c8f5',
																				children: []
																			},
																			{
																				name: '0x2b6602099970374cf58a2a1b9d96f005fccceb81e92eb059873baf420eb6c717',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x2b6602099970374cf58a2a1b9d96f005fccceb81e92eb059873baf420eb6c717',
																				children: []
																			},
																			{
																				name: '0x2bc702b80520e6060540ba65d21dd1d49c0008cb61d80a08e30dfc76223e9e09',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x2bc702b80520e6060540ba65d21dd1d49c0008cb61d80a08e30dfc76223e9e09',
																				children: []
																			},
																			{
																				name: '0x2be480ecacad0b73d91abb4d387bf37d79d19f6a390d61e462c39480b8380d3d',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x2be480ecacad0b73d91abb4d387bf37d79d19f6a390d61e462c39480b8380d3d',
																				children: []
																			},
																			{
																				name: '0x2c8565f2d318db00d82c9d58d645e37cd8da307bed386cc5e8738f8cfdeb57ce',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x2c8565f2d318db00d82c9d58d645e37cd8da307bed386cc5e8738f8cfdeb57ce',
																				children: []
																			},
																			{
																				name: '0x2c8d603bc51326b8c13cef9dd07031a408a48dddb541963357661df5d3204809',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x2c8d603bc51326b8c13cef9dd07031a408a48dddb541963357661df5d3204809',
																				children: []
																			},
																			{
																				name: '0x2d1dcb53ccda1c2c8c1098ce7411470d970fe2d9be1eebc0f7571e1f00984930',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x2d1dcb53ccda1c2c8c1098ce7411470d970fe2d9be1eebc0f7571e1f00984930',
																				children: []
																			},
																			{
																				name: '0x2d215d4281699842ed32302c18970cadb9429e4547d321122545fb62a6994d37',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x2d215d4281699842ed32302c18970cadb9429e4547d321122545fb62a6994d37',
																				children: []
																			},
																			{
																				name: '0x2de81c0f5cc2aa176da9f093834efbf846d581afa46516bf4952b6efd3a44992',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x2de81c0f5cc2aa176da9f093834efbf846d581afa46516bf4952b6efd3a44992',
																				children: []
																			},
																			{
																				name: '0x2e042f284d28812f2f5a4f7d045f14cfb36341443af182a1d097cc0c439c3eef',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x2e042f284d28812f2f5a4f7d045f14cfb36341443af182a1d097cc0c439c3eef',
																				children: []
																			},
																			{
																				name: '0x2ee9ea20819f1c89a7049156d9fad3226386667258a6386c54f5f425f6b56e43',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x2ee9ea20819f1c89a7049156d9fad3226386667258a6386c54f5f425f6b56e43',
																				children: []
																			},
																			{
																				name: '0x2f6afbc7167f6d027d94d27221e7fec03752b97a783935d48dfaf80f1f47f737',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x2f6afbc7167f6d027d94d27221e7fec03752b97a783935d48dfaf80f1f47f737',
																				children: []
																			},
																			{
																				name: '0x2f84c40e931547f0cf0610d97194f2e6a9fea47da57aafe103cd4d9ce724fcda',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x2f84c40e931547f0cf0610d97194f2e6a9fea47da57aafe103cd4d9ce724fcda',
																				children: []
																			},
																			{
																				name: '0x2f8f6d5da7f13ea37daa397724280483ed062769813b6f31e9788e59cc88994d',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x2f8f6d5da7f13ea37daa397724280483ed062769813b6f31e9788e59cc88994d',
																				children: []
																			},
																			{
																				name: '0x2fafec26cc6a73dfefacaf002d1b91714af440c2ff52bdecf37b14716f0a6eb0',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x2fafec26cc6a73dfefacaf002d1b91714af440c2ff52bdecf37b14716f0a6eb0',
																				children: []
																			},
																			{
																				name: '0x2febc367957327931b60f45fcc6feab8d5a166cf21f124ced647865180da298b',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x2febc367957327931b60f45fcc6feab8d5a166cf21f124ced647865180da298b',
																				children: []
																			},
																			{
																				name: '0x30003e25c8a015519255ef1ebf8fef8534183fe20bb6fba16451767cfc746708',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x30003e25c8a015519255ef1ebf8fef8534183fe20bb6fba16451767cfc746708',
																				children: []
																			},
																			{
																				name: '0x3033ee1463b74e38667379ad9ad7e93800b80e4c7557ef3f5ea53d37b6b7966d',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x3033ee1463b74e38667379ad9ad7e93800b80e4c7557ef3f5ea53d37b6b7966d',
																				children: []
																			},
																			{
																				name: '0x308eddcd8befae1d81ab1dd27a331899f3c78821161642802713fd2fdccd4fab',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x308eddcd8befae1d81ab1dd27a331899f3c78821161642802713fd2fdccd4fab',
																				children: []
																			},
																			{
																				name: '0x30fcd8b3436c6ee61fd2d9e530977122507ec39e7bf9eff7e60c75d3a3a43985',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x30fcd8b3436c6ee61fd2d9e530977122507ec39e7bf9eff7e60c75d3a3a43985',
																				children: []
																			},
																			{
																				name: '0x31370526ddd8a001471ae4f2c36ce611ce1cee9b0f83f5d4ebf4338586948f50',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x31370526ddd8a001471ae4f2c36ce611ce1cee9b0f83f5d4ebf4338586948f50',
																				children: []
																			},
																			{
																				name: '0x31d6734f528ec7179782abefc043126fcf13a29ef6cd5f1a9ac4aa50fdea06ce',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x31d6734f528ec7179782abefc043126fcf13a29ef6cd5f1a9ac4aa50fdea06ce',
																				children: []
																			},
																			{
																				name: '0x3302d53a775e51f25d37a313ef5569cc28917bb8f0bf9e1653079f91ff96fbeb',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x3302d53a775e51f25d37a313ef5569cc28917bb8f0bf9e1653079f91ff96fbeb',
																				children: []
																			},
																			{
																				name: '0x337f4f4f6567fcd778d5454f27c16c70e2f274cc6377ea6249ddf491482ef497',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x337f4f4f6567fcd778d5454f27c16c70e2f274cc6377ea6249ddf491482ef497',
																				children: []
																			},
																			{
																				name: '0x3388ee0fa711fbf429841c1b9403e6693615a22949f7d02907ac14d39c724a34',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x3388ee0fa711fbf429841c1b9403e6693615a22949f7d02907ac14d39c724a34',
																				children: []
																			},
																			{
																				name: '0x33ade0f3aecbefb895cab265dc2adaa57c3f97828361cd67f5d485300ec26d9f',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x33ade0f3aecbefb895cab265dc2adaa57c3f97828361cd67f5d485300ec26d9f',
																				children: []
																			},
																			{
																				name: '0x33e91995b9950ec97fe5a95bdec59696c39ac5e736f8869fafa35df0bd26edbb',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x33e91995b9950ec97fe5a95bdec59696c39ac5e736f8869fafa35df0bd26edbb',
																				children: []
																			},
																			{
																				name: '0x33ec64e9bb369bf045ddc198c81adbf2acab424da37465d95296ee02045d2b17',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x33ec64e9bb369bf045ddc198c81adbf2acab424da37465d95296ee02045d2b17',
																				children: []
																			},
																			{
																				name: '0x347290615d6e53d99faecbf25de746aeb76ebaad22ac305d05815792760d55b2',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x347290615d6e53d99faecbf25de746aeb76ebaad22ac305d05815792760d55b2',
																				children: []
																			},
																			{
																				name: '0x3492c874c1e3b3e2984e8c41b589e642d4d0a5d6459e5a9cfc2d52fd7c89c267',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x3492c874c1e3b3e2984e8c41b589e642d4d0a5d6459e5a9cfc2d52fd7c89c267',
																				children: []
																			},
																			{
																				name: '0x34cfb6fb822be2808377c5ae1a1b975a0c46f00cb4df5b81d16b8d76a4c2b0f3',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x34cfb6fb822be2808377c5ae1a1b975a0c46f00cb4df5b81d16b8d76a4c2b0f3',
																				children: []
																			},
																			{
																				name: '0x3549a4bad89d7e86d02286f6b9b81c4d175a56d5841f535be5588c7f6fa1a6af',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x3549a4bad89d7e86d02286f6b9b81c4d175a56d5841f535be5588c7f6fa1a6af',
																				children: []
																			},
																			{
																				name: '0x356a26eb9e012a68958082340d4c4116e7f55615cf27affcff209cf0ae544f59',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x356a26eb9e012a68958082340d4c4116e7f55615cf27affcff209cf0ae544f59',
																				children: []
																			},
																			{
																				name: '0x3599347064acfff42304f10bdc0fbeae00c372386f0d399dd32b80ba6d703e28',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x3599347064acfff42304f10bdc0fbeae00c372386f0d399dd32b80ba6d703e28',
																				children: []
																			},
																			{
																				name: '0x359fe9c7bd0f3de400704be0da58dc02d0424cf895657f9b8916746de5d19c0a',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x359fe9c7bd0f3de400704be0da58dc02d0424cf895657f9b8916746de5d19c0a',
																				children: []
																			},
																			{
																				name: '0x3626b70519c12aeaa292ab093d31cc732464911e96be890adf31dbb22bc5084a',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x3626b70519c12aeaa292ab093d31cc732464911e96be890adf31dbb22bc5084a',
																				children: []
																			},
																			{
																				name: '0x362723a019a2b1aaff1cd168e254c32fd3d63d8f7d1c024a974bccb251501212',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x362723a019a2b1aaff1cd168e254c32fd3d63d8f7d1c024a974bccb251501212',
																				children: []
																			},
																			{
																				name: '0x367fdbde371d96018a572e354a6af4f74b69f412c0817eabff52bb166da6df0c',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x367fdbde371d96018a572e354a6af4f74b69f412c0817eabff52bb166da6df0c',
																				children: []
																			},
																			{
																				name: '0x36ba6ad8332a2470c83982b19400a3f993aa5844d34cf19a552a46be89d7492b',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x36ba6ad8332a2470c83982b19400a3f993aa5844d34cf19a552a46be89d7492b',
																				children: []
																			},
																			{
																				name: '0x379ca305ce431d543984acd6d9d5042f6014b1df84949e04b2edbf46a3a58066',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x379ca305ce431d543984acd6d9d5042f6014b1df84949e04b2edbf46a3a58066',
																				children: []
																			},
																			{
																				name: '0x37bd752d63b9c70e0722093b8c999c8562b41f48fdd8c5a0c413ef762b12f6d7',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x37bd752d63b9c70e0722093b8c999c8562b41f48fdd8c5a0c413ef762b12f6d7',
																				children: []
																			},
																			{
																				name: '0x37bf60304a28b8a4ed3e4c0c223698f228ce4a134a7849ba8f26ead2566c8de2',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x37bf60304a28b8a4ed3e4c0c223698f228ce4a134a7849ba8f26ead2566c8de2',
																				children: []
																			},
																			{
																				name: '0x3899713785d1600c2d3d1d314e5c0e2bb22269ce40b97cca3c97e2e6677fa24d',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x3899713785d1600c2d3d1d314e5c0e2bb22269ce40b97cca3c97e2e6677fa24d',
																				children: []
																			},
																			{
																				name: '0x38aca7076576e5f656e601ab34a55de2e66b7056a5652d16120671c7115b4057',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x38aca7076576e5f656e601ab34a55de2e66b7056a5652d16120671c7115b4057',
																				children: []
																			},
																			{
																				name: '0x38df3ef735138904353e91c0a71f8dde245b25bb11df74d67b0b346df600bd6f',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x38df3ef735138904353e91c0a71f8dde245b25bb11df74d67b0b346df600bd6f',
																				children: []
																			},
																			{
																				name: '0x392a1b8f6ee5a9187c5f2488366ecf89690e8f20d2b26b5a3994e7fe7eb09bb7',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x392a1b8f6ee5a9187c5f2488366ecf89690e8f20d2b26b5a3994e7fe7eb09bb7',
																				children: []
																			},
																			{
																				name: '0x393cce8c297f24b483cc280226318416ab3d1b1724c8cca83e481cb470b0ded0',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x393cce8c297f24b483cc280226318416ab3d1b1724c8cca83e481cb470b0ded0',
																				children: []
																			},
																			{
																				name: '0x3a4dd066fcb3f8592d0990015ac9ccb1f0dd294451fca9055cecc5ea41734111',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x3a4dd066fcb3f8592d0990015ac9ccb1f0dd294451fca9055cecc5ea41734111',
																				children: []
																			},
																			{
																				name: '0x3a61fc0d81018a6ffc9428611375e1c761e4a088fa14c9f3b0cca0e80d5ddab0',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x3a61fc0d81018a6ffc9428611375e1c761e4a088fa14c9f3b0cca0e80d5ddab0',
																				children: []
																			},
																			{
																				name: '0x3a75968d0951fc99e7b336b26088d0f6888efd691b9cf2ac61c3958cfaa6d41b',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x3a75968d0951fc99e7b336b26088d0f6888efd691b9cf2ac61c3958cfaa6d41b',
																				children: []
																			},
																			{
																				name: '0x3a830d965b20362b2d394c19a9e019615cf4d905361f77b3688219c408746b77',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x3a830d965b20362b2d394c19a9e019615cf4d905361f77b3688219c408746b77',
																				children: []
																			},
																			{
																				name: '0x3ab5aff0f267a7c510929c9a40326e1d7eeb3a37b2f2fab55652c36c63307076',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x3ab5aff0f267a7c510929c9a40326e1d7eeb3a37b2f2fab55652c36c63307076',
																				children: []
																			},
																			{
																				name: '0x3b907ef1ff7933491dca9f8de185faf86a921912d28f4aae5bae35dee95f13a5',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x3b907ef1ff7933491dca9f8de185faf86a921912d28f4aae5bae35dee95f13a5',
																				children: []
																			},
																			{
																				name: '0x3c110e4a7217fd53e29a0c5e23fd2d13135120be07a4c585075e05f07c6bb95b',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x3c110e4a7217fd53e29a0c5e23fd2d13135120be07a4c585075e05f07c6bb95b',
																				children: []
																			},
																			{
																				name: '0x3d6dce14bb9b77cbfb43af86b12dd3ecef4d75912ad142b5906682d7a0f550d8',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x3d6dce14bb9b77cbfb43af86b12dd3ecef4d75912ad142b5906682d7a0f550d8',
																				children: []
																			},
																			{
																				name: '0x3d779b34b1125b3d102890445f012bd9a96c6e234b4957dd1f913e644ffc1665',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x3d779b34b1125b3d102890445f012bd9a96c6e234b4957dd1f913e644ffc1665',
																				children: []
																			},
																			{
																				name: '0x3e9df924e33c13d5a639be10f447419eaddfeeabbb8bf4238d62f2013f6011a1',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x3e9df924e33c13d5a639be10f447419eaddfeeabbb8bf4238d62f2013f6011a1',
																				children: []
																			},
																			{
																				name: '0x3ec740df8428aa9c93aaef7f8cc1542ac3194fd014826b51bfe245346d64efc7',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x3ec740df8428aa9c93aaef7f8cc1542ac3194fd014826b51bfe245346d64efc7',
																				children: []
																			},
																			{
																				name: '0x3ec8ad5209f307067fd3956020ac096cec8f7fc70cf203b4a7af144a7ead185e',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x3ec8ad5209f307067fd3956020ac096cec8f7fc70cf203b4a7af144a7ead185e',
																				children: []
																			},
																			{
																				name: '0x3ef7426a7054cec3a792abe276f5d2983a207708222a56784b3eb2b389039bde',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x3ef7426a7054cec3a792abe276f5d2983a207708222a56784b3eb2b389039bde',
																				children: []
																			},
																			{
																				name: '0x3f2fde942f9ae58a81e24bdab3b121a88ae5ed0e768b0afd54e9896b80e4b009',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x3f2fde942f9ae58a81e24bdab3b121a88ae5ed0e768b0afd54e9896b80e4b009',
																				children: []
																			},
																			{
																				name: '0x3f74311df19a39c64c781f9c880b5605677e52ace1fc49066240efc82a7184cf',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x3f74311df19a39c64c781f9c880b5605677e52ace1fc49066240efc82a7184cf',
																				children: []
																			},
																			{
																				name: '0x40751297cebe0c266e7dd022310f98f25e8d48257da5747c63c7441eeb2c73bb',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x40751297cebe0c266e7dd022310f98f25e8d48257da5747c63c7441eeb2c73bb',
																				children: []
																			},
																			{
																				name: '0x40c958733d43750f9a36f72e2d7a327ef68ce52713f557702b1e784fd7bfa158',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x40c958733d43750f9a36f72e2d7a327ef68ce52713f557702b1e784fd7bfa158',
																				children: []
																			},
																			{
																				name: '0x4112ad02132b0b67479daa9901ce95e855eb1010590a9b26013abd7f414992d2',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x4112ad02132b0b67479daa9901ce95e855eb1010590a9b26013abd7f414992d2',
																				children: []
																			},
																			{
																				name: '0x4155e65e8467af00ee916a717a0b97f914ff2603f46c0f862cfd8c32cd0e5bbe',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x4155e65e8467af00ee916a717a0b97f914ff2603f46c0f862cfd8c32cd0e5bbe',
																				children: []
																			},
																			{
																				name: '0x417f54c418bf877a47679e3b27d1d2969be9e8bf5ded1c10f84a4e8424f4c5bb',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x417f54c418bf877a47679e3b27d1d2969be9e8bf5ded1c10f84a4e8424f4c5bb',
																				children: []
																			},
																			{
																				name: '0x41d8d2700beb4c229dc8f8b5c101f9dfb03d1ea20825c206f6a040bbf189b5b0',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x41d8d2700beb4c229dc8f8b5c101f9dfb03d1ea20825c206f6a040bbf189b5b0',
																				children: []
																			},
																			{
																				name: '0x4214c646c457064d24ba9575966fc18f9c3cb16e3ae408c4966fab69a2609e40',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x4214c646c457064d24ba9575966fc18f9c3cb16e3ae408c4966fab69a2609e40',
																				children: []
																			},
																			{
																				name: '0x421de7c0d9405782fe95ff04911ffd1678ca82f84d75c54fc8bdc5eda19d10da',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x421de7c0d9405782fe95ff04911ffd1678ca82f84d75c54fc8bdc5eda19d10da',
																				children: []
																			},
																			{
																				name: '0x42a13e5f8b352ad23fc6559ce54f2b76cbf1f4b74c5d71c4c5d9a8d6a76c5dc0',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x42a13e5f8b352ad23fc6559ce54f2b76cbf1f4b74c5d71c4c5d9a8d6a76c5dc0',
																				children: []
																			},
																			{
																				name: '0x42d80491bf03137ccb12e2a59250663e4b7adfa410cdd95b2d2e176b69dd0a35',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x42d80491bf03137ccb12e2a59250663e4b7adfa410cdd95b2d2e176b69dd0a35',
																				children: []
																			},
																			{
																				name: '0x42e66dcbb1fd9d1bf528d36f7d5ab187a82de8cefa84b1cc347f6da4943d6652',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x42e66dcbb1fd9d1bf528d36f7d5ab187a82de8cefa84b1cc347f6da4943d6652',
																				children: []
																			},
																			{
																				name: '0x436f794cd127e5ccc1710c7a5905a94b033f1c36e26d9ecb2b32a47fdc30d7d2',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x436f794cd127e5ccc1710c7a5905a94b033f1c36e26d9ecb2b32a47fdc30d7d2',
																				children: []
																			},
																			{
																				name: '0x4405b50d791fd3346754e8171aaab6bc2ed26c2c46efdd033c14b30ae507ac33',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x4405b50d791fd3346754e8171aaab6bc2ed26c2c46efdd033c14b30ae507ac33',
																				children: []
																			},
																			{
																				name: '0x4412eea2bdfe69e3f36d85c42f2a625205798990634ef930dd34106857ab4c91',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x4412eea2bdfe69e3f36d85c42f2a625205798990634ef930dd34106857ab4c91',
																				children: []
																			},
																			{
																				name: '0x443e48a94ba7a462b01fe78dd7fbd9169b0dac493cbe253dd9549ddc93398595',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x443e48a94ba7a462b01fe78dd7fbd9169b0dac493cbe253dd9549ddc93398595',
																				children: []
																			},
																			{
																				name: '0x445e5db38c25dc7d1295582883e624be53fdab4dd89708cf0fd204b1cec7fa3f',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x445e5db38c25dc7d1295582883e624be53fdab4dd89708cf0fd204b1cec7fa3f',
																				children: []
																			},
																			{
																				name: '0x44dac51bbc84592304b64f05a957805cf28a3eba5a1e13a5d900d9b6486bc95a',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x44dac51bbc84592304b64f05a957805cf28a3eba5a1e13a5d900d9b6486bc95a',
																				children: []
																			},
																			{
																				name: '0x453a1d1988d6fa75e6c9f8669f44c58f1207740822959a9adf14740834b487d0',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x453a1d1988d6fa75e6c9f8669f44c58f1207740822959a9adf14740834b487d0',
																				children: []
																			},
																			{
																				name: '0x455cf8d2ac91e7cb883f515874af750ed3cd18195c970b7a2d46235ac2b0c388',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x455cf8d2ac91e7cb883f515874af750ed3cd18195c970b7a2d46235ac2b0c388',
																				children: []
																			},
																			{
																				name: '0x456a5843bd88c37247d3944136c42c92bbd170f193110673b9a95471fe188f23',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x456a5843bd88c37247d3944136c42c92bbd170f193110673b9a95471fe188f23',
																				children: []
																			},
																			{
																				name: '0x464ea97815fdf7078f8d0358dcc8639afba8c53c587d5ce4217940e9870e8e74',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x464ea97815fdf7078f8d0358dcc8639afba8c53c587d5ce4217940e9870e8e74',
																				children: []
																			},
																			{
																				name: '0x46db7ddd5f52188ad53d300a1e838f3912b4a54f36dc5c0eddaa6598d88b011b',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x46db7ddd5f52188ad53d300a1e838f3912b4a54f36dc5c0eddaa6598d88b011b',
																				children: []
																			},
																			{
																				name: '0x472ae7a0794773273106ae4fab5610b80cf19384f2505dc3a698a0f5907abbf8',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x472ae7a0794773273106ae4fab5610b80cf19384f2505dc3a698a0f5907abbf8',
																				children: []
																			},
																			{
																				name: '0x474210f87e3f9be8014d457754b8f8e91b644d3472fa5754ce57cde24014cc90',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x474210f87e3f9be8014d457754b8f8e91b644d3472fa5754ce57cde24014cc90',
																				children: []
																			},
																			{
																				name: '0x474726ed9224028d2d3915b89b771cb3c67aa640104adfe66f148f450118a9bd',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x474726ed9224028d2d3915b89b771cb3c67aa640104adfe66f148f450118a9bd',
																				children: []
																			},
																			{
																				name: '0x47aea21675a393f9947d72eb5e3156789c8d3fe56c62ad081b02764ab6f28aae',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x47aea21675a393f9947d72eb5e3156789c8d3fe56c62ad081b02764ab6f28aae',
																				children: []
																			},
																			{
																				name: '0x47b224762220393057ebf4f70501b6e657c3e56684737568439a04f80849b2ca',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x47b224762220393057ebf4f70501b6e657c3e56684737568439a04f80849b2ca',
																				children: []
																			},
																			{
																				name: '0x47e6cd1aa200624e74b085153971547a07f0c9d104a6f85d8f86aca69a8f81e6',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x47e6cd1aa200624e74b085153971547a07f0c9d104a6f85d8f86aca69a8f81e6',
																				children: []
																			},
																			{
																				name: '0x4917ab5d8d9ffa494edb44491a35e56d3d6b9bdfbbbd59dc0def37febfc606f4',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x4917ab5d8d9ffa494edb44491a35e56d3d6b9bdfbbbd59dc0def37febfc606f4',
																				children: []
																			},
																			{
																				name: '0x492034f8d5ab7cfe0186e8f1657818f3b4ca32c50c25a7bdb8b5be5ab59387fd',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x492034f8d5ab7cfe0186e8f1657818f3b4ca32c50c25a7bdb8b5be5ab59387fd',
																				children: []
																			},
																			{
																				name: '0x493d920c61bf10d21e2699e8694e3f728fe5f7b1f7122e2f5eb245d192dbd2c5',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x493d920c61bf10d21e2699e8694e3f728fe5f7b1f7122e2f5eb245d192dbd2c5',
																				children: []
																			},
																			{
																				name: '0x49c05327c6a186277bcdbdcca2845654876d5b3970ca687bb883d30031ee1743',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x49c05327c6a186277bcdbdcca2845654876d5b3970ca687bb883d30031ee1743',
																				children: []
																			},
																			{
																				name: '0x4af1c002c427f5153ec7ae06aa8876d5fde33b0d649ce736d351fd4498b3d37f',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x4af1c002c427f5153ec7ae06aa8876d5fde33b0d649ce736d351fd4498b3d37f',
																				children: []
																			},
																			{
																				name: '0x4b1e29114fba4b391db1242f7cadc574175ee3e18e40e5933e0fc432ecb17a50',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x4b1e29114fba4b391db1242f7cadc574175ee3e18e40e5933e0fc432ecb17a50',
																				children: []
																			},
																			{
																				name: '0x4b4703a7581781d74a4c7b0fb0836b2a67f34f1a377fb81aab6f5cad29d78760',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x4b4703a7581781d74a4c7b0fb0836b2a67f34f1a377fb81aab6f5cad29d78760',
																				children: []
																			},
																			{
																				name: '0x4c2d27c9639362c062148d01ed28cf58430cefadd43267c2e176d93259c258e2',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x4c2d27c9639362c062148d01ed28cf58430cefadd43267c2e176d93259c258e2',
																				children: []
																			},
																			{
																				name: '0x4c34b44535e141dce853e2d9849694bc1a829ef77ddd551d3b682cde479b4f7b',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x4c34b44535e141dce853e2d9849694bc1a829ef77ddd551d3b682cde479b4f7b',
																				children: []
																			},
																			{
																				name: '0x4c4394e2c694cc22068691521024c642fa5786cf398d9b97f7af0afeb31d0f9a',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x4c4394e2c694cc22068691521024c642fa5786cf398d9b97f7af0afeb31d0f9a',
																				children: []
																			},
																			{
																				name: '0x4c722813ff8b6456c946fb375716fc17cb6d5f3e42b313c96458daaebcafdba6',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x4c722813ff8b6456c946fb375716fc17cb6d5f3e42b313c96458daaebcafdba6',
																				children: []
																			},
																			{
																				name: '0x4c79a520d5c4950a43387cd81a47012e4fd777724fbe6cb97fe1bddf3c454471',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x4c79a520d5c4950a43387cd81a47012e4fd777724fbe6cb97fe1bddf3c454471',
																				children: []
																			},
																			{
																				name: '0x4c8f2b4bbc9137ae378dcedcd71d8ea9c8ba56cf413ea11ddcb4d3ca6e941668',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x4c8f2b4bbc9137ae378dcedcd71d8ea9c8ba56cf413ea11ddcb4d3ca6e941668',
																				children: []
																			},
																			{
																				name: '0x4c9d56611db0a27a2a4e09af5a2057f8e7138680e4daf740186c1b9c0c9529b8',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x4c9d56611db0a27a2a4e09af5a2057f8e7138680e4daf740186c1b9c0c9529b8',
																				children: []
																			},
																			{
																				name: '0x4ccfb8d9469eed59cd6f0e0fb5f31450932173a1cc1214a919ffbfa132c01324',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x4ccfb8d9469eed59cd6f0e0fb5f31450932173a1cc1214a919ffbfa132c01324',
																				children: []
																			},
																			{
																				name: '0x4ce9a19b594599536c53edb25d22532f82f18038dc8ef618afd00fbbfb9845ef',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x4ce9a19b594599536c53edb25d22532f82f18038dc8ef618afd00fbbfb9845ef',
																				children: []
																			},
																			{
																				name: '0x4cff2e7d44d9eb851cf1d699881f7ede3553bbb01ef6414d2d867e905225ddfc',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x4cff2e7d44d9eb851cf1d699881f7ede3553bbb01ef6414d2d867e905225ddfc',
																				children: []
																			},
																			{
																				name: '0x4d331f1084afcd3e91ed4952a5df9e15cc7e7a6c2ef879d88fcefebbe00bdd7f',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x4d331f1084afcd3e91ed4952a5df9e15cc7e7a6c2ef879d88fcefebbe00bdd7f',
																				children: []
																			},
																			{
																				name: '0x4dacc9e5ac5806dfef2b56990ad9d92d0a32d0838a64901e5842869015ff3bdd',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x4dacc9e5ac5806dfef2b56990ad9d92d0a32d0838a64901e5842869015ff3bdd',
																				children: []
																			},
																			{
																				name: '0x4e0511fe36d7127174e1278ffac0c748b3a806bb7715b836542b943775571169',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x4e0511fe36d7127174e1278ffac0c748b3a806bb7715b836542b943775571169',
																				children: []
																			},
																			{
																				name: '0x4e2df80a5e2fd0392878298c51ce15164222111ccea05504b9291b158f552677',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x4e2df80a5e2fd0392878298c51ce15164222111ccea05504b9291b158f552677',
																				children: []
																			},
																			{
																				name: '0x4e5ec9b9ff0747057f87a9cc536f3848f5e778d3684243231f9f30a66764fc95',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x4e5ec9b9ff0747057f87a9cc536f3848f5e778d3684243231f9f30a66764fc95',
																				children: []
																			},
																			{
																				name: '0x4ed0d1facb20214cccbcad7f2f60032e0f7de6d146cb45f13ccd68c39c209b2b',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x4ed0d1facb20214cccbcad7f2f60032e0f7de6d146cb45f13ccd68c39c209b2b',
																				children: []
																			},
																			{
																				name: '0x4f3c3f9008de17af9a9dd2b857c2084ce494a130e21d29d5e6b58c8f671235f8',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x4f3c3f9008de17af9a9dd2b857c2084ce494a130e21d29d5e6b58c8f671235f8',
																				children: []
																			},
																			{
																				name: '0x4fcdb2b98286caec6a5ea7e24738490fb88e088c040a51656de79e0cc1bef633',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x4fcdb2b98286caec6a5ea7e24738490fb88e088c040a51656de79e0cc1bef633',
																				children: []
																			},
																			{
																				name: '0x5004555e9db6defc3707ba6401d3e1c0d7485653fa3c0a51703098414b76507a',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x5004555e9db6defc3707ba6401d3e1c0d7485653fa3c0a51703098414b76507a',
																				children: []
																			},
																			{
																				name: '0x503cf1ef9b7659eac59d10e9eac4b8ad10466ab22d751c0518c51724bdc4a96d',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x503cf1ef9b7659eac59d10e9eac4b8ad10466ab22d751c0518c51724bdc4a96d',
																				children: []
																			},
																			{
																				name: '0x50be4c407ab0956edae7f794af33fd0f7b1e198498f86eec3739b1a725b555cb',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x50be4c407ab0956edae7f794af33fd0f7b1e198498f86eec3739b1a725b555cb',
																				children: []
																			},
																			{
																				name: '0x5166c6221e1d332476343376b76c2bb9081aa13950505f64b9d94e3e4640aca6',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x5166c6221e1d332476343376b76c2bb9081aa13950505f64b9d94e3e4640aca6',
																				children: []
																			},
																			{
																				name: '0x51e883ba7c0b566a26cbc8a94cd33eb0abd418a77cc1e60ad22fd9b1f29cd2ab',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x51e883ba7c0b566a26cbc8a94cd33eb0abd418a77cc1e60ad22fd9b1f29cd2ab',
																				children: []
																			},
																			{
																				name: '0x51ea276e9d2cd15196bd4e44b6144f4ac675283fb5a55c57b1212e289cec85f2',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x51ea276e9d2cd15196bd4e44b6144f4ac675283fb5a55c57b1212e289cec85f2',
																				children: []
																			},
																			{
																				name: '0x5271454d382a3fe53762837f4fa8cb91f2b3d9453c604f1b7da5f3bc718fdf75',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x5271454d382a3fe53762837f4fa8cb91f2b3d9453c604f1b7da5f3bc718fdf75',
																				children: []
																			},
																			{
																				name: '0x52a479ac285e03341eaf83f49a51046162a84816824da3ea0d43f99861771f6b',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x52a479ac285e03341eaf83f49a51046162a84816824da3ea0d43f99861771f6b',
																				children: []
																			},
																			{
																				name: '0x5306f64e312b581766351c07af79c72fcb1cd25147157fdc2f8ad76de9a3fb6a',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x5306f64e312b581766351c07af79c72fcb1cd25147157fdc2f8ad76de9a3fb6a',
																				children: []
																			},
																			{
																				name: '0x533232976524c30473c0a4aa2053783b7619a678cd33fb8fb7d9fe003edb2937',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x533232976524c30473c0a4aa2053783b7619a678cd33fb8fb7d9fe003edb2937',
																				children: []
																			},
																			{
																				name: '0x535f8f2c7cf34fd7f7b0afd7f1e254a4fada937c27ec174a77a421d5a637eaa4',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x535f8f2c7cf34fd7f7b0afd7f1e254a4fada937c27ec174a77a421d5a637eaa4',
																				children: []
																			},
																			{
																				name: '0x53f4841436b2ddba24a76db065c692972c83cf82bec8ad0c4bd7b33c643bf752',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x53f4841436b2ddba24a76db065c692972c83cf82bec8ad0c4bd7b33c643bf752',
																				children: []
																			},
																			{
																				name: '0x545126748b13ccb3ffb3a5870e718d3366f4d3724e233e5009a0a0c43bea582f',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x545126748b13ccb3ffb3a5870e718d3366f4d3724e233e5009a0a0c43bea582f',
																				children: []
																			},
																			{
																				name: '0x548774808ab28e348eb240383e0a4584b6a604f42dc0ba74fc25c83809a9d767',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x548774808ab28e348eb240383e0a4584b6a604f42dc0ba74fc25c83809a9d767',
																				children: []
																			},
																			{
																				name: '0x54af99880e4d6d9234c1479317103c7a1f9718b5645b0a1ae1333a30d014a2bd',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x54af99880e4d6d9234c1479317103c7a1f9718b5645b0a1ae1333a30d014a2bd',
																				children: []
																			},
																			{
																				name: '0x551086a8e53da8181fb6af6a27ecfbf7e20c157468f1bb9f2c8718010156d922',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x551086a8e53da8181fb6af6a27ecfbf7e20c157468f1bb9f2c8718010156d922',
																				children: []
																			},
																			{
																				name: '0x55300367a2d40813727ccac4ecee977a39fb9cdb46f2e6b2c354b9798f5de2c0',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x55300367a2d40813727ccac4ecee977a39fb9cdb46f2e6b2c354b9798f5de2c0',
																				children: []
																			},
																			{
																				name: '0x5542fb4a9ad101c2775779510c4d93bc46122514a5676ff49e7c65a3800d9b08',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x5542fb4a9ad101c2775779510c4d93bc46122514a5676ff49e7c65a3800d9b08',
																				children: []
																			},
																			{
																				name: '0x55486449e41d89cfbdb20e005c1c5c1007858ad5b4d5d7c047d2b3b592fe8791',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x55486449e41d89cfbdb20e005c1c5c1007858ad5b4d5d7c047d2b3b592fe8791',
																				children: []
																			},
																			{
																				name: '0x5633ea70e4d3ea60707f01a0bf1f72cda7895e1320c3a25f3594dcd984a74aea',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x5633ea70e4d3ea60707f01a0bf1f72cda7895e1320c3a25f3594dcd984a74aea',
																				children: []
																			},
																			{
																				name: '0x56bc099d738e193d535d701615e5f77d0cc62a95428f90c50f1b396876bbc56c',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x56bc099d738e193d535d701615e5f77d0cc62a95428f90c50f1b396876bbc56c',
																				children: []
																			},
																			{
																				name: '0x571eac140f010961896ec775e5d59527a6e8ff0fcdadb09169d0802b734e68eb',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x571eac140f010961896ec775e5d59527a6e8ff0fcdadb09169d0802b734e68eb',
																				children: []
																			},
																			{
																				name: '0x572b73ea5822b8a139e9d41d3c4be328861be10d641e356b0da2dde78bd67f14',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x572b73ea5822b8a139e9d41d3c4be328861be10d641e356b0da2dde78bd67f14',
																				children: []
																			},
																			{
																				name: '0x574e00a6e72412ae18f382c71cec42f432b6a4adcbef3c9f8da040cbf16901fa',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x574e00a6e72412ae18f382c71cec42f432b6a4adcbef3c9f8da040cbf16901fa',
																				children: []
																			},
																			{
																				name: '0x57824e65ea8609900dd1e66150b050b3d21234ad549cb1660fb2917cd1963c96',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x57824e65ea8609900dd1e66150b050b3d21234ad549cb1660fb2917cd1963c96',
																				children: []
																			},
																			{
																				name: '0x57da8027b6de1973536e6e6d4008e22c0b443f6d513e431046d22babc4a3afed',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x57da8027b6de1973536e6e6d4008e22c0b443f6d513e431046d22babc4a3afed',
																				children: []
																			},
																			{
																				name: '0x5803e31f770fbdb48144456153bbe378dcb4674b02d8fb905c3a2761e15216ee',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x5803e31f770fbdb48144456153bbe378dcb4674b02d8fb905c3a2761e15216ee',
																				children: []
																			},
																			{
																				name: '0x580de251c1f3941242e4bd2f19a0ea1b36288eaace7e36ce15a47c8fdd1b1de3',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x580de251c1f3941242e4bd2f19a0ea1b36288eaace7e36ce15a47c8fdd1b1de3',
																				children: []
																			},
																			{
																				name: '0x591a03aec6d4fd1c276631f19d789e0da13183b3666af4206dfa85f120805333',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x591a03aec6d4fd1c276631f19d789e0da13183b3666af4206dfa85f120805333',
																				children: []
																			},
																			{
																				name: '0x59542007cd2e0b4ca51b374a471f18f96aed0a28f14a2e3414021fef999667fc',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x59542007cd2e0b4ca51b374a471f18f96aed0a28f14a2e3414021fef999667fc',
																				children: []
																			},
																			{
																				name: '0x5963ccaed921564b5ea16d331a22df636bb618c0a28cd9b2615e2671778c0963',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x5963ccaed921564b5ea16d331a22df636bb618c0a28cd9b2615e2671778c0963',
																				children: []
																			},
																			{
																				name: '0x5994bcf21156dce2d57e09e1d007df16177f9ac33cab6924d0a9da7dfc3ba540',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x5994bcf21156dce2d57e09e1d007df16177f9ac33cab6924d0a9da7dfc3ba540',
																				children: []
																			},
																			{
																				name: '0x599866e9faedafd1c0a451baa4645a504fedc4db2bae88679d1a022221e8cbf6',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x599866e9faedafd1c0a451baa4645a504fedc4db2bae88679d1a022221e8cbf6',
																				children: []
																			},
																			{
																				name: '0x59ed267054cd41b14b61ed902fdd5dab7957a3e83923b9ba7b36fa01b6c5b2bf',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x59ed267054cd41b14b61ed902fdd5dab7957a3e83923b9ba7b36fa01b6c5b2bf',
																				children: []
																			},
																			{
																				name: '0x59f67376def6363276355ce26d8de8fd24a9d6af4f27a7a22870987452329bed',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x59f67376def6363276355ce26d8de8fd24a9d6af4f27a7a22870987452329bed',
																				children: []
																			},
																			{
																				name: '0x5a131919d0d6acc2ba711ac1cddd21c8b61c0408072104f24347b103647d2786',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x5a131919d0d6acc2ba711ac1cddd21c8b61c0408072104f24347b103647d2786',
																				children: []
																			},
																			{
																				name: '0x5afddd8980df09cbbb740e05a9d6e5c48281cdae0b9b20227f0b33288f0f0925',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x5afddd8980df09cbbb740e05a9d6e5c48281cdae0b9b20227f0b33288f0f0925',
																				children: []
																			},
																			{
																				name: '0x5b49114389910bf396604b6a3e7b551fd0d1ab4a501e64b4b952bbba5d4e34c3',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x5b49114389910bf396604b6a3e7b551fd0d1ab4a501e64b4b952bbba5d4e34c3',
																				children: []
																			},
																			{
																				name: '0x5b890eaf2abcfa2ab90b77b8e6f3d5d8609586c3e583baf3dccd5af17edf48d1',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x5b890eaf2abcfa2ab90b77b8e6f3d5d8609586c3e583baf3dccd5af17edf48d1',
																				children: []
																			},
																			{
																				name: '0x5c44ceb4c4e8ebb76813c729f8681a449ed1831129ac6e1cf966c7fcefe7dddb',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x5c44ceb4c4e8ebb76813c729f8681a449ed1831129ac6e1cf966c7fcefe7dddb',
																				children: []
																			},
																			{
																				name: '0x5d4b302506645c37ff133b98c4b50a5ae14841659738d6d733d59d0d217a93bf',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x5d4b302506645c37ff133b98c4b50a5ae14841659738d6d733d59d0d217a93bf',
																				children: []
																			},
																			{
																				name: '0x5dec622733a204ca27f5a90d8c2fad453cc6665186fd5dff13a83d0b6c9027ab',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x5dec622733a204ca27f5a90d8c2fad453cc6665186fd5dff13a83d0b6c9027ab',
																				children: []
																			},
																			{
																				name: '0x5df4a7bb4604261e9b3d0efcc713307aae6591e2bfaca93fdaacb3c6e5da78e5',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x5df4a7bb4604261e9b3d0efcc713307aae6591e2bfaca93fdaacb3c6e5da78e5',
																				children: []
																			},
																			{
																				name: '0x5dfc35e47e64277b213933b1ed15c64831b20922d9af0b1b646d5241eb5f2f39',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x5dfc35e47e64277b213933b1ed15c64831b20922d9af0b1b646d5241eb5f2f39',
																				children: []
																			},
																			{
																				name: '0x5e42608bc32e6ff4bd024ce3928832ebfa27efe557ba4763084222226e3413c0',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x5e42608bc32e6ff4bd024ce3928832ebfa27efe557ba4763084222226e3413c0',
																				children: []
																			},
																			{
																				name: '0x5e46c192a76a905db0515ceb977364d2d3c6ed3d356c429140d3ae84622ab54d',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x5e46c192a76a905db0515ceb977364d2d3c6ed3d356c429140d3ae84622ab54d',
																				children: []
																			},
																			{
																				name: '0x5e4a22608102028ff0464da790637ce548043d6a70d1a11fcf7532a2e2fcbeff',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x5e4a22608102028ff0464da790637ce548043d6a70d1a11fcf7532a2e2fcbeff',
																				children: []
																			},
																			{
																				name: '0x5e4ba431570abb1be31ca4226e7d830175f4cf5d507855a4a252a8581961f2a7',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x5e4ba431570abb1be31ca4226e7d830175f4cf5d507855a4a252a8581961f2a7',
																				children: []
																			},
																			{
																				name: '0x5e93910f3db993c15f8f8abf63580e355119ee53a370e7c33bb491a1eb2ebeec',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x5e93910f3db993c15f8f8abf63580e355119ee53a370e7c33bb491a1eb2ebeec',
																				children: []
																			},
																			{
																				name: '0x5fb73ecd6f45e01c126cb4c3581c99bb4064901e532d13b00906f195e560ff72',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x5fb73ecd6f45e01c126cb4c3581c99bb4064901e532d13b00906f195e560ff72',
																				children: []
																			},
																			{
																				name: '0x6115cb2ce3aa8d56418d4f4448a29cc2085fad8ec7e7c923a043e43c8d578f45',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x6115cb2ce3aa8d56418d4f4448a29cc2085fad8ec7e7c923a043e43c8d578f45',
																				children: []
																			},
																			{
																				name: '0x61b7cf689b5699a573ba8f63116dceac7f99f4dbeacd4038e94ed8fc93525422',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x61b7cf689b5699a573ba8f63116dceac7f99f4dbeacd4038e94ed8fc93525422',
																				children: []
																			},
																			{
																				name: '0x61ccb1f0de7fe28e81bb400a7cc035bc7d5ef31943a557864c09899b79fc3b75',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x61ccb1f0de7fe28e81bb400a7cc035bc7d5ef31943a557864c09899b79fc3b75',
																				children: []
																			},
																			{
																				name: '0x62707594bf7ef881c8a05ee450f8e4d046558b39c1f809e17c44db591fae8583',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x62707594bf7ef881c8a05ee450f8e4d046558b39c1f809e17c44db591fae8583',
																				children: []
																			},
																			{
																				name: '0x628fca1097033b0e8cd50199a0890490efc1ff1ffb3261050916546bfaa7099c',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x628fca1097033b0e8cd50199a0890490efc1ff1ffb3261050916546bfaa7099c',
																				children: []
																			},
																			{
																				name: '0x62cfa96b71bae48c242f6faa8d555af6fb0c3dbd8b01a4b409f6f9fefe33b41c',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x62cfa96b71bae48c242f6faa8d555af6fb0c3dbd8b01a4b409f6f9fefe33b41c',
																				children: []
																			},
																			{
																				name: '0x62f40d2427d3d2576300222d5a3b0aaf8f68fd405cc06892d31bad81facb979f',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x62f40d2427d3d2576300222d5a3b0aaf8f68fd405cc06892d31bad81facb979f',
																				children: []
																			},
																			{
																				name: '0x634511c660964940915acb37dde75963e35f2d1b0a034b41e2da8f3e9d1491ae',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x634511c660964940915acb37dde75963e35f2d1b0a034b41e2da8f3e9d1491ae',
																				children: []
																			},
																			{
																				name: '0x639b5e433da31739e800cd085f356e64cae222966d0f1b11bd9dc76b322ff58b',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x639b5e433da31739e800cd085f356e64cae222966d0f1b11bd9dc76b322ff58b',
																				children: []
																			},
																			{
																				name: '0x6446af260029c24c2e710c3fe22fd553ce8a98b1712688c0edea44be63788abe',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x6446af260029c24c2e710c3fe22fd553ce8a98b1712688c0edea44be63788abe',
																				children: []
																			},
																			{
																				name: '0x654da2a999cba8e23434cc4f5603ac4bf40a0512e28341af98e210840ef998be',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x654da2a999cba8e23434cc4f5603ac4bf40a0512e28341af98e210840ef998be',
																				children: []
																			},
																			{
																				name: '0x6554d007e1a4082a60814686c35b4c6e2c13c028acae53cbdcc2603479670312',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x6554d007e1a4082a60814686c35b4c6e2c13c028acae53cbdcc2603479670312',
																				children: []
																			},
																			{
																				name: '0x65b7e274a7a762bd45769fcb445f2519459ac1c4259a34b89d7f7505ce7ba4f0',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x65b7e274a7a762bd45769fcb445f2519459ac1c4259a34b89d7f7505ce7ba4f0',
																				children: []
																			},
																			{
																				name: '0x66b75054b59077fd130d86de0b41732f36000af312784a6e8bafbd0ec41ea7f4',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x66b75054b59077fd130d86de0b41732f36000af312784a6e8bafbd0ec41ea7f4',
																				children: []
																			},
																			{
																				name: '0x672ac47f853b826ad68d5ff691b397532fed67ac865ee4a9c5dafa2689c67a27',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x672ac47f853b826ad68d5ff691b397532fed67ac865ee4a9c5dafa2689c67a27',
																				children: []
																			},
																			{
																				name: '0x678497103ee0a9a738920ff90cc1f30e96f07edafb9907e4d428747e5922b5f4',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x678497103ee0a9a738920ff90cc1f30e96f07edafb9907e4d428747e5922b5f4',
																				children: []
																			},
																			{
																				name: '0x67dd099d310d903504bda0db94022c1b0b96dcd05a5cc2792dab63322a0f79f3',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x67dd099d310d903504bda0db94022c1b0b96dcd05a5cc2792dab63322a0f79f3',
																				children: []
																			},
																			{
																				name: '0x6816fac706a4eeb54a333bc9bc2b323c2b5e13e2d0353f563c978b72349e3291',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x6816fac706a4eeb54a333bc9bc2b323c2b5e13e2d0353f563c978b72349e3291',
																				children: []
																			},
																			{
																				name: '0x682eaba7450909645bf949db3fc5881432a00b49b4c06d6974ecc4ee684e7992',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x682eaba7450909645bf949db3fc5881432a00b49b4c06d6974ecc4ee684e7992',
																				children: []
																			},
																			{
																				name: '0x69fa93beea24fb5d55b045d845fbcfbe6df7f6ebb27bd54a5748029a7c1fc5e6',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x69fa93beea24fb5d55b045d845fbcfbe6df7f6ebb27bd54a5748029a7c1fc5e6',
																				children: []
																			},
																			{
																				name: '0x6a3c47953b42a1791f7aab350b9116b644dcccfea59fd08aa53f45d48af156ae',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x6a3c47953b42a1791f7aab350b9116b644dcccfea59fd08aa53f45d48af156ae',
																				children: []
																			},
																			{
																				name: '0x6a4476d64ec580ab8250b09bcb5b036a148df1b97e4b3b2546fec1b0adb8fa56',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x6a4476d64ec580ab8250b09bcb5b036a148df1b97e4b3b2546fec1b0adb8fa56',
																				children: []
																			},
																			{
																				name: '0x6ab8038a653b06d8a4ff77d44c1abb28825cdcb1fc461609b449c54349d98c91',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x6ab8038a653b06d8a4ff77d44c1abb28825cdcb1fc461609b449c54349d98c91',
																				children: []
																			},
																			{
																				name: '0x6b12466fafbe9035a5289c343542197af2ffa76655f84d41dc2cf4d14c6c6ecc',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x6b12466fafbe9035a5289c343542197af2ffa76655f84d41dc2cf4d14c6c6ecc',
																				children: []
																			},
																			{
																				name: '0x6b1aa8d26dcd68040fc96c049c604e435d752a1ef43bf8b0187a54731a691625',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x6b1aa8d26dcd68040fc96c049c604e435d752a1ef43bf8b0187a54731a691625',
																				children: []
																			},
																			{
																				name: '0x6b84da4f5dc051759382e60352377fea9d59bc6ec92dc60e0b6387e05274415f',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x6b84da4f5dc051759382e60352377fea9d59bc6ec92dc60e0b6387e05274415f',
																				children: []
																			},
																			{
																				name: '0x6bf380859bca5fd77c0ca1dcf7218456651d20f68d782b089c1dba5ae070a00b',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x6bf380859bca5fd77c0ca1dcf7218456651d20f68d782b089c1dba5ae070a00b',
																				children: []
																			},
																			{
																				name: '0x6c8813d625900a75c5ddba696433f3b92ad2166baabec2059c222d583b9a02f3',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x6c8813d625900a75c5ddba696433f3b92ad2166baabec2059c222d583b9a02f3',
																				children: []
																			},
																			{
																				name: '0x6ca5a0f2a43880c939cd8f0de6a55da1b76dacbe051953fb2ae74ed424e3cd39',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x6ca5a0f2a43880c939cd8f0de6a55da1b76dacbe051953fb2ae74ed424e3cd39',
																				children: []
																			},
																			{
																				name: '0x6cdef8d12d50a59677e00a1571a278468ae73a5fb6255e2d74b58afe230d668d',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x6cdef8d12d50a59677e00a1571a278468ae73a5fb6255e2d74b58afe230d668d',
																				children: []
																			},
																			{
																				name: '0x6d3d717ddc2fe2b1eca21e8356c1ad2bab1c4d9a4171b0ce05c28b4ef7050808',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x6d3d717ddc2fe2b1eca21e8356c1ad2bab1c4d9a4171b0ce05c28b4ef7050808',
																				children: []
																			},
																			{
																				name: '0x6dd2fc508bc485e96918b6cd612f0830837ccb0641f8382ca5669b6b57d5b566',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x6dd2fc508bc485e96918b6cd612f0830837ccb0641f8382ca5669b6b57d5b566',
																				children: []
																			},
																			{
																				name: '0x6ddfc6f9921e55998cbc2e68f78eba897981d79ac17f66c5277bc38954a2a3f8',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x6ddfc6f9921e55998cbc2e68f78eba897981d79ac17f66c5277bc38954a2a3f8',
																				children: []
																			},
																			{
																				name: '0x6dfb3d77abac36d7c75ba5b2619d756e300212a9a93be76f882d928e1b3d9d0e',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x6dfb3d77abac36d7c75ba5b2619d756e300212a9a93be76f882d928e1b3d9d0e',
																				children: []
																			},
																			{
																				name: '0x6e8bb2f02e53ab1b456b467bb3e6bed7421663d6d098e884b187dab36319278d',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x6e8bb2f02e53ab1b456b467bb3e6bed7421663d6d098e884b187dab36319278d',
																				children: []
																			},
																			{
																				name: '0x6eb8526f0a12dda511f371c014132f0f84b2743979b4954ff2e0c67517728283',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x6eb8526f0a12dda511f371c014132f0f84b2743979b4954ff2e0c67517728283',
																				children: []
																			},
																			{
																				name: '0x6f0e3c11e5383a92b83ae67a57f7dd54af3cc7d273509f350e4387146e42f575',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x6f0e3c11e5383a92b83ae67a57f7dd54af3cc7d273509f350e4387146e42f575',
																				children: []
																			},
																			{
																				name: '0x6f1acc5eac396817c4c73891724862a5f0c8debd44736a657cb152d195b6183c',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x6f1acc5eac396817c4c73891724862a5f0c8debd44736a657cb152d195b6183c',
																				children: []
																			},
																			{
																				name: '0x6f801c407f881785600d664e97c9e03d34822148b3559a5635345528bd032e09',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x6f801c407f881785600d664e97c9e03d34822148b3559a5635345528bd032e09',
																				children: []
																			},
																			{
																				name: '0x6fa31def1f52ff102c12d099108e000f921112e43cc006d8fe41c97a3604638f',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x6fa31def1f52ff102c12d099108e000f921112e43cc006d8fe41c97a3604638f',
																				children: []
																			},
																			{
																				name: '0x7026beaf6dce42840e505a92c748584efef5721dd3bb232f171272ab91ff4e79',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x7026beaf6dce42840e505a92c748584efef5721dd3bb232f171272ab91ff4e79',
																				children: []
																			},
																			{
																				name: '0x70285592c97965e811e0c6f98dccc3a9c2b4ad854b3594faab9597ada267b860',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x70285592c97965e811e0c6f98dccc3a9c2b4ad854b3594faab9597ada267b860',
																				children: []
																			},
																			{
																				name: '0x705ac1ce9eafab73b885051e458c5b4d8480f44f709abf4cc297df1d20ec6581',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x705ac1ce9eafab73b885051e458c5b4d8480f44f709abf4cc297df1d20ec6581',
																				children: []
																			},
																			{
																				name: '0x70968826ad1b4ba895753f634b0aea68d0672908ca1075a2abdf0fc9e0b2fc6a',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x70968826ad1b4ba895753f634b0aea68d0672908ca1075a2abdf0fc9e0b2fc6a',
																				children: []
																			},
																			{
																				name: '0x70fd4227ddbc002507821130432f5d9db76ab7fef093b75f97dca492aa24a222',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x70fd4227ddbc002507821130432f5d9db76ab7fef093b75f97dca492aa24a222',
																				children: []
																			},
																			{
																				name: '0x714a63a0dba6da4f017b42d5d0fb78867f18bcde904868e51d951a5a6f5b7f57',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x714a63a0dba6da4f017b42d5d0fb78867f18bcde904868e51d951a5a6f5b7f57',
																				children: []
																			},
																			{
																				name: '0x71ae601e1b338ce9d8797ec268718ac416a1fbe6e8ccecab4603fa473f9e2935',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x71ae601e1b338ce9d8797ec268718ac416a1fbe6e8ccecab4603fa473f9e2935',
																				children: []
																			},
																			{
																				name: '0x71ee6ebd63803771eca7587642e955cd79d5bbda0f6e44b9f8ff745ba0de5f10',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x71ee6ebd63803771eca7587642e955cd79d5bbda0f6e44b9f8ff745ba0de5f10',
																				children: []
																			},
																			{
																				name: '0x72c51f5e123be259248df0a271b937bff85a803969e734e774d2a519c422aee8',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x72c51f5e123be259248df0a271b937bff85a803969e734e774d2a519c422aee8',
																				children: []
																			},
																			{
																				name: '0x72f5c6eef73d77de271886219a2543e7c29a33de19a6c69c5cf1899f729c3f17',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x72f5c6eef73d77de271886219a2543e7c29a33de19a6c69c5cf1899f729c3f17',
																				children: []
																			},
																			{
																				name: '0x72f9c76421170b5a797432ba9e1b3b2e2b7cf6faa26eb955396c773af2479e1e',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x72f9c76421170b5a797432ba9e1b3b2e2b7cf6faa26eb955396c773af2479e1e',
																				children: []
																			},
																			{
																				name: '0x73aabe5bbb7603fdd45c2e20a303c25968aa5dc0afbca96c7e2dfbbb10ace44d',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x73aabe5bbb7603fdd45c2e20a303c25968aa5dc0afbca96c7e2dfbbb10ace44d',
																				children: []
																			},
																			{
																				name: '0x73b31edd6fd47d8184d569b4b1a91ca90c124da9c9722faab8173ade54274996',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x73b31edd6fd47d8184d569b4b1a91ca90c124da9c9722faab8173ade54274996',
																				children: []
																			},
																			{
																				name: '0x73baa782c55003b3a359dec04b189312565d18e7309d4a51f5f112f891e3b2ab',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x73baa782c55003b3a359dec04b189312565d18e7309d4a51f5f112f891e3b2ab',
																				children: []
																			},
																			{
																				name: '0x74014451d86099bc72f4336d261956eda55691481e09d6a7176725cf8da4194f',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x74014451d86099bc72f4336d261956eda55691481e09d6a7176725cf8da4194f',
																				children: []
																			},
																			{
																				name: '0x746f5a0ecb3547a1ebc7fa970d3e3656524074e27c293fe60d6de8660e7778b0',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x746f5a0ecb3547a1ebc7fa970d3e3656524074e27c293fe60d6de8660e7778b0',
																				children: []
																			},
																			{
																				name: '0x7478bebbb8585747320ac5618a8b4736eb8a71bce3c07dab90447be9f7d649d9',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x7478bebbb8585747320ac5618a8b4736eb8a71bce3c07dab90447be9f7d649d9',
																				children: []
																			},
																			{
																				name: '0x74914c360f2dfb1eb0e65213c7de5c2217f9e51609f171d70e4e2107b76ce633',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x74914c360f2dfb1eb0e65213c7de5c2217f9e51609f171d70e4e2107b76ce633',
																				children: []
																			},
																			{
																				name: '0x74a7fb608ad9b180dfcda84154718bf71e9bfd160b1dbba4ae1100147de5545f',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x74a7fb608ad9b180dfcda84154718bf71e9bfd160b1dbba4ae1100147de5545f',
																				children: []
																			},
																			{
																				name: '0x74c6aa1920ab963594cdf396ebb5471ad5c70025f93fcbbf98cc43c2a7375c1a',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x74c6aa1920ab963594cdf396ebb5471ad5c70025f93fcbbf98cc43c2a7375c1a',
																				children: []
																			},
																			{
																				name: '0x755f85b611ec0cf2697c8ce8ff5b7d6a858a30b6e15b5ad2a68b193226ea6084',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x755f85b611ec0cf2697c8ce8ff5b7d6a858a30b6e15b5ad2a68b193226ea6084',
																				children: []
																			},
																			{
																				name: '0x75b2e9ecad34944b8d0c874e568c90db0cf9437f0d7392abfd4cb902972f3e40',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x75b2e9ecad34944b8d0c874e568c90db0cf9437f0d7392abfd4cb902972f3e40',
																				children: []
																			},
																			{
																				name: '0x75f1926721466f96d67a494b239af12c9044df06999a7b8d72ccb6716aac6cc0',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x75f1926721466f96d67a494b239af12c9044df06999a7b8d72ccb6716aac6cc0',
																				children: []
																			},
																			{
																				name: '0x760a9f172946c0331e3332f69167bff04cab5d4d0e65de96c46c6b5c511efb95',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x760a9f172946c0331e3332f69167bff04cab5d4d0e65de96c46c6b5c511efb95',
																				children: []
																			},
																			{
																				name: '0x76176d6964b43881e05f7263a9533cb1bf212c7dd6827bfa52775ed2c6b64648',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x76176d6964b43881e05f7263a9533cb1bf212c7dd6827bfa52775ed2c6b64648',
																				children: []
																			},
																			{
																				name: '0x76c63017a0e4fb78722cb4669d9c7db6aad9f1fd5238ee58d2f7397a7c03e0ce',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x76c63017a0e4fb78722cb4669d9c7db6aad9f1fd5238ee58d2f7397a7c03e0ce',
																				children: []
																			},
																			{
																				name: '0x76df9ec983fe24f2d51d956255f8df4a9e0f5893da37f4767f9a427897f60886',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x76df9ec983fe24f2d51d956255f8df4a9e0f5893da37f4767f9a427897f60886',
																				children: []
																			},
																			{
																				name: '0x775978fc13785810d1f2cf34ad4efae2d413a804f42eb2ae8caab4e6df7545f5',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x775978fc13785810d1f2cf34ad4efae2d413a804f42eb2ae8caab4e6df7545f5',
																				children: []
																			},
																			{
																				name: '0x77e2ddc8bafd2755ee1138a3a545d4ac8d54c2b0dc9e2ed82e37c3dcf7fdb79c',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x77e2ddc8bafd2755ee1138a3a545d4ac8d54c2b0dc9e2ed82e37c3dcf7fdb79c',
																				children: []
																			},
																			{
																				name: '0x78170fc6058d61f1fa41caa48578e69fc8cc63367c154b6dd08a84048138c027',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x78170fc6058d61f1fa41caa48578e69fc8cc63367c154b6dd08a84048138c027',
																				children: []
																			},
																			{
																				name: '0x785ea224f0e56e876b097ea2fd208a455ae62fc940bd6f3085a99d65fa56f892',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x785ea224f0e56e876b097ea2fd208a455ae62fc940bd6f3085a99d65fa56f892',
																				children: []
																			},
																			{
																				name: '0x78ecdbf1cc575e64a4cdedb65d36f9eb1f6f4b858ce43a143242a9c339abde06',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x78ecdbf1cc575e64a4cdedb65d36f9eb1f6f4b858ce43a143242a9c339abde06',
																				children: []
																			},
																			{
																				name: '0x79004c71cd693e103407399cf035095d0a8b229fb4fed8c08635d62355710429',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x79004c71cd693e103407399cf035095d0a8b229fb4fed8c08635d62355710429',
																				children: []
																			},
																			{
																				name: '0x7941e776471e01d65c14c74283f4004fc62c90f30c562481bb5edad340ff10f2',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x7941e776471e01d65c14c74283f4004fc62c90f30c562481bb5edad340ff10f2',
																				children: []
																			},
																			{
																				name: '0x79a7ebe271e7d660e01757e24f9551173c93cf73580e951ec83c5de019943b83',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x79a7ebe271e7d660e01757e24f9551173c93cf73580e951ec83c5de019943b83',
																				children: []
																			},
																			{
																				name: '0x7a640537bfee379a1c2c3e6f63708148922594ea9212b3ea30db148a80e43943',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x7a640537bfee379a1c2c3e6f63708148922594ea9212b3ea30db148a80e43943',
																				children: []
																			},
																			{
																				name: '0x7a768d965844de662f9749e0485c1c4763b1ddd96705eb1cddc3c05b395ece53',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x7a768d965844de662f9749e0485c1c4763b1ddd96705eb1cddc3c05b395ece53',
																				children: []
																			},
																			{
																				name: '0x7abb87730368dc7d1eebe8eddfdda7b2d71709c355ccb0b44cfdd34316ab33b0',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x7abb87730368dc7d1eebe8eddfdda7b2d71709c355ccb0b44cfdd34316ab33b0',
																				children: []
																			},
																			{
																				name: '0x7b0c93965779cae8aa5d056764482eb121c45c135820dc4c0dca81a7411858e9',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x7b0c93965779cae8aa5d056764482eb121c45c135820dc4c0dca81a7411858e9',
																				children: []
																			},
																			{
																				name: '0x7b23ef9f897fa6a7528dcb7fd10024d7262440cc98124a4d89664ae15743aa2d',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x7b23ef9f897fa6a7528dcb7fd10024d7262440cc98124a4d89664ae15743aa2d',
																				children: []
																			},
																			{
																				name: '0x7be00cb81ad5bdead9b1be1a1eb3990e35d1ce52692bae5e330c0835511d659d',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x7be00cb81ad5bdead9b1be1a1eb3990e35d1ce52692bae5e330c0835511d659d',
																				children: []
																			},
																			{
																				name: '0x7d566dc197749cf8123be8d1f38b08c90c2df5b44a6c6e54eec9906580a41ea0',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x7d566dc197749cf8123be8d1f38b08c90c2df5b44a6c6e54eec9906580a41ea0',
																				children: []
																			},
																			{
																				name: '0x7d9e7de61ce0c48405926fab8de06990a997c42f3b5e6b19e3e3276cbb06e11e',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x7d9e7de61ce0c48405926fab8de06990a997c42f3b5e6b19e3e3276cbb06e11e',
																				children: []
																			},
																			{
																				name: '0x7dba8e74b5d512a3c3bd8a1f7ef111fe9f624ddeb935635385645ca5db1f7850',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x7dba8e74b5d512a3c3bd8a1f7ef111fe9f624ddeb935635385645ca5db1f7850',
																				children: []
																			},
																			{
																				name: '0x7ea922838c341c44f4dc705beee6f6a18d2b5d4c4ce88b4cd66618b0c179b670',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x7ea922838c341c44f4dc705beee6f6a18d2b5d4c4ce88b4cd66618b0c179b670',
																				children: []
																			},
																			{
																				name: '0x7ef9bfc04409dbc5fe483fbccb483d57e089940b07ba4b4e16c8245adfbb0f95',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x7ef9bfc04409dbc5fe483fbccb483d57e089940b07ba4b4e16c8245adfbb0f95',
																				children: []
																			},
																			{
																				name: '0x7f6ce7ade63857c4fd16ef7783fed2dfc4d7fb7e40615abdb653030b76aef0c6',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x7f6ce7ade63857c4fd16ef7783fed2dfc4d7fb7e40615abdb653030b76aef0c6',
																				children: []
																			},
																			{
																				name: '0x7f720712042d621b9507cca4049e1de0434d22e7e1e010156313aac304486d2a',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x7f720712042d621b9507cca4049e1de0434d22e7e1e010156313aac304486d2a',
																				children: []
																			},
																			{
																				name: '0x7f9a7efc89a306b995b23e050bbf848caf7d408000a14f21339a956b541aa784',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x7f9a7efc89a306b995b23e050bbf848caf7d408000a14f21339a956b541aa784',
																				children: []
																			},
																			{
																				name: '0x7fd89629c275d35404536b75de36f606d7ad9c0e9ce085cb960b8baf5ebee2f2',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x7fd89629c275d35404536b75de36f606d7ad9c0e9ce085cb960b8baf5ebee2f2',
																				children: []
																			},
																			{
																				name: '0x7fee3315db51fea5d1f4c98e55a45cb727ba1af2568a3c55db20dd336bafafbe',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x7fee3315db51fea5d1f4c98e55a45cb727ba1af2568a3c55db20dd336bafafbe',
																				children: []
																			},
																			{
																				name: '0x804b395e348a80a28295580fe86f9f4c11c735c13dd8c99bde85b29d3a091fd1',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x804b395e348a80a28295580fe86f9f4c11c735c13dd8c99bde85b29d3a091fd1',
																				children: []
																			},
																			{
																				name: '0x80a0894fed2b642347246fe628829f1f67e5cc72a5cf53159013cd5af1e2af57',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x80a0894fed2b642347246fe628829f1f67e5cc72a5cf53159013cd5af1e2af57',
																				children: []
																			},
																			{
																				name: '0x8103b1dc7e321121a5cf05bcab589e350e1a3cfccccb3ee10dcb33a94ca34e4c',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x8103b1dc7e321121a5cf05bcab589e350e1a3cfccccb3ee10dcb33a94ca34e4c',
																				children: []
																			},
																			{
																				name: '0x81c286135713b4bf2e78c548f5643766b5913dcd27a8e76469f146ab811e922d',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x81c286135713b4bf2e78c548f5643766b5913dcd27a8e76469f146ab811e922d',
																				children: []
																			},
																			{
																				name: '0x8238e4a129e55273468c1876da8c15680343cd19ce1d0a4b36d41e78825e422c',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x8238e4a129e55273468c1876da8c15680343cd19ce1d0a4b36d41e78825e422c',
																				children: []
																			},
																			{
																				name: '0x823e16417db625c7243d318067effb0707fae76abe8091786fdd0a341ecda59e',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x823e16417db625c7243d318067effb0707fae76abe8091786fdd0a341ecda59e',
																				children: []
																			},
																			{
																				name: '0x823faac17263429b36cd209a6ba88ae64b520fb328dfecaa4ce36d38d611283a',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x823faac17263429b36cd209a6ba88ae64b520fb328dfecaa4ce36d38d611283a',
																				children: []
																			},
																			{
																				name: '0x828a0ad6972d7dbed6b1ff57d16c85d132280fa83afb6ce588d4839901e98381',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x828a0ad6972d7dbed6b1ff57d16c85d132280fa83afb6ce588d4839901e98381',
																				children: []
																			},
																			{
																				name: '0x830d71a56d7993810179306715c9b3fb1291124d253ff9ed25d65dce3058d76f',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x830d71a56d7993810179306715c9b3fb1291124d253ff9ed25d65dce3058d76f',
																				children: []
																			},
																			{
																				name: '0x83321c86cd53d59a73de48d47cca004b35993d6801999e14879f65ce1af937fe',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x83321c86cd53d59a73de48d47cca004b35993d6801999e14879f65ce1af937fe',
																				children: []
																			},
																			{
																				name: '0x83362f135d44a206a4bd3515101f12f4dbcb20299b6eaba7f74a4a09c9703529',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x83362f135d44a206a4bd3515101f12f4dbcb20299b6eaba7f74a4a09c9703529',
																				children: []
																			},
																			{
																				name: '0x838d43d149b0c802fa3208e39aaebdede39e4b9bb1bbff1bb36b2cc54a28eb9c',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x838d43d149b0c802fa3208e39aaebdede39e4b9bb1bbff1bb36b2cc54a28eb9c',
																				children: []
																			},
																			{
																				name: '0x83accaebaab5d33bcc1911e9bd21c2748c77bc881cb22f9caf09a57cae6246b6',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x83accaebaab5d33bcc1911e9bd21c2748c77bc881cb22f9caf09a57cae6246b6',
																				children: []
																			},
																			{
																				name: '0x83f34ce121453953168292f8c0e22e8fa8712e22f3220ecb11a73db5f5124cc1',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x83f34ce121453953168292f8c0e22e8fa8712e22f3220ecb11a73db5f5124cc1',
																				children: []
																			},
																			{
																				name: '0x842092a3ea2768332076379e9fd91012800dbaf499bb57c1d3a88f48bcf69b56',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x842092a3ea2768332076379e9fd91012800dbaf499bb57c1d3a88f48bcf69b56',
																				children: []
																			},
																			{
																				name: '0x85602ac8246b6cfa516cb791852bc5318f916bead7734597b661d2b2420398c6',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x85602ac8246b6cfa516cb791852bc5318f916bead7734597b661d2b2420398c6',
																				children: []
																			},
																			{
																				name: '0x8569b7efebec65c73b9dc15c5ac2a9542870d286fa79a3feedffbaa94ed53002',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x8569b7efebec65c73b9dc15c5ac2a9542870d286fa79a3feedffbaa94ed53002',
																				children: []
																			},
																			{
																				name: '0x856e443f31b1a29c9562347ede7463837c5efd24e612b1acfec056955ffcf592',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x856e443f31b1a29c9562347ede7463837c5efd24e612b1acfec056955ffcf592',
																				children: []
																			},
																			{
																				name: '0x86697932600e11e9b6d576b428c43820159e909f8e2cdbdbc573ccb4e4ddb446',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x86697932600e11e9b6d576b428c43820159e909f8e2cdbdbc573ccb4e4ddb446',
																				children: []
																			},
																			{
																				name: '0x86a2693a3354bd82ea672db8b3474813e181c150e54322ab3e691a8aba6e43a0',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x86a2693a3354bd82ea672db8b3474813e181c150e54322ab3e691a8aba6e43a0',
																				children: []
																			},
																			{
																				name: '0x87bb1632d6d4f938ff0b3a29b160cab543ee7e10fd3d7df4dbc2394e761307c5',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x87bb1632d6d4f938ff0b3a29b160cab543ee7e10fd3d7df4dbc2394e761307c5',
																				children: []
																			},
																			{
																				name: '0x883eb32849adfb991b1d157d61808cd36dcabfb29f020c36e48473cb042923bb',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x883eb32849adfb991b1d157d61808cd36dcabfb29f020c36e48473cb042923bb',
																				children: []
																			},
																			{
																				name: '0x8894fa02fc6f36cbc485ae9145d05f247a78e220814fb8419ab261bd81f08f32',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x8894fa02fc6f36cbc485ae9145d05f247a78e220814fb8419ab261bd81f08f32',
																				children: []
																			},
																			{
																				name: '0x88eb44ba72b24f31bcd022e6a0f85e149f533ee5319cb4891f2eab0ef37baa34',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x88eb44ba72b24f31bcd022e6a0f85e149f533ee5319cb4891f2eab0ef37baa34',
																				children: []
																			},
																			{
																				name: '0x89215e60b52fcf7e95fe01e51dec8313c3e21cc3457d947d8a38a8cf04625c91',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x89215e60b52fcf7e95fe01e51dec8313c3e21cc3457d947d8a38a8cf04625c91',
																				children: []
																			},
																			{
																				name: '0x8937b8bb257af1b2e30fd8a7db1ce35c8edcee5b1e4a62a4b735a63a7d4dac30',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x8937b8bb257af1b2e30fd8a7db1ce35c8edcee5b1e4a62a4b735a63a7d4dac30',
																				children: []
																			},
																			{
																				name: '0x894f2f9594166c795c96b705a212f48f94039a2c933c9a7254f6b84c7f8c90bc',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x894f2f9594166c795c96b705a212f48f94039a2c933c9a7254f6b84c7f8c90bc',
																				children: []
																			},
																			{
																				name: '0x895537138f248769e9dfd94c4adcb8ca147797c1dfc87ef94a848cec70e41ba9',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x895537138f248769e9dfd94c4adcb8ca147797c1dfc87ef94a848cec70e41ba9',
																				children: []
																			},
																			{
																				name: '0x8976f37cdad76505b068b08fc543959b9d530399be63c6433c3fad6c07cf90ba',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x8976f37cdad76505b068b08fc543959b9d530399be63c6433c3fad6c07cf90ba',
																				children: []
																			},
																			{
																				name: '0x89b2add829cb6fcd017153fff428bc9faec4d06d643ecfc435af5b55a9e987f0',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x89b2add829cb6fcd017153fff428bc9faec4d06d643ecfc435af5b55a9e987f0',
																				children: []
																			},
																			{
																				name: '0x8a846c231574867317f7765196068bee3d28aac83cee1619ad97ed7468b3b08d',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x8a846c231574867317f7765196068bee3d28aac83cee1619ad97ed7468b3b08d',
																				children: []
																			},
																			{
																				name: '0x8b052d5091f51443947cc791c47baaa0b6ef58b2c637ae7252031a0891d17a03',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x8b052d5091f51443947cc791c47baaa0b6ef58b2c637ae7252031a0891d17a03',
																				children: []
																			},
																			{
																				name: '0x8bcd77de3cc3de3b0b565f7f44358bca07b48a1adf59a407d8e841f6d05e79c7',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x8bcd77de3cc3de3b0b565f7f44358bca07b48a1adf59a407d8e841f6d05e79c7',
																				children: []
																			},
																			{
																				name: '0x8bf4af310cd005417dd34630992b676bc9cc8ac92816c16701e9d073b0e426f2',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x8bf4af310cd005417dd34630992b676bc9cc8ac92816c16701e9d073b0e426f2',
																				children: []
																			},
																			{
																				name: '0x8cbd866302ac31eeffc7a1eb26ee5e16d84a1c1771d4b75f0d75a6c3cd695489',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x8cbd866302ac31eeffc7a1eb26ee5e16d84a1c1771d4b75f0d75a6c3cd695489',
																				children: []
																			},
																			{
																				name: '0x8d06e37ca06036e723fc37213c14c748fb99a13470813146d35b6edc5e3c4076',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x8d06e37ca06036e723fc37213c14c748fb99a13470813146d35b6edc5e3c4076',
																				children: []
																			},
																			{
																				name: '0x8d132e2f4baf59cdf0624a27458920a6f40049c3ae0efd399c7a5b4d5c76d57f',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x8d132e2f4baf59cdf0624a27458920a6f40049c3ae0efd399c7a5b4d5c76d57f',
																				children: []
																			},
																			{
																				name: '0x8d8421ff04bbad9fbbd04d5bca837e99dda760a4e4df9d477805f4d1041ea8f1',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x8d8421ff04bbad9fbbd04d5bca837e99dda760a4e4df9d477805f4d1041ea8f1',
																				children: []
																			},
																			{
																				name: '0x8d89844923bdf34988a45f6520573da06660ba897f1f70208e6fbc5998878503',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x8d89844923bdf34988a45f6520573da06660ba897f1f70208e6fbc5998878503',
																				children: []
																			},
																			{
																				name: '0x8d9288984d8c7745bfc14b56528ce5614bb95c521d944815c162698014ba0792',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x8d9288984d8c7745bfc14b56528ce5614bb95c521d944815c162698014ba0792',
																				children: []
																			},
																			{
																				name: '0x8d97f1cd6ac663735be08d1d2b6d02a159e711586461306ce60a2b7a6a565a9e',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x8d97f1cd6ac663735be08d1d2b6d02a159e711586461306ce60a2b7a6a565a9e',
																				children: []
																			},
																			{
																				name: '0x8db4f8146aa68eede2c1f662db843c0d07382918c7e0b3e470c3d952d7f0a47f',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x8db4f8146aa68eede2c1f662db843c0d07382918c7e0b3e470c3d952d7f0a47f',
																				children: []
																			},
																			{
																				name: '0x8e33f2ff687f77ca4159fef81634954b49f4036d3d9e6dd900486276cf709158',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x8e33f2ff687f77ca4159fef81634954b49f4036d3d9e6dd900486276cf709158',
																				children: []
																			},
																			{
																				name: '0x8e6adb40c50cf2ce81d7dd12d240fb881df715343ab61233124aadb87a9fd1fd',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x8e6adb40c50cf2ce81d7dd12d240fb881df715343ab61233124aadb87a9fd1fd',
																				children: []
																			},
																			{
																				name: '0x8ec039ccdb38f579b85f018f060196101889de07f33712d792f4d9e6e5ba4242',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x8ec039ccdb38f579b85f018f060196101889de07f33712d792f4d9e6e5ba4242',
																				children: []
																			},
																			{
																				name: '0x8f5c92f5541148668c22d01d29f2eb3ab0f5bcb87080eb58f1e7a6eb2e9e28d8',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x8f5c92f5541148668c22d01d29f2eb3ab0f5bcb87080eb58f1e7a6eb2e9e28d8',
																				children: []
																			},
																			{
																				name: '0x8faeacaacc8d83ed839b4006e4ebec6829d5174d88811826fa1b4cf7f6ef5612',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x8faeacaacc8d83ed839b4006e4ebec6829d5174d88811826fa1b4cf7f6ef5612',
																				children: []
																			},
																			{
																				name: '0x9001b7f1779cfcb424b9b01d768436a8bd5eb1c993a0a3706dcfb7612286f5b5',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x9001b7f1779cfcb424b9b01d768436a8bd5eb1c993a0a3706dcfb7612286f5b5',
																				children: []
																			},
																			{
																				name: '0x90168cfb9f295f6caf585f2374c9575eb701707793a117b7e2d2b75671e7b69b',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x90168cfb9f295f6caf585f2374c9575eb701707793a117b7e2d2b75671e7b69b',
																				children: []
																			},
																			{
																				name: '0x90a0550c12c1b988cffe2dfaeb487cd3fa3b105df78c34225d1e13651e096d14',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x90a0550c12c1b988cffe2dfaeb487cd3fa3b105df78c34225d1e13651e096d14',
																				children: []
																			},
																			{
																				name: '0x90dd006dcc4e778a2d60c862cf406b87eb0cce6299fad3324dc1d4189f593a0e',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x90dd006dcc4e778a2d60c862cf406b87eb0cce6299fad3324dc1d4189f593a0e',
																				children: []
																			},
																			{
																				name: '0x90ff4b44da95256e970d027d959bb63dfb017bf674906b59a89748b9b7e0f5b6',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x90ff4b44da95256e970d027d959bb63dfb017bf674906b59a89748b9b7e0f5b6',
																				children: []
																			},
																			{
																				name: '0x91339f704f0655fa2caff13d3bcd71e926dcf85eb7ada4f090032f83c83072f0',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x91339f704f0655fa2caff13d3bcd71e926dcf85eb7ada4f090032f83c83072f0',
																				children: []
																			},
																			{
																				name: '0x9196fffe0341b2f0ca7424926b22d9e9e35b4807a1f625fc20eeea1382d08dec',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x9196fffe0341b2f0ca7424926b22d9e9e35b4807a1f625fc20eeea1382d08dec',
																				children: []
																			},
																			{
																				name: '0x91ab3efdd85ac4bbf843cf6eaae408b599e5d92645b73e2c98877fc1583b2160',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x91ab3efdd85ac4bbf843cf6eaae408b599e5d92645b73e2c98877fc1583b2160',
																				children: []
																			},
																			{
																				name: '0x91bfbc386a41afcfd9b2533058d7e915a1d3829089cc268ff4333d54d6339ca1',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x91bfbc386a41afcfd9b2533058d7e915a1d3829089cc268ff4333d54d6339ca1',
																				children: []
																			},
																			{
																				name: '0x9237337d846fc90b0a7acbdee4ab91809298691873d28e1d64d91e6303ff6ba4',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x9237337d846fc90b0a7acbdee4ab91809298691873d28e1d64d91e6303ff6ba4',
																				children: []
																			},
																			{
																				name: '0x92831a1a1f205ed5322017c5d476494961f88bb2cf70107848c35f50aabd53e5',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x92831a1a1f205ed5322017c5d476494961f88bb2cf70107848c35f50aabd53e5',
																				children: []
																			},
																			{
																				name: '0x94021e6dc57a5dfbbaf02981782d3f8c8f8bd201fa832d3c84a9c04f54acd202',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x94021e6dc57a5dfbbaf02981782d3f8c8f8bd201fa832d3c84a9c04f54acd202',
																				children: []
																			},
																			{
																				name: '0x940a98181c1a8dd876dc0d6cedf010b0b3bf43342871173b2fcb84daa22bda56',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x940a98181c1a8dd876dc0d6cedf010b0b3bf43342871173b2fcb84daa22bda56',
																				children: []
																			},
																			{
																				name: '0x942167f5449b9567ab6f28267ca7a7d9b3a79094cbf0bda47af91769e6fac726',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x942167f5449b9567ab6f28267ca7a7d9b3a79094cbf0bda47af91769e6fac726',
																				children: []
																			},
																			{
																				name: '0x9479fca0d94b050c378e839300e71ae538a5413b02a050c45c0afb18e7585bc3',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x9479fca0d94b050c378e839300e71ae538a5413b02a050c45c0afb18e7585bc3',
																				children: []
																			},
																			{
																				name: '0x948f72f3f6e3b00cacfb8408f997156cc91765a68633300f17f49051a4b91608',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x948f72f3f6e3b00cacfb8408f997156cc91765a68633300f17f49051a4b91608',
																				children: []
																			},
																			{
																				name: '0x952fb445c4f6499684990bb00be2c710b1c1747ad157f331d0e00af54814b0b3',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x952fb445c4f6499684990bb00be2c710b1c1747ad157f331d0e00af54814b0b3',
																				children: []
																			},
																			{
																				name: '0x953dffede48c6d7090a7292dbd4810aa32d9ec6068fda9ec4184a5a503ba20a9',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x953dffede48c6d7090a7292dbd4810aa32d9ec6068fda9ec4184a5a503ba20a9',
																				children: []
																			},
																			{
																				name: '0x9553684ea4c3abc77e3d3ce15ecb76f2854e46ec91f7c8f83ba659a76250433e',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x9553684ea4c3abc77e3d3ce15ecb76f2854e46ec91f7c8f83ba659a76250433e',
																				children: []
																			},
																			{
																				name: '0x955fa73b5fb0b209e0d81a5cddcae998e776f5e474daa6e7b2c0d73bc9ab5dec',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x955fa73b5fb0b209e0d81a5cddcae998e776f5e474daa6e7b2c0d73bc9ab5dec',
																				children: []
																			},
																			{
																				name: '0x9595e5fa0511a741ae48cbe77828c0bea87d859b6d3f0e18be2a2fd2990c013d',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x9595e5fa0511a741ae48cbe77828c0bea87d859b6d3f0e18be2a2fd2990c013d',
																				children: []
																			},
																			{
																				name: '0x96546f89f846fcf6d37cdff2cd741f9a09e6fc4d4382204d135ce003b7d94a31',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x96546f89f846fcf6d37cdff2cd741f9a09e6fc4d4382204d135ce003b7d94a31',
																				children: []
																			},
																			{
																				name: '0x968f1f73b8e766e2ce0198c807d0c956aa384bfe64c98a18e56bfb970a13e7bb',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x968f1f73b8e766e2ce0198c807d0c956aa384bfe64c98a18e56bfb970a13e7bb',
																				children: []
																			},
																			{
																				name: '0x96981b0b9f795e336cf7dd35fbfdc7442285d02cf13782ac13300e1b5321913f',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x96981b0b9f795e336cf7dd35fbfdc7442285d02cf13782ac13300e1b5321913f',
																				children: []
																			},
																			{
																				name: '0x969c89655032b2555045751669ef11384d32562503b5146b0adbbc97a28da1f8',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x969c89655032b2555045751669ef11384d32562503b5146b0adbbc97a28da1f8',
																				children: []
																			},
																			{
																				name: '0x96ea92a33842446845c38992f5de53971471156e26b269c19a1f5864109ada03',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x96ea92a33842446845c38992f5de53971471156e26b269c19a1f5864109ada03',
																				children: []
																			},
																			{
																				name: '0x970e4fe4ae6ace548ed91d26aa15087a4c0c72214da61401c81d73a3a50ce220',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x970e4fe4ae6ace548ed91d26aa15087a4c0c72214da61401c81d73a3a50ce220',
																				children: []
																			},
																			{
																				name: '0x977d539f4ff340320d2a1ce96834f4fac9d1b91de1ee268eed934d03553f57e4',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x977d539f4ff340320d2a1ce96834f4fac9d1b91de1ee268eed934d03553f57e4',
																				children: []
																			},
																			{
																				name: '0x97bbc5541766703ed02eec26202b7bcde37c405c87672762e9878634224d8625',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x97bbc5541766703ed02eec26202b7bcde37c405c87672762e9878634224d8625',
																				children: []
																			},
																			{
																				name: '0x985e3db9f93f76ee8bace7c3dd5cc676a096accd5d9e09e9ae0fb6e492b14572',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x985e3db9f93f76ee8bace7c3dd5cc676a096accd5d9e09e9ae0fb6e492b14572',
																				children: []
																			},
																			{
																				name: '0x986c21c45d3115621972d8b066823a82872f2e7983456e72c8c88270ff616931',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x986c21c45d3115621972d8b066823a82872f2e7983456e72c8c88270ff616931',
																				children: []
																			},
																			{
																				name: '0x98af310988f3e6c16ce2b025cca21328edb08d431d4998724310a2c59047a25e',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x98af310988f3e6c16ce2b025cca21328edb08d431d4998724310a2c59047a25e',
																				children: []
																			},
																			{
																				name: '0x98b9610b1b61cb02cae304d8b8a4fbd4e5cb018d24adf59f728ff886b597e9dc',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x98b9610b1b61cb02cae304d8b8a4fbd4e5cb018d24adf59f728ff886b597e9dc',
																				children: []
																			},
																			{
																				name: '0x98cb7c58784cbfc5ebcd617691a0aeff7209cb49c28d80152b9006f4cc62b488',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x98cb7c58784cbfc5ebcd617691a0aeff7209cb49c28d80152b9006f4cc62b488',
																				children: []
																			},
																			{
																				name: '0x991a8ab5ccc7af04c5d1327aaff520a074e1444bf7fcde2fcfcb0ad58b9c2af4',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x991a8ab5ccc7af04c5d1327aaff520a074e1444bf7fcde2fcfcb0ad58b9c2af4',
																				children: []
																			},
																			{
																				name: '0x99a1c61800c9a399a3f53d05d03cdd7337ef42c03e86216cecee83ec6463d5e9',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x99a1c61800c9a399a3f53d05d03cdd7337ef42c03e86216cecee83ec6463d5e9',
																				children: []
																			},
																			{
																				name: '0x99de5c967d8206ef4b75c0afab3df2a59eb02b05c282821db803831008ac25b4',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x99de5c967d8206ef4b75c0afab3df2a59eb02b05c282821db803831008ac25b4',
																				children: []
																			},
																			{
																				name: '0x9acb58b4cbd172a52940a39827f9bf6d700ef4bbae432ba09bd883b09fc4b4e7',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x9acb58b4cbd172a52940a39827f9bf6d700ef4bbae432ba09bd883b09fc4b4e7',
																				children: []
																			},
																			{
																				name: '0x9ae82720731713e04a1bd43cb2120308e31f913006035efe5d720f33c5557b6c',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x9ae82720731713e04a1bd43cb2120308e31f913006035efe5d720f33c5557b6c',
																				children: []
																			},
																			{
																				name: '0x9af488c47e118f9d69ee485084e3fde1712131a32bf7835580d675b37501631e',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x9af488c47e118f9d69ee485084e3fde1712131a32bf7835580d675b37501631e',
																				children: []
																			},
																			{
																				name: '0x9afb3782970fd89cb679c4b7963a94195c437b36aa633d7771fa335af851f802',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x9afb3782970fd89cb679c4b7963a94195c437b36aa633d7771fa335af851f802',
																				children: []
																			},
																			{
																				name: '0x9b4b69c2201021f942741c7146921789ff5f769927205c52414bbf698b6e5b91',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x9b4b69c2201021f942741c7146921789ff5f769927205c52414bbf698b6e5b91',
																				children: []
																			},
																			{
																				name: '0x9b57400c0485381381f766fc4a551ff2a4e9f9b7424b62e6ce7805d9a9e88872',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x9b57400c0485381381f766fc4a551ff2a4e9f9b7424b62e6ce7805d9a9e88872',
																				children: []
																			},
																			{
																				name: '0x9be7dbbbfd80cbf90f75fe06316253938c84437661e4ddecf82d0e855ead1060',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x9be7dbbbfd80cbf90f75fe06316253938c84437661e4ddecf82d0e855ead1060',
																				children: []
																			},
																			{
																				name: '0x9c2eab63ecbda68309aba3e36fa98cdafd50d4f67d310c2c86ef9a8e4d7d024b',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x9c2eab63ecbda68309aba3e36fa98cdafd50d4f67d310c2c86ef9a8e4d7d024b',
																				children: []
																			},
																			{
																				name: '0x9cdbbd092634efdc0e7033dc1c49d9ea5fc9bc5969ba708f55e05b6fcac12177',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x9cdbbd092634efdc0e7033dc1c49d9ea5fc9bc5969ba708f55e05b6fcac12177',
																				children: []
																			},
																			{
																				name: '0x9d0d275efbd37d8a8855f6f2c761fa5983293dd8ce202ee5196626de8fcd4469',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x9d0d275efbd37d8a8855f6f2c761fa5983293dd8ce202ee5196626de8fcd4469',
																				children: []
																			},
																			{
																				name: '0x9d5ed084439e2a3cd72c384495216089dcdc70178cf09467e6b957c2d0b9ae1b',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x9d5ed084439e2a3cd72c384495216089dcdc70178cf09467e6b957c2d0b9ae1b',
																				children: []
																			},
																			{
																				name: '0x9d7adf1d8d19f89848f384168739be383a8223a3a67980e0d8d0793420873476',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x9d7adf1d8d19f89848f384168739be383a8223a3a67980e0d8d0793420873476',
																				children: []
																			},
																			{
																				name: '0x9df4666296ee324a6f11e9f664e35e7fd6b6e8c9e9058ce6ee9ad5c5343c2f87',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x9df4666296ee324a6f11e9f664e35e7fd6b6e8c9e9058ce6ee9ad5c5343c2f87',
																				children: []
																			},
																			{
																				name: '0x9e23538e7dacceccf6d2c0cc8da153d5746a006d4ac78d7a1bb97f49d5fe67bd',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x9e23538e7dacceccf6d2c0cc8da153d5746a006d4ac78d7a1bb97f49d5fe67bd',
																				children: []
																			},
																			{
																				name: '0x9e2bc7424ad450db31086cdbcb8e4934117cb62dcd3a4a1c0b8245585bf407c1',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x9e2bc7424ad450db31086cdbcb8e4934117cb62dcd3a4a1c0b8245585bf407c1',
																				children: []
																			},
																			{
																				name: '0x9e59de50d9e5979fc03ac5bcacdb581c823dbd27d63a036131e17b391f2fac88',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x9e59de50d9e5979fc03ac5bcacdb581c823dbd27d63a036131e17b391f2fac88',
																				children: []
																			},
																			{
																				name: '0x9edee9ffe3669ff9be38c0fa16a042e46dbca2171a5e287eba5742f180cedd7e',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x9edee9ffe3669ff9be38c0fa16a042e46dbca2171a5e287eba5742f180cedd7e',
																				children: []
																			},
																			{
																				name: '0x9ee1326e36b2dfa1311b756bc49121debc708b315ce45d92f12cbaba6b990f25',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x9ee1326e36b2dfa1311b756bc49121debc708b315ce45d92f12cbaba6b990f25',
																				children: []
																			},
																			{
																				name: '0x9f490bd642305a8fdb47ec6d11df43f11ea2a961cbc62ae5de4a3d26b56bd3d3',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x9f490bd642305a8fdb47ec6d11df43f11ea2a961cbc62ae5de4a3d26b56bd3d3',
																				children: []
																			},
																			{
																				name: '0x9fdd62cd83c1b2b48f902d55365614f0a8e32c9816bcf5fe388ff8870e1b9ac1',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0x9fdd62cd83c1b2b48f902d55365614f0a8e32c9816bcf5fe388ff8870e1b9ac1',
																				children: []
																			},
																			{
																				name: '0xa0e74b8f6fed4167e16515446f7cbb808b9269bbfae990c5132dcd399a7925e3',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xa0e74b8f6fed4167e16515446f7cbb808b9269bbfae990c5132dcd399a7925e3',
																				children: []
																			},
																			{
																				name: '0xa1549d73230118716bc08865b8d62454f360ddaf40eee2158e458e52125d4ef1',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xa1549d73230118716bc08865b8d62454f360ddaf40eee2158e458e52125d4ef1',
																				children: []
																			},
																			{
																				name: '0xa16196124e89f598426ab5e334ecfacf3058d5b540e3834ce51beea5ed714933',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xa16196124e89f598426ab5e334ecfacf3058d5b540e3834ce51beea5ed714933',
																				children: []
																			},
																			{
																				name: '0xa174c818319c3b56daf32675cd556e12051e54ed3b04d90edde0eb45ae68ebe3',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xa174c818319c3b56daf32675cd556e12051e54ed3b04d90edde0eb45ae68ebe3',
																				children: []
																			},
																			{
																				name: '0xa21802b0cec6e156871f36c7adda98354a93b5c066d2309496f41c192cde7c68',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xa21802b0cec6e156871f36c7adda98354a93b5c066d2309496f41c192cde7c68',
																				children: []
																			},
																			{
																				name: '0xa33ae3e3fe7b971bff52abe3417c68d6db0e701c1659c9caa2480a74d7596a3c',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xa33ae3e3fe7b971bff52abe3417c68d6db0e701c1659c9caa2480a74d7596a3c',
																				children: []
																			},
																			{
																				name: '0xa340e3db1332c21f20f5c08bef0fa459e733575f9a7e2f5faca64f72cd5a54f2',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xa340e3db1332c21f20f5c08bef0fa459e733575f9a7e2f5faca64f72cd5a54f2',
																				children: []
																			},
																			{
																				name: '0xa355a99d3caf54b8c30f7745c95a3e668d06a44716601c079c1fbac525e2bfb9',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xa355a99d3caf54b8c30f7745c95a3e668d06a44716601c079c1fbac525e2bfb9',
																				children: []
																			},
																			{
																				name: '0xa42920de011cb970399d77ef6b3acc9c9069664043fd398e175186cf27e5069f',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xa42920de011cb970399d77ef6b3acc9c9069664043fd398e175186cf27e5069f',
																				children: []
																			},
																			{
																				name: '0xa4619b0dc1bf1c004994f2022adf1536dbb93f19427817073ede9fd5d9b47368',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xa4619b0dc1bf1c004994f2022adf1536dbb93f19427817073ede9fd5d9b47368',
																				children: []
																			},
																			{
																				name: '0xa4ebb699dc84e45328b6118b3b738e096e985dff115d60b0553d4e1ec4617137',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xa4ebb699dc84e45328b6118b3b738e096e985dff115d60b0553d4e1ec4617137',
																				children: []
																			},
																			{
																				name: '0xa505ec403557a903e40102c23094ca30363f0d962c5ae23e42036b0908b959db',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xa505ec403557a903e40102c23094ca30363f0d962c5ae23e42036b0908b959db',
																				children: []
																			},
																			{
																				name: '0xa57eb8b4d9fce738327bb7be057158710606d8929da280b4d1bf29caf532f479',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xa57eb8b4d9fce738327bb7be057158710606d8929da280b4d1bf29caf532f479',
																				children: []
																			},
																			{
																				name: '0xa5a0c25c79e428eba04fb98b3fb2a34db45ab26d4c8faf0d7e39d66a63891e64',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xa5a0c25c79e428eba04fb98b3fb2a34db45ab26d4c8faf0d7e39d66a63891e64',
																				children: []
																			},
																			{
																				name: '0xa684d12435a8ce17c68e1e91b97226e501d300eea2af83caf76f4ea88738d080',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xa684d12435a8ce17c68e1e91b97226e501d300eea2af83caf76f4ea88738d080',
																				children: []
																			},
																			{
																				name: '0xa73394d8478ede5a6df398823b1e81c80fbcd65c7adb02ba745f4c35454f78a4',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xa73394d8478ede5a6df398823b1e81c80fbcd65c7adb02ba745f4c35454f78a4',
																				children: []
																			},
																			{
																				name: '0xa9b8d012a3cb4c3d9f9a774980a5a192ff0bce129842eb91d4e1a2dc022493ad',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xa9b8d012a3cb4c3d9f9a774980a5a192ff0bce129842eb91d4e1a2dc022493ad',
																				children: []
																			},
																			{
																				name: '0xa9d5b0b555a1fcf28380cb9c315f937a56e9951fcd93c74d052ef89b8b987a6d',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xa9d5b0b555a1fcf28380cb9c315f937a56e9951fcd93c74d052ef89b8b987a6d',
																				children: []
																			},
																			{
																				name: '0xaa18a8b7791ab96d269a1f446bede6d009b4c4ab1413ff55f0fb93d268cfce45',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xaa18a8b7791ab96d269a1f446bede6d009b4c4ab1413ff55f0fb93d268cfce45',
																				children: []
																			},
																			{
																				name: '0xaa62702f395362411a89f581cad9faef86110a6f745c8f201428b16f8663c270',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xaa62702f395362411a89f581cad9faef86110a6f745c8f201428b16f8663c270',
																				children: []
																			},
																			{
																				name: '0xaa70cada7d6ed5201c9edbf428bca668c1485604808584e35f0a97261d9eef79',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xaa70cada7d6ed5201c9edbf428bca668c1485604808584e35f0a97261d9eef79',
																				children: []
																			},
																			{
																				name: '0xaad3cc8665c8f05e7e30584181a13e29fba1e4297262059534eee7b7fb36ae10',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xaad3cc8665c8f05e7e30584181a13e29fba1e4297262059534eee7b7fb36ae10',
																				children: []
																			},
																			{
																				name: '0xaada81624f2be6abd31f2433dac2642a03414cdb20d494314a4d3d889281fb5e',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xaada81624f2be6abd31f2433dac2642a03414cdb20d494314a4d3d889281fb5e',
																				children: []
																			},
																			{
																				name: '0xaae095f1fd39d20418efd6ded79303fe8b53751907a17d2723594480655785f0',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xaae095f1fd39d20418efd6ded79303fe8b53751907a17d2723594480655785f0',
																				children: []
																			},
																			{
																				name: '0xaaec7a9174f31793e7c28021ffb661bfffa30cedb4b7082c0baae91d52e96fd7',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xaaec7a9174f31793e7c28021ffb661bfffa30cedb4b7082c0baae91d52e96fd7',
																				children: []
																			},
																			{
																				name: '0xab5e63352d0f05881bdfa1631cc0f7fc1669175a00d608828a924df481a9e4bd',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xab5e63352d0f05881bdfa1631cc0f7fc1669175a00d608828a924df481a9e4bd',
																				children: []
																			},
																			{
																				name: '0xabe0c749b0045744ebc08a5fb785a18ed139b52685271d6e399923ca20931d3e',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xabe0c749b0045744ebc08a5fb785a18ed139b52685271d6e399923ca20931d3e',
																				children: []
																			},
																			{
																				name: '0xac74d43a068340fdafc27bcabf5cfe8ed3abf0697c3f3fa02437c34e03e1a225',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xac74d43a068340fdafc27bcabf5cfe8ed3abf0697c3f3fa02437c34e03e1a225',
																				children: []
																			},
																			{
																				name: '0xac81734d587742281ed2a54da8b980aca4f62605e791c426a60f06a342f8edee',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xac81734d587742281ed2a54da8b980aca4f62605e791c426a60f06a342f8edee',
																				children: []
																			},
																			{
																				name: '0xaccb109d5ba68583752ab2e5835159f5d3df08ed7269c9e958cdf54551f71c55',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xaccb109d5ba68583752ab2e5835159f5d3df08ed7269c9e958cdf54551f71c55',
																				children: []
																			},
																			{
																				name: '0xacfaf9e1c4d57388d6b926ef0edd7c03f44dbd64f8a57e1e3288815caaa5499a',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xacfaf9e1c4d57388d6b926ef0edd7c03f44dbd64f8a57e1e3288815caaa5499a',
																				children: []
																			},
																			{
																				name: '0xadc259b7c48ad388304f782f66bd4698d2fa93235f9da6972751df2c415b5dcb',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xadc259b7c48ad388304f782f66bd4698d2fa93235f9da6972751df2c415b5dcb',
																				children: []
																			},
																			{
																				name: '0xade5b97f82676d7c4320aef31574e7b19de565b988ad54fa53091b23a356fd74',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xade5b97f82676d7c4320aef31574e7b19de565b988ad54fa53091b23a356fd74',
																				children: []
																			},
																			{
																				name: '0xae0067c4905719d9371c8d75a889efeb9298e74881dc39b89bd59f0349307ffc',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xae0067c4905719d9371c8d75a889efeb9298e74881dc39b89bd59f0349307ffc',
																				children: []
																			},
																			{
																				name: '0xae97313360f85d8fba92497a1d401ca2a31eea859b54643f6d416889277a2ef3',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xae97313360f85d8fba92497a1d401ca2a31eea859b54643f6d416889277a2ef3',
																				children: []
																			},
																			{
																				name: '0xae9c208cf58fd5ba36737c9ee5dcfa7f152d0fb5a5a99eebb7c881ebc2fe59e0',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xae9c208cf58fd5ba36737c9ee5dcfa7f152d0fb5a5a99eebb7c881ebc2fe59e0',
																				children: []
																			},
																			{
																				name: '0xaeab97f96cf9877fee2883315d459552b2b921edc16d7ceac6eab944dd88919c',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xaeab97f96cf9877fee2883315d459552b2b921edc16d7ceac6eab944dd88919c',
																				children: []
																			},
																			{
																				name: '0xaeb85bcce673a96c79f52c4724e2f33584bbb8b5dbdd39118ce94c12f9fea129',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xaeb85bcce673a96c79f52c4724e2f33584bbb8b5dbdd39118ce94c12f9fea129',
																				children: []
																			},
																			{
																				name: '0xb0cf75225ea9d8b1eeb515d619f9042e7a23bca5b756ef89a8f7347b4dda8e25',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xb0cf75225ea9d8b1eeb515d619f9042e7a23bca5b756ef89a8f7347b4dda8e25',
																				children: []
																			},
																			{
																				name: '0xb196672db3293fdebdbd4cbea950823ff84805547c7345710a1cf9d0db52938f',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xb196672db3293fdebdbd4cbea950823ff84805547c7345710a1cf9d0db52938f',
																				children: []
																			},
																			{
																				name: '0xb1a8cb749291e6ccc7ef85b2f02749cefc9c2af41e5c4f4b4244ef0378be0345',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xb1a8cb749291e6ccc7ef85b2f02749cefc9c2af41e5c4f4b4244ef0378be0345',
																				children: []
																			},
																			{
																				name: '0xb2140b855c3afee79d34a293fc9ec6d9735bfd00d6771f7a1e97a04ee6310ab2',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xb2140b855c3afee79d34a293fc9ec6d9735bfd00d6771f7a1e97a04ee6310ab2',
																				children: []
																			},
																			{
																				name: '0xb29d83c26cdd2a64959263abbcfc4a6937f0c9fccaf98580ca56faded65be244',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xb29d83c26cdd2a64959263abbcfc4a6937f0c9fccaf98580ca56faded65be244',
																				children: []
																			},
																			{
																				name: '0xb2d9e3c390bf6d1c70d93e892d365d5c5c20dc2c6a21d696d263b8b66968076d',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xb2d9e3c390bf6d1c70d93e892d365d5c5c20dc2c6a21d696d263b8b66968076d',
																				children: []
																			},
																			{
																				name: '0xb2db7142fa83210a7d78d9c12ac49c043b3cbbd482224fea6e3da00aa5a5ae2d',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xb2db7142fa83210a7d78d9c12ac49c043b3cbbd482224fea6e3da00aa5a5ae2d',
																				children: []
																			},
																			{
																				name: '0xb301f7fc8c230db0c8734b7de938eb17335925f924e7ed618a734052c08f979f',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xb301f7fc8c230db0c8734b7de938eb17335925f924e7ed618a734052c08f979f',
																				children: []
																			},
																			{
																				name: '0xb303a79ae49121c1ddb810a3d017b3588e0cd85fdcb20b8a6190c1a46a8db4f0',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xb303a79ae49121c1ddb810a3d017b3588e0cd85fdcb20b8a6190c1a46a8db4f0',
																				children: []
																			},
																			{
																				name: '0xb328e9c23cdae241a919ed0115c55b9a7851911b88c22b8b56626688de29346d',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xb328e9c23cdae241a919ed0115c55b9a7851911b88c22b8b56626688de29346d',
																				children: []
																			},
																			{
																				name: '0xb34f17e153179ce6ddb34fba5b400364ba9a2a800bf0e0faa3153f5d80ebb744',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xb34f17e153179ce6ddb34fba5b400364ba9a2a800bf0e0faa3153f5d80ebb744',
																				children: []
																			},
																			{
																				name: '0xb40c7bacaa4cbd9d15f646626f71c20dbe714a1a4d67b0c890f931791b815122',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xb40c7bacaa4cbd9d15f646626f71c20dbe714a1a4d67b0c890f931791b815122',
																				children: []
																			},
																			{
																				name: '0xb51c7649faa89c4fc58ee1b339fc4507e2d4ae4e5a7cfe2441287180265e9781',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xb51c7649faa89c4fc58ee1b339fc4507e2d4ae4e5a7cfe2441287180265e9781',
																				children: []
																			},
																			{
																				name: '0xb5d821af5d3d4d40f1f1890502d73e3d7f61edb75e664ff8e827fa01a006f39f',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xb5d821af5d3d4d40f1f1890502d73e3d7f61edb75e664ff8e827fa01a006f39f',
																				children: []
																			},
																			{
																				name: '0xb663828d6217467c8a1838a03793da896cbe745b150ebd57d82f814ca579fc22',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xb663828d6217467c8a1838a03793da896cbe745b150ebd57d82f814ca579fc22',
																				children: []
																			},
																			{
																				name: '0xb67eb781ec4afbb9a2b06c63c9b513d235704d1468bd9498b3cf2d0a950fa1ea',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xb67eb781ec4afbb9a2b06c63c9b513d235704d1468bd9498b3cf2d0a950fa1ea',
																				children: []
																			},
																			{
																				name: '0xb84ea23611454f8ac17303fc2592823f00de23dc1088ca7526ef5ce3595ace72',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xb84ea23611454f8ac17303fc2592823f00de23dc1088ca7526ef5ce3595ace72',
																				children: []
																			},
																			{
																				name: '0xb8a6b87785562fc7a497b2c9a272208876f52e7ff1a189359c9a90947f6a19b2',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xb8a6b87785562fc7a497b2c9a272208876f52e7ff1a189359c9a90947f6a19b2',
																				children: []
																			},
																			{
																				name: '0xb8d7aca58b8d000d1b5d3e80da7260a6130ec4f92d4aa7f5d7ec8a419785e3c0',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xb8d7aca58b8d000d1b5d3e80da7260a6130ec4f92d4aa7f5d7ec8a419785e3c0',
																				children: []
																			},
																			{
																				name: '0xb8d7d9e66a60c239e7a60110efcf8de6c705580ed924d0dde141f4a0e2c90105',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xb8d7d9e66a60c239e7a60110efcf8de6c705580ed924d0dde141f4a0e2c90105',
																				children: []
																			},
																			{
																				name: '0xbab195270883861fde97f8d1feadc7282559241505c9d0dea553c71b630f6d91',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xbab195270883861fde97f8d1feadc7282559241505c9d0dea553c71b630f6d91',
																				children: []
																			},
																			{
																				name: '0xbab1b714c5533a46ee27a9c124d6f9281ca54831fc288d4d0c133dae3a57254a',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xbab1b714c5533a46ee27a9c124d6f9281ca54831fc288d4d0c133dae3a57254a',
																				children: []
																			},
																			{
																				name: '0xbb4dbe161aa45f1b8c2193b9fadf244f7e30605152a60e1858dbffc8dd891b82',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xbb4dbe161aa45f1b8c2193b9fadf244f7e30605152a60e1858dbffc8dd891b82',
																				children: []
																			},
																			{
																				name: '0xbbc2cf36e41580a2540442cd4c33d18ad7aa07e69923caaf1defa77acf473e35',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xbbc2cf36e41580a2540442cd4c33d18ad7aa07e69923caaf1defa77acf473e35',
																				children: []
																			},
																			{
																				name: '0xbca26b87701ea61be606cdfbf1ab020f1a55c6792071689f385b96b437c82a51',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xbca26b87701ea61be606cdfbf1ab020f1a55c6792071689f385b96b437c82a51',
																				children: []
																			},
																			{
																				name: '0xbca6a1ffdbfdbf2cd30cccef474cc3d3dddba99a38a2a7c7b3d2d6ffcbe89195',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xbca6a1ffdbfdbf2cd30cccef474cc3d3dddba99a38a2a7c7b3d2d6ffcbe89195',
																				children: []
																			},
																			{
																				name: '0xbcb957e01b464a4cfc59e008d568f4f6b43eb10483ec40f21c9a7d23c0d3bf02',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xbcb957e01b464a4cfc59e008d568f4f6b43eb10483ec40f21c9a7d23c0d3bf02',
																				children: []
																			},
																			{
																				name: '0xbdaf595f0ecb4b63751649d728d3387e352d3ed281d9c0b357b475da6bd56441',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xbdaf595f0ecb4b63751649d728d3387e352d3ed281d9c0b357b475da6bd56441',
																				children: []
																			},
																			{
																				name: '0xbde4ba4c2e274a60ce15c1cfff9e5c42e41654ac8b6d906a57efa4bd3c29f47d',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xbde4ba4c2e274a60ce15c1cfff9e5c42e41654ac8b6d906a57efa4bd3c29f47d',
																				children: []
																			},
																			{
																				name: '0xbdf1aa53f413901b9c7f8e5bd6c2bbc7cc91270c4c587e8bf5a67a7d03a89922',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xbdf1aa53f413901b9c7f8e5bd6c2bbc7cc91270c4c587e8bf5a67a7d03a89922',
																				children: []
																			},
																			{
																				name: '0xbe21a06129308e0495431d12286127897aff07a8ade3970495a4404d97f9eaaa',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xbe21a06129308e0495431d12286127897aff07a8ade3970495a4404d97f9eaaa',
																				children: []
																			},
																			{
																				name: '0xbedc5dbb8b18244872f921e144ef9b407e553c13fa8a805a121fa83bc2b3eef3',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xbedc5dbb8b18244872f921e144ef9b407e553c13fa8a805a121fa83bc2b3eef3',
																				children: []
																			},
																			{
																				name: '0xbf8c49bc8dae808d3d2efdcbba4b31b979147c982c324aced9cdefb082e51c41',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xbf8c49bc8dae808d3d2efdcbba4b31b979147c982c324aced9cdefb082e51c41',
																				children: []
																			},
																			{
																				name: '0xbfa375eac6eefeb7ed9f49059222be984cf0d589258d7d67651a5ff51a0a44fa',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xbfa375eac6eefeb7ed9f49059222be984cf0d589258d7d67651a5ff51a0a44fa',
																				children: []
																			},
																			{
																				name: '0xbfa76a45bc299a83f931bc94bea95a453b92810121ba7dcae7c115ba50d3bf22',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xbfa76a45bc299a83f931bc94bea95a453b92810121ba7dcae7c115ba50d3bf22',
																				children: []
																			},
																			{
																				name: '0xbfac52486cd337351edd89e4ea456de9c8687f717ccbf24a41dbdbc999e55237',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xbfac52486cd337351edd89e4ea456de9c8687f717ccbf24a41dbdbc999e55237',
																				children: []
																			},
																			{
																				name: '0xbfac5e1c6bf6ef29b12f7723857695fd2f4da9a11a7d88162c15e9124c243a4a',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xbfac5e1c6bf6ef29b12f7723857695fd2f4da9a11a7d88162c15e9124c243a4a',
																				children: []
																			},
																			{
																				name: '0xc00e3487300f769b7a47adee1dea7b9dd1e4f2587117ae6af99a14a30008708d',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xc00e3487300f769b7a47adee1dea7b9dd1e4f2587117ae6af99a14a30008708d',
																				children: []
																			},
																			{
																				name: '0xc038468290e5696a232890029b8d327280c2736911a7d1ed1e644f701bdbb6da',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xc038468290e5696a232890029b8d327280c2736911a7d1ed1e644f701bdbb6da',
																				children: []
																			},
																			{
																				name: '0xc04cc5f89a6f53c0eaff455af1e779cf757eb5c9f6f9e34bd3e3ab4a6e1673d4',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xc04cc5f89a6f53c0eaff455af1e779cf757eb5c9f6f9e34bd3e3ab4a6e1673d4',
																				children: []
																			},
																			{
																				name: '0xc066bcf886d94184ee57549727c29e940945159833f9e0285e15e7301181b28a',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xc066bcf886d94184ee57549727c29e940945159833f9e0285e15e7301181b28a',
																				children: []
																			},
																			{
																				name: '0xc1759bf363418199215810c95a1a387826841a6d7cee7d9748db6dd83279f671',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xc1759bf363418199215810c95a1a387826841a6d7cee7d9748db6dd83279f671',
																				children: []
																			},
																			{
																				name: '0xc17d6e4e970936c807d7728a361d1d15597d3154e64025b183a8a4294b6d6121',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xc17d6e4e970936c807d7728a361d1d15597d3154e64025b183a8a4294b6d6121',
																				children: []
																			},
																			{
																				name: '0xc18fa7588faf50f1cff5d75a08efc9fd21904534003d992adc25835370592d9f',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xc18fa7588faf50f1cff5d75a08efc9fd21904534003d992adc25835370592d9f',
																				children: []
																			},
																			{
																				name: '0xc19087332021e12c1585ba38370f9a87d930b6b9edcbcd0191dbb9d6d142f5b8',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xc19087332021e12c1585ba38370f9a87d930b6b9edcbcd0191dbb9d6d142f5b8',
																				children: []
																			},
																			{
																				name: '0xc32f7c8469f4300992554be20a9b5f6117596a66027cacca707d6267219e6a68',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xc32f7c8469f4300992554be20a9b5f6117596a66027cacca707d6267219e6a68',
																				children: []
																			},
																			{
																				name: '0xc413e2eb458cac895546032b2374930d4e324f33adac544e10ff3c7eb3834364',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xc413e2eb458cac895546032b2374930d4e324f33adac544e10ff3c7eb3834364',
																				children: []
																			},
																			{
																				name: '0xc4c03535d27646fbbd6857fb5fda8890f66d8e65e6c2a6ffa5afb18b53860dca',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xc4c03535d27646fbbd6857fb5fda8890f66d8e65e6c2a6ffa5afb18b53860dca',
																				children: []
																			},
																			{
																				name: '0xc4ee663f886abed25f07ff9c5ed9328dcaf6f7920b92e33fe994170edf1ff72e',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xc4ee663f886abed25f07ff9c5ed9328dcaf6f7920b92e33fe994170edf1ff72e',
																				children: []
																			},
																			{
																				name: '0xc5676c51392126b710324958487a4d4e6648668c325a8ac383f5cdbbf4aed69e',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xc5676c51392126b710324958487a4d4e6648668c325a8ac383f5cdbbf4aed69e',
																				children: []
																			},
																			{
																				name: '0xc5fe582ad59f464aaaf01096f6e8e9650687c4a7f07282935ef5de3839355ef3',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xc5fe582ad59f464aaaf01096f6e8e9650687c4a7f07282935ef5de3839355ef3',
																				children: []
																			},
																			{
																				name: '0xc66a9ae01e76503f4071b1904f7bbae9a04e457143988c586c83ecaa7fe87b12',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xc66a9ae01e76503f4071b1904f7bbae9a04e457143988c586c83ecaa7fe87b12',
																				children: []
																			},
																			{
																				name: '0xc6f6d29dbcc83b0573d52a07f8e4536d71d95c6ce4fc02d3d3f1b63bd4e1ed31',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xc6f6d29dbcc83b0573d52a07f8e4536d71d95c6ce4fc02d3d3f1b63bd4e1ed31',
																				children: []
																			},
																			{
																				name: '0xc7abe17a209fcab08e2d7d939cf3df11f5b80cf03d10b50893f38df12fdebb07',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xc7abe17a209fcab08e2d7d939cf3df11f5b80cf03d10b50893f38df12fdebb07',
																				children: []
																			},
																			{
																				name: '0xc836a86c1d9c400f0a7925ea60ac94f12c93775fcebaa21b33fd644f314522e9',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xc836a86c1d9c400f0a7925ea60ac94f12c93775fcebaa21b33fd644f314522e9',
																				children: []
																			},
																			{
																				name: '0xc83eaef8ae4e9dd49766923127018f544eb6629c11bde012d27e12bd1311872a',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xc83eaef8ae4e9dd49766923127018f544eb6629c11bde012d27e12bd1311872a',
																				children: []
																			},
																			{
																				name: '0xc88781b3a23c23ca4f1daeff7a88675f8971b52c1260fd9371d6c2d315251522',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xc88781b3a23c23ca4f1daeff7a88675f8971b52c1260fd9371d6c2d315251522',
																				children: []
																			},
																			{
																				name: '0xc8c5b2444f7680d212a1d12c6fab00b67f1240e050ac369da248d5312a2db52f',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xc8c5b2444f7680d212a1d12c6fab00b67f1240e050ac369da248d5312a2db52f',
																				children: []
																			},
																			{
																				name: '0xc8dbdb2a3063c2d182870a25d5d70b919f9e9ecf92cb07b2354a72b8f1b91051',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xc8dbdb2a3063c2d182870a25d5d70b919f9e9ecf92cb07b2354a72b8f1b91051',
																				children: []
																			},
																			{
																				name: '0xc8e289b5e4dea21c4c3d6ff8fc57630088493831b9e44619568484eedd0c878a',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xc8e289b5e4dea21c4c3d6ff8fc57630088493831b9e44619568484eedd0c878a',
																				children: []
																			},
																			{
																				name: '0xc8fabe25bc87a95ac55c3e8e18d62a695c92f91a8feb7f98931b51bf4175109c',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xc8fabe25bc87a95ac55c3e8e18d62a695c92f91a8feb7f98931b51bf4175109c',
																				children: []
																			},
																			{
																				name: '0xc941f30b0714306d256a8efa56d9b1fb9e63ebd94de14d6a4b5d9c52ece98bc5',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xc941f30b0714306d256a8efa56d9b1fb9e63ebd94de14d6a4b5d9c52ece98bc5',
																				children: []
																			},
																			{
																				name: '0xc95fd61e3112518449e41756cca0c3d6eaa047b23e1cf342b8f3e7771d40445f',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xc95fd61e3112518449e41756cca0c3d6eaa047b23e1cf342b8f3e7771d40445f',
																				children: []
																			},
																			{
																				name: '0xc9f11cb162c946c71212ef1009a19e12e476cbc4cd1d5ae1a64c8ba3ee8263c3',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xc9f11cb162c946c71212ef1009a19e12e476cbc4cd1d5ae1a64c8ba3ee8263c3',
																				children: []
																			},
																			{
																				name: '0xca032a8e5955ee029d8be796b2963b402baaa9fa62aece62c03e7ca6fba52dd4',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xca032a8e5955ee029d8be796b2963b402baaa9fa62aece62c03e7ca6fba52dd4',
																				children: []
																			},
																			{
																				name: '0xca441b44943c16be0e6e23c5a955bb971537ea3289ae8016fbf33fffe1fd210f',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xca441b44943c16be0e6e23c5a955bb971537ea3289ae8016fbf33fffe1fd210f',
																				children: []
																			},
																			{
																				name: '0xca8f7f2f6e23bc68bbe65b72d3951d6757e6664b9135b6c172fb75e3dccc1940',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xca8f7f2f6e23bc68bbe65b72d3951d6757e6664b9135b6c172fb75e3dccc1940',
																				children: []
																			},
																			{
																				name: '0xca9a28b587dde7e99c208967f599f6f0303472ddc6d082457fa0ee5b6fc3d880',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xca9a28b587dde7e99c208967f599f6f0303472ddc6d082457fa0ee5b6fc3d880',
																				children: []
																			},
																			{
																				name: '0xcaaced06c91244211a4e5ea59623705ea5404c23eb6853e79fc810783e0963c6',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xcaaced06c91244211a4e5ea59623705ea5404c23eb6853e79fc810783e0963c6',
																				children: []
																			},
																			{
																				name: '0xcaf6ba059d539a97646d47f0b9ddf843e138d215e2a12ca1f4585d386f7aec3a',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xcaf6ba059d539a97646d47f0b9ddf843e138d215e2a12ca1f4585d386f7aec3a',
																				children: []
																			},
																			{
																				name: '0xcbb0929f21450013ebe5e86e7139f2409da2e3ed212c51126a7e6448b795a43f',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xcbb0929f21450013ebe5e86e7139f2409da2e3ed212c51126a7e6448b795a43f',
																				children: []
																			},
																			{
																				name: '0xcbb215667c06eaeb5d760186adefce5a21b1c7f43ba439ab9e12723dfb8b6345',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xcbb215667c06eaeb5d760186adefce5a21b1c7f43ba439ab9e12723dfb8b6345',
																				children: []
																			},
																			{
																				name: '0xcc18677841febd80ad34a4535c88ec402a968d24a824c00af29d1b5737e528d0',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xcc18677841febd80ad34a4535c88ec402a968d24a824c00af29d1b5737e528d0',
																				children: []
																			},
																			{
																				name: '0xcc60b0621134b930cb2278dc0006b8edb6808fceaf3e86ef8cde5010119c9f22',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xcc60b0621134b930cb2278dc0006b8edb6808fceaf3e86ef8cde5010119c9f22',
																				children: []
																			},
																			{
																				name: '0xcca363641f450809014e57960dcf97c75d6189d34fab8212eb5f795581ea8875',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xcca363641f450809014e57960dcf97c75d6189d34fab8212eb5f795581ea8875',
																				children: []
																			},
																			{
																				name: '0xcd0e13db5684eeaab4d14de0f2eba1412d257030f343cff29a46f622fac5d2e5',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xcd0e13db5684eeaab4d14de0f2eba1412d257030f343cff29a46f622fac5d2e5',
																				children: []
																			},
																			{
																				name: '0xcd7a39de1fbb64e85543c2d205ced7b05e9d42f3773e3bc6f7a0bf0ca4f7a228',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xcd7a39de1fbb64e85543c2d205ced7b05e9d42f3773e3bc6f7a0bf0ca4f7a228',
																				children: []
																			},
																			{
																				name: '0xce7bceef26d3ad1f6d9b6f13a953f053e6ed3ca77907516481ce99ae8e588f2b',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xce7bceef26d3ad1f6d9b6f13a953f053e6ed3ca77907516481ce99ae8e588f2b',
																				children: []
																			},
																			{
																				name: '0xcea32b533c7470fe0d345ab5ccc950534d65ad9d33423c345490703f0e39370b',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xcea32b533c7470fe0d345ab5ccc950534d65ad9d33423c345490703f0e39370b',
																				children: []
																			},
																			{
																				name: '0xceb3b6f35b71dbd0296cd96f8c00959c230854c7797294148b413094b9621b0e',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xceb3b6f35b71dbd0296cd96f8c00959c230854c7797294148b413094b9621b0e',
																				children: []
																			},
																			{
																				name: '0xceb6b769bab9794439570aa610af2d7206a40f435860dab1fbe3b9e2ff3dadad',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xceb6b769bab9794439570aa610af2d7206a40f435860dab1fbe3b9e2ff3dadad',
																				children: []
																			},
																			{
																				name: '0xcf60a40f45d46fc1e828871a647c1e25a0915dec860d2662eb10fdb382c3c1d1',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xcf60a40f45d46fc1e828871a647c1e25a0915dec860d2662eb10fdb382c3c1d1',
																				children: []
																			},
																			{
																				name: '0xd02012c71c1a6a221e540c36c37c81e0224907fe1ee05bfe250025654ff17103',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xd02012c71c1a6a221e540c36c37c81e0224907fe1ee05bfe250025654ff17103',
																				children: []
																			},
																			{
																				name: '0xd05f8f9522cedb9a42c7047a90757cdc4c6f2f0de1e88a2ac5c6d92007469f67',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xd05f8f9522cedb9a42c7047a90757cdc4c6f2f0de1e88a2ac5c6d92007469f67',
																				children: []
																			},
																			{
																				name: '0xd075338d105482f1527cbfd363d6413558f184dec36d9138a70261e87f486e9c',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xd075338d105482f1527cbfd363d6413558f184dec36d9138a70261e87f486e9c',
																				children: []
																			},
																			{
																				name: '0xd0e89b2af5e4910726fbcd8b8dd37bb79b29e5f83f7491bca830e94f7f226d29',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xd0e89b2af5e4910726fbcd8b8dd37bb79b29e5f83f7491bca830e94f7f226d29',
																				children: []
																			},
																			{
																				name: '0xd106bf95365457dd8b6bf42eaeaa2e5ae93d01b191da362621b7054a85beff64',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xd106bf95365457dd8b6bf42eaeaa2e5ae93d01b191da362621b7054a85beff64',
																				children: []
																			},
																			{
																				name: '0xd107f8d78f48e3ca98a5b7371babfccc82179ba7afb8d5de09c9af6a2436fae1',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xd107f8d78f48e3ca98a5b7371babfccc82179ba7afb8d5de09c9af6a2436fae1',
																				children: []
																			},
																			{
																				name: '0xd186dafd837f6f99e3c0c52bcb7f215d2d80732a579a4e03f134732ee07a36ce',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xd186dafd837f6f99e3c0c52bcb7f215d2d80732a579a4e03f134732ee07a36ce',
																				children: []
																			},
																			{
																				name: '0xd1a5476a6538d03298258097bb0519c019b229c28dcd41caaa5f2dd6917e0768',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xd1a5476a6538d03298258097bb0519c019b229c28dcd41caaa5f2dd6917e0768',
																				children: []
																			},
																			{
																				name: '0xd1e1514f645dfa2441e4f9fb172c3961700110686fc2352ee34f1e5037231608',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xd1e1514f645dfa2441e4f9fb172c3961700110686fc2352ee34f1e5037231608',
																				children: []
																			},
																			{
																				name: '0xd2b95022244757b0ab9f74e2ee2fb2c3bf29dce5590fa6993a85d64bd219d7e8',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xd2b95022244757b0ab9f74e2ee2fb2c3bf29dce5590fa6993a85d64bd219d7e8',
																				children: []
																			},
																			{
																				name: '0xd335e8aa19d6dc04273d77e364c936bad69db4905a4ab3b2733d644dd2b31e0a',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xd335e8aa19d6dc04273d77e364c936bad69db4905a4ab3b2733d644dd2b31e0a',
																				children: []
																			},
																			{
																				name: '0xd45928f5b8fe2c3c9057ddda9310410bacdd0db7acd120cee1ac057462b80dda',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xd45928f5b8fe2c3c9057ddda9310410bacdd0db7acd120cee1ac057462b80dda',
																				children: []
																			},
																			{
																				name: '0xd48c955afcba9837d33f0e6f63b9477c02c6183f9fafce2a5e7d2893b4c3766a',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xd48c955afcba9837d33f0e6f63b9477c02c6183f9fafce2a5e7d2893b4c3766a',
																				children: []
																			},
																			{
																				name: '0xd5572a991a9aaafe43c2fc02319175715f2d93e89c19aa5d0c5eb5fe23920a8d',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xd5572a991a9aaafe43c2fc02319175715f2d93e89c19aa5d0c5eb5fe23920a8d',
																				children: []
																			},
																			{
																				name: '0xd5a897f5432bf826a7ca5890501a3fffa16035ea05917da6eff407fdca995b8d',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xd5a897f5432bf826a7ca5890501a3fffa16035ea05917da6eff407fdca995b8d',
																				children: []
																			},
																			{
																				name: '0xd5e9491cdfad11a905d0b45c63e99930c16bd5101ca294ebab86894b320502b4',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xd5e9491cdfad11a905d0b45c63e99930c16bd5101ca294ebab86894b320502b4',
																				children: []
																			},
																			{
																				name: '0xd6270129c6a03b644adee83927c1031d91a981f81540481fc1e3ae39d6181544',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xd6270129c6a03b644adee83927c1031d91a981f81540481fc1e3ae39d6181544',
																				children: []
																			},
																			{
																				name: '0xd6bd183c3d24eb8619f85c61021d8d9f106d23d555d73fbeb901b9f26e2b9896',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xd6bd183c3d24eb8619f85c61021d8d9f106d23d555d73fbeb901b9f26e2b9896',
																				children: []
																			},
																			{
																				name: '0xd6fcd4988eec4781f5c6ae4e2f6b9d6acdec3036c42ac1a08a533f757df5848f',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xd6fcd4988eec4781f5c6ae4e2f6b9d6acdec3036c42ac1a08a533f757df5848f',
																				children: []
																			},
																			{
																				name: '0xd7b0cfc33a3b46c0ae0e2584c44028385da11724d4c94ec5b21a78117c5c1ab9',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xd7b0cfc33a3b46c0ae0e2584c44028385da11724d4c94ec5b21a78117c5c1ab9',
																				children: []
																			},
																			{
																				name: '0xd7d82627957f9665a6c64c5c2cc8f1867b398bf9c85155308e670169ade3f7e1',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xd7d82627957f9665a6c64c5c2cc8f1867b398bf9c85155308e670169ade3f7e1',
																				children: []
																			},
																			{
																				name: '0xd7fe91aa6d5147643dac6dfcd75a05623035cd68d267f85c43ff3b706bd0f740',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xd7fe91aa6d5147643dac6dfcd75a05623035cd68d267f85c43ff3b706bd0f740',
																				children: []
																			},
																			{
																				name: '0xd8566bc20eaee4536e381161689275fd46ddb56c83a446714d41c9361f6286e3',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xd8566bc20eaee4536e381161689275fd46ddb56c83a446714d41c9361f6286e3',
																				children: []
																			},
																			{
																				name: '0xd897853c3b019f6adb5c98ec3ce1eda45af912c52847c3eec64628faf76f883d',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xd897853c3b019f6adb5c98ec3ce1eda45af912c52847c3eec64628faf76f883d',
																				children: []
																			},
																			{
																				name: '0xd899cf7d2b5db716bd2cf55599fb0d5ee38a3061e7b6bb6eebf73fa5bc4c81ca',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xd899cf7d2b5db716bd2cf55599fb0d5ee38a3061e7b6bb6eebf73fa5bc4c81ca',
																				children: []
																			},
																			{
																				name: '0xd8b4c4660356d923e6d20143412ff33389d7b956cd79f9c7608638d81583184a',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xd8b4c4660356d923e6d20143412ff33389d7b956cd79f9c7608638d81583184a',
																				children: []
																			},
																			{
																				name: '0xd8bdec19a09dc81c93de164974c5bcd857509454a152d0590529db64db67f321',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xd8bdec19a09dc81c93de164974c5bcd857509454a152d0590529db64db67f321',
																				children: []
																			},
																			{
																				name: '0xd8f077a9d49483fabe873ae9daed2035ca23f65ab97cbc45c9d870270e323ba0',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xd8f077a9d49483fabe873ae9daed2035ca23f65ab97cbc45c9d870270e323ba0',
																				children: []
																			},
																			{
																				name: '0xd9724917a70ed0a6c8b0cf8afb42a61f7555fd5367aedeb9fa695b7e73bb8488',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xd9724917a70ed0a6c8b0cf8afb42a61f7555fd5367aedeb9fa695b7e73bb8488',
																				children: []
																			},
																			{
																				name: '0xda017682c78d2b641d0f440023d9e303754369c4c6350f1f530079da087b92ca',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xda017682c78d2b641d0f440023d9e303754369c4c6350f1f530079da087b92ca',
																				children: []
																			},
																			{
																				name: '0xda2c0f636ddc62f56b78b68e120a2982da3caac104c70e5421d2dbeba4ba0436',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xda2c0f636ddc62f56b78b68e120a2982da3caac104c70e5421d2dbeba4ba0436',
																				children: []
																			},
																			{
																				name: '0xda41de5620acdcd28e9e622b2a9b3ef2abc47d2f3dd4634affd8eca3f688ced2',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xda41de5620acdcd28e9e622b2a9b3ef2abc47d2f3dd4634affd8eca3f688ced2',
																				children: []
																			},
																			{
																				name: '0xda56f4562d998c3695371deb11163d259065c978a3396f151edd6e2fb4a669e2',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xda56f4562d998c3695371deb11163d259065c978a3396f151edd6e2fb4a669e2',
																				children: []
																			},
																			{
																				name: '0xda93cdd9fe179100800af13ceda3163e879679ca02a61c0772211ca4de4cf9a3',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xda93cdd9fe179100800af13ceda3163e879679ca02a61c0772211ca4de4cf9a3',
																				children: []
																			},
																			{
																				name: '0xdaa3f8b4f88d04695ec91161b4a2c1dfe1fbea6c9268eeb1801b0e12e642441d',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xdaa3f8b4f88d04695ec91161b4a2c1dfe1fbea6c9268eeb1801b0e12e642441d',
																				children: []
																			},
																			{
																				name: '0xdaa46292632c3c4d8f31f23ea0f9b36a28ff3677e9684980e4438403a67a3d8f',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xdaa46292632c3c4d8f31f23ea0f9b36a28ff3677e9684980e4438403a67a3d8f',
																				children: []
																			},
																			{
																				name: '0xdaac969bc3502bcfe6d8975862cf758a78017cac3dc96feebc4077aac364652b',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xdaac969bc3502bcfe6d8975862cf758a78017cac3dc96feebc4077aac364652b',
																				children: []
																			},
																			{
																				name: '0xdb57e7c1aa7f92405771bbb218c33cc708b0e99e6205bf0728885f31716aabb0',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xdb57e7c1aa7f92405771bbb218c33cc708b0e99e6205bf0728885f31716aabb0',
																				children: []
																			},
																			{
																				name: '0xdb5cd62a06c79695bfc9982eb08534706d3752fe123b48e0144f480209b3117f',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xdb5cd62a06c79695bfc9982eb08534706d3752fe123b48e0144f480209b3117f',
																				children: []
																			},
																			{
																				name: '0xdb982f402a039f196f3e13cd73795db441393b5bc6eef7a0295a333808982a7d',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xdb982f402a039f196f3e13cd73795db441393b5bc6eef7a0295a333808982a7d',
																				children: []
																			},
																			{
																				name: '0xdba34672e30cb065b1f93e3ab55318768fd6fef66c15942c9f7cb846e2f900e7',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xdba34672e30cb065b1f93e3ab55318768fd6fef66c15942c9f7cb846e2f900e7',
																				children: []
																			},
																			{
																				name: '0xdbc408e5663a4e52121d051cc63633fc2dd7fe49744c8a10307caa56c225b5f3',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xdbc408e5663a4e52121d051cc63633fc2dd7fe49744c8a10307caa56c225b5f3',
																				children: []
																			},
																			{
																				name: '0xdc373dd50473102982dd147dd9a5a53eb4d2967f0d3b091fa392dc75d2376507',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xdc373dd50473102982dd147dd9a5a53eb4d2967f0d3b091fa392dc75d2376507',
																				children: []
																			},
																			{
																				name: '0xdc6160acd35ecf8d86a945525b53399723f76e971f35cc6f4f699a583f94303b',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xdc6160acd35ecf8d86a945525b53399723f76e971f35cc6f4f699a583f94303b',
																				children: []
																			},
																			{
																				name: '0xdc67d6de3f00051c505da10d8f6fbab3b3ec21ec65f0dc22a2f36c13fc102110',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xdc67d6de3f00051c505da10d8f6fbab3b3ec21ec65f0dc22a2f36c13fc102110',
																				children: []
																			},
																			{
																				name: '0xdcb753c43c3fa1cac80a925f8ec511bff1588def9d0732e3fc8b863b83b3c39b',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xdcb753c43c3fa1cac80a925f8ec511bff1588def9d0732e3fc8b863b83b3c39b',
																				children: []
																			},
																			{
																				name: '0xdd7995ed522c089e779aef49352f23a8297309a1714ea00f4b78755514ec1cfb',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xdd7995ed522c089e779aef49352f23a8297309a1714ea00f4b78755514ec1cfb',
																				children: []
																			},
																			{
																				name: '0xddc3147fa983b5482e3441205f1f98495347be9bc345a2920f7ebc61767c8a67',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xddc3147fa983b5482e3441205f1f98495347be9bc345a2920f7ebc61767c8a67',
																				children: []
																			},
																			{
																				name: '0xde5d696a79714ca5cb910b9aed99d41f67353abb00715ceaeb0663d57ee39640',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xde5d696a79714ca5cb910b9aed99d41f67353abb00715ceaeb0663d57ee39640',
																				children: []
																			},
																			{
																				name: '0xdea8f70e6ddba15c208b388dab3ef0ae99e57d50826a50d9325c68038d0f055c',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xdea8f70e6ddba15c208b388dab3ef0ae99e57d50826a50d9325c68038d0f055c',
																				children: []
																			},
																			{
																				name: '0xdeeb7a4662eec9f2f3def03fb937a663dddaa2e215b8078a284d026b7946c270',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xdeeb7a4662eec9f2f3def03fb937a663dddaa2e215b8078a284d026b7946c270',
																				children: []
																			},
																			{
																				name: '0xdeee1de3e8196d70b434bde12faf9dec45e01b3939edb62f376ffc6c848f7a70',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xdeee1de3e8196d70b434bde12faf9dec45e01b3939edb62f376ffc6c848f7a70',
																				children: []
																			},
																			{
																				name: '0xdf3719f1a438764915d389ba378b9b57ba0df01694e64f8f6be2be8ddfe4fba9',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xdf3719f1a438764915d389ba378b9b57ba0df01694e64f8f6be2be8ddfe4fba9',
																				children: []
																			},
																			{
																				name: '0xdf4a4a46bcd3c123948bda78071897bc7e380a76662dd0aa2c0a0eda1dc7c52c',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xdf4a4a46bcd3c123948bda78071897bc7e380a76662dd0aa2c0a0eda1dc7c52c',
																				children: []
																			},
																			{
																				name: '0xdfaadf86be9af246900d1e3f3b996cf549e7948e662a9977bdd7646d8fa3a778',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xdfaadf86be9af246900d1e3f3b996cf549e7948e662a9977bdd7646d8fa3a778',
																				children: []
																			},
																			{
																				name: '0xe016516cae4c27eb871870e3b1dd63d45ae180c412677784915b437a7ec930f0',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xe016516cae4c27eb871870e3b1dd63d45ae180c412677784915b437a7ec930f0',
																				children: []
																			},
																			{
																				name: '0xe02d3826e6ffc4b3e69f321456b56e8f25d5233faa0061c90b2ba43ff7334959',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xe02d3826e6ffc4b3e69f321456b56e8f25d5233faa0061c90b2ba43ff7334959',
																				children: []
																			},
																			{
																				name: '0xe05dafb5133bcffb8d59f4e12465dc0e9faeaa05e3e342a08fe135800e3e4407',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xe05dafb5133bcffb8d59f4e12465dc0e9faeaa05e3e342a08fe135800e3e4407',
																				children: []
																			},
																			{
																				name: '0xe0917b74a5912e4ad186ac634e29c922ab83903f71af7500969f9411706f9b9a',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xe0917b74a5912e4ad186ac634e29c922ab83903f71af7500969f9411706f9b9a',
																				children: []
																			},
																			{
																				name: '0xe0a390f7d9f9d5c90da0c3235af57198dd4cc0845306569fa8d15654c57bed23',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xe0a390f7d9f9d5c90da0c3235af57198dd4cc0845306569fa8d15654c57bed23',
																				children: []
																			},
																			{
																				name: '0xe0c7ba23f1675e7c4e6245c974d05a0110dedde2c5e7fd7cd9fe1834bf48c501',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xe0c7ba23f1675e7c4e6245c974d05a0110dedde2c5e7fd7cd9fe1834bf48c501',
																				children: []
																			},
																			{
																				name: '0xe167bc47d5c42a3338672be87086cf265c8d8ba8d323c2954939dcc36595473a',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xe167bc47d5c42a3338672be87086cf265c8d8ba8d323c2954939dcc36595473a',
																				children: []
																			},
																			{
																				name: '0xe2b515f0052c0b3f83c23db045d49dbe1732818ccfc5d4596c9482f7f2e76a85',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xe2b515f0052c0b3f83c23db045d49dbe1732818ccfc5d4596c9482f7f2e76a85',
																				children: []
																			},
																			{
																				name: '0xe2ba0b5a6a6d9cee743d06c1e8d3c13b297be31dd2db494b39ece3c2a44b2590',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xe2ba0b5a6a6d9cee743d06c1e8d3c13b297be31dd2db494b39ece3c2a44b2590',
																				children: []
																			},
																			{
																				name: '0xe3073cfedfb0866ab5e46937fc017818971cc9d8e56394d85770b8e163b0c696',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xe3073cfedfb0866ab5e46937fc017818971cc9d8e56394d85770b8e163b0c696',
																				children: []
																			},
																			{
																				name: '0xe38074e2a8fa8186885e2169e108d91ead6848c6dd406b9d414c93c41b5ddb47',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xe38074e2a8fa8186885e2169e108d91ead6848c6dd406b9d414c93c41b5ddb47',
																				children: []
																			},
																			{
																				name: '0xe44fac4757f1028a8aa1ba616dd45fd01413976e437e75843e7f3e03834e4890',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xe44fac4757f1028a8aa1ba616dd45fd01413976e437e75843e7f3e03834e4890',
																				children: []
																			},
																			{
																				name: '0xe46f6183875dedbabf7b670d4c14d5fe964c0512ccc3596d89432fb8109775b7',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xe46f6183875dedbabf7b670d4c14d5fe964c0512ccc3596d89432fb8109775b7',
																				children: []
																			},
																			{
																				name: '0xe476acae75f5b06f4e648ddc151eaff3c4bd29862f6bed8ab66641400acd35a9',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xe476acae75f5b06f4e648ddc151eaff3c4bd29862f6bed8ab66641400acd35a9',
																				children: []
																			},
																			{
																				name: '0xe4e9b989212ed5729a8c9b977a2b992c37f3a188243c1388d9b4b4e2629d2d3a',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xe4e9b989212ed5729a8c9b977a2b992c37f3a188243c1388d9b4b4e2629d2d3a',
																				children: []
																			},
																			{
																				name: '0xe5bcd4622c0a139c0c55aa5de1128005151454c3dbbac2f361c85d58dc707c53',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xe5bcd4622c0a139c0c55aa5de1128005151454c3dbbac2f361c85d58dc707c53',
																				children: []
																			},
																			{
																				name: '0xe5f1634d23afba37dfd49fff552c672cfcb8bf8e1d109beb1317d9e856ddedeb',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xe5f1634d23afba37dfd49fff552c672cfcb8bf8e1d109beb1317d9e856ddedeb',
																				children: []
																			},
																			{
																				name: '0xe6717fb7c9d44706bf8ce8a651e25c0a7902d32cb0ff40c0976251ce8ac25655',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xe6717fb7c9d44706bf8ce8a651e25c0a7902d32cb0ff40c0976251ce8ac25655',
																				children: []
																			},
																			{
																				name: '0xe733e64ccaecf0dc69c738e0d6806a55901ea4558eb0bb8796469c42bd30ba4d',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xe733e64ccaecf0dc69c738e0d6806a55901ea4558eb0bb8796469c42bd30ba4d',
																				children: []
																			},
																			{
																				name: '0xe8403d9b2317c6b9fbb7672b5cbc3a61da1bea56542bb52684f78a9ea814c98b',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xe8403d9b2317c6b9fbb7672b5cbc3a61da1bea56542bb52684f78a9ea814c98b',
																				children: []
																			},
																			{
																				name: '0xe853b6f84972a95219b0dccfe30759356046f5ea52532b8b5148797e76e7a694',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xe853b6f84972a95219b0dccfe30759356046f5ea52532b8b5148797e76e7a694',
																				children: []
																			},
																			{
																				name: '0xe8658f87366b4409ce9be1306a6d1f818f0d0ae61847db24cf1563b188985f90',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xe8658f87366b4409ce9be1306a6d1f818f0d0ae61847db24cf1563b188985f90',
																				children: []
																			},
																			{
																				name: '0xe86be5aacb8f4c8088fc1405cb07c1cb566da28f7197d52f14f28e6330ac293b',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xe86be5aacb8f4c8088fc1405cb07c1cb566da28f7197d52f14f28e6330ac293b',
																				children: []
																			},
																			{
																				name: '0xe8e0490a078e6a045be4c2a3b66fb7eb56a3b2cfb26d6b49ac79e0fbf17086df',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xe8e0490a078e6a045be4c2a3b66fb7eb56a3b2cfb26d6b49ac79e0fbf17086df',
																				children: []
																			},
																			{
																				name: '0xe8e485e9339ec1d42ac92350fd3708ba823ad6e813af459fa32c68562e413cda',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xe8e485e9339ec1d42ac92350fd3708ba823ad6e813af459fa32c68562e413cda',
																				children: []
																			},
																			{
																				name: '0xe93247b408fe44ed0ee5b6ac508b36325b239d6333e44ffa240dcc0c1a69cdd8',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xe93247b408fe44ed0ee5b6ac508b36325b239d6333e44ffa240dcc0c1a69cdd8',
																				children: []
																			},
																			{
																				name: '0xea11f05cb06456755a0b1b52bbd1b4a9e186ec89495f6ba02094ed84a075248a',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xea11f05cb06456755a0b1b52bbd1b4a9e186ec89495f6ba02094ed84a075248a',
																				children: []
																			},
																			{
																				name: '0xea48ee4a4b29988ab2b4d6830db3ce1e24009c6cab6f565eacfcfb351d3ed6b0',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xea48ee4a4b29988ab2b4d6830db3ce1e24009c6cab6f565eacfcfb351d3ed6b0',
																				children: []
																			},
																			{
																				name: '0xea4eb77f2a5a8ba172de0c4d2c51be91686ec84fdccd9a9dadd3ba7674bac468',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xea4eb77f2a5a8ba172de0c4d2c51be91686ec84fdccd9a9dadd3ba7674bac468',
																				children: []
																			},
																			{
																				name: '0xea648440bd640d3530e8a5f02c0b56da82c2efe851156c39974b901bbb0eeab1',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xea648440bd640d3530e8a5f02c0b56da82c2efe851156c39974b901bbb0eeab1',
																				children: []
																			},
																			{
																				name: '0xea7b7928e31de47d6f0c3a18e55298e18316f63a2e10a473fa137958dba630c1',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xea7b7928e31de47d6f0c3a18e55298e18316f63a2e10a473fa137958dba630c1',
																				children: []
																			},
																			{
																				name: '0xeac0edbae4319f098e67b72ace339e1ee21b4fddd48ad7743b15551987558a5b',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xeac0edbae4319f098e67b72ace339e1ee21b4fddd48ad7743b15551987558a5b',
																				children: []
																			},
																			{
																				name: '0xead770b58dfacbf60ffcc3ac8f2edb8e1430922e2f69e85a8953d160f17fe24b',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xead770b58dfacbf60ffcc3ac8f2edb8e1430922e2f69e85a8953d160f17fe24b',
																				children: []
																			},
																			{
																				name: '0xeb2bedc5e3734e9d93dae46dc5743a316bd681fafcc3af31a08b0f7656ce5bd2',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xeb2bedc5e3734e9d93dae46dc5743a316bd681fafcc3af31a08b0f7656ce5bd2',
																				children: []
																			},
																			{
																				name: '0xeb685899830dd5837b47007809c76d91a098d52aabbf61e8ac467c59e5cc4610',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xeb685899830dd5837b47007809c76d91a098d52aabbf61e8ac467c59e5cc4610',
																				children: []
																			},
																			{
																				name: '0xebbb30dc538e9c97f23419bb1dcc11b0d5ee05531ee0dd82ec4089a035cb2af7',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xebbb30dc538e9c97f23419bb1dcc11b0d5ee05531ee0dd82ec4089a035cb2af7',
																				children: []
																			},
																			{
																				name: '0xebc31be1bc0505cc7072e1522a68c44745b3d999be0ffb8f5a9404de2dcc7f94',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xebc31be1bc0505cc7072e1522a68c44745b3d999be0ffb8f5a9404de2dcc7f94',
																				children: []
																			},
																			{
																				name: '0xec23299f9a915939b0f8ec161ad1406e22c9b855d8f1d24db4c54c8b4011f149',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xec23299f9a915939b0f8ec161ad1406e22c9b855d8f1d24db4c54c8b4011f149',
																				children: []
																			},
																			{
																				name: '0xec35d494e5924ec406eae502821110afd78bb7e2d2e20e34a96c6494fbe834ab',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xec35d494e5924ec406eae502821110afd78bb7e2d2e20e34a96c6494fbe834ab',
																				children: []
																			},
																			{
																				name: '0xec41370763ac68e6997a347d395d40573134e3c943a086b5779906ad335045db',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xec41370763ac68e6997a347d395d40573134e3c943a086b5779906ad335045db',
																				children: []
																			},
																			{
																				name: '0xecd5f727d789d3fa01bbd63d32fcf146caf183025b43f278fbf1cd5b010ae112',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xecd5f727d789d3fa01bbd63d32fcf146caf183025b43f278fbf1cd5b010ae112',
																				children: []
																			},
																			{
																				name: '0xecee1dc030e7355984455e7195923fc6810679f75efe978ec8c0eee58a3abc92',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xecee1dc030e7355984455e7195923fc6810679f75efe978ec8c0eee58a3abc92',
																				children: []
																			},
																			{
																				name: '0xecf47609d7da919ea98e7fd04f6e0648a0a79b337aaad373fa37aac8febf19c8',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xecf47609d7da919ea98e7fd04f6e0648a0a79b337aaad373fa37aac8febf19c8',
																				children: []
																			},
																			{
																				name: '0xee0ee4bad1a7b9af74e813d61510137f16a978f2a7a02c14239def205585a300',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xee0ee4bad1a7b9af74e813d61510137f16a978f2a7a02c14239def205585a300',
																				children: []
																			},
																			{
																				name: '0xee3a09e87c0bde8561ec975348b6e8e8a90ac8706822ad55e895984548eb6d65',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xee3a09e87c0bde8561ec975348b6e8e8a90ac8706822ad55e895984548eb6d65',
																				children: []
																			},
																			{
																				name: '0xee496a0cc04d06a345982ba6697c90c619020de9e274408c7819f787ff66e1a1',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xee496a0cc04d06a345982ba6697c90c619020de9e274408c7819f787ff66e1a1',
																				children: []
																			},
																			{
																				name: '0xee8c3417a6a1809b3f8061543e20e9f128e9a1a2cdf76f54437533bd09405ca5',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xee8c3417a6a1809b3f8061543e20e9f128e9a1a2cdf76f54437533bd09405ca5',
																				children: []
																			},
																			{
																				name: '0xee962a61432231c2ede6946515beb02290cb516ad087bb06a731e922b2a5f57a',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xee962a61432231c2ede6946515beb02290cb516ad087bb06a731e922b2a5f57a',
																				children: []
																			},
																			{
																				name: '0xeeaaf5335baa435ccfb8950cc174e6cfe9086150469d9d16ca444f2ce4c59763',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xeeaaf5335baa435ccfb8950cc174e6cfe9086150469d9d16ca444f2ce4c59763',
																				children: []
																			},
																			{
																				name: '0xef8c1e6eb96dccaaabae979c0f1ab16a931a9994bb1d24b89de43b3cd0d7c594',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xef8c1e6eb96dccaaabae979c0f1ab16a931a9994bb1d24b89de43b3cd0d7c594',
																				children: []
																			},
																			{
																				name: '0xf0b93400d3d19b9e74a2fb39c40b8c46e45ffe10cd16ec1c2a8aeba8fcd74eca',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xf0b93400d3d19b9e74a2fb39c40b8c46e45ffe10cd16ec1c2a8aeba8fcd74eca',
																				children: []
																			},
																			{
																				name: '0xf0cb7b64506297e70da8a4cf8d2f69c001664acf7bf16d11cc80914924afbb8f',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xf0cb7b64506297e70da8a4cf8d2f69c001664acf7bf16d11cc80914924afbb8f',
																				children: []
																			},
																			{
																				name: '0xf1cf0e81048df168ebeb1b8030fad24b3e0b53ae827c25053fff0779c1445b6f',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xf1cf0e81048df168ebeb1b8030fad24b3e0b53ae827c25053fff0779c1445b6f',
																				children: []
																			},
																			{
																				name: '0xf1e4fae2183dabebc4827b0a46ddae9c0d0a6afa06a416e1f887a4ffd33f5067',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xf1e4fae2183dabebc4827b0a46ddae9c0d0a6afa06a416e1f887a4ffd33f5067',
																				children: []
																			},
																			{
																				name: '0xf2fe0559a93e242d99b189372896d8ede5e9345417e32364fc3a428bc0555253',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xf2fe0559a93e242d99b189372896d8ede5e9345417e32364fc3a428bc0555253',
																				children: []
																			},
																			{
																				name: '0xf325ce1300e8dac124071d3152c5c5ee6174914f8bc2161e88329cf579246efc',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xf325ce1300e8dac124071d3152c5c5ee6174914f8bc2161e88329cf579246efc',
																				children: []
																			},
																			{
																				name: '0xf33eb78a2218d83542c9db0192f698341dfa712f6ab9caf8712a1a973c162a8d',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xf33eb78a2218d83542c9db0192f698341dfa712f6ab9caf8712a1a973c162a8d',
																				children: []
																			},
																			{
																				name: '0xf42ff4fcbf29528d9de55fdd4a93e1216c2d7c7f23ea468bf720f945b15a3c88',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xf42ff4fcbf29528d9de55fdd4a93e1216c2d7c7f23ea468bf720f945b15a3c88',
																				children: []
																			},
																			{
																				name: '0xf453864f39b7c6122551f665d4fe961b8625853cf89bcae55be4b3b99e848126',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xf453864f39b7c6122551f665d4fe961b8625853cf89bcae55be4b3b99e848126',
																				children: []
																			},
																			{
																				name: '0xf48222c4e057fa468baf136bff8e12504209d43850c5778f76159292a96f621e',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xf48222c4e057fa468baf136bff8e12504209d43850c5778f76159292a96f621e',
																				children: []
																			},
																			{
																				name: '0xf4a336c3acf33b20a4e48607e934d6a6fad36aa01ea2c176998eb02c6309ada4',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xf4a336c3acf33b20a4e48607e934d6a6fad36aa01ea2c176998eb02c6309ada4',
																				children: []
																			},
																			{
																				name: '0xf4bd1d57427b1f065c21d375dd208c469f9e2dd3249ceb645d75d18bd79ea689',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xf4bd1d57427b1f065c21d375dd208c469f9e2dd3249ceb645d75d18bd79ea689',
																				children: []
																			},
																			{
																				name: '0xf4c542834265a938ffb3b7087e94b5d91f926ee6a1f9d55766b88ad6f5b794b4',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xf4c542834265a938ffb3b7087e94b5d91f926ee6a1f9d55766b88ad6f5b794b4',
																				children: []
																			},
																			{
																				name: '0xf5142aafa24866107df628bf92d0358c7da6acc46c2f10951690fd2b8570f117',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xf5142aafa24866107df628bf92d0358c7da6acc46c2f10951690fd2b8570f117',
																				children: []
																			},
																			{
																				name: '0xf58ac64f3e857fbefd59edfb0ad041a650755ff3a9b660f5712623c840a7fa90',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xf58ac64f3e857fbefd59edfb0ad041a650755ff3a9b660f5712623c840a7fa90',
																				children: []
																			},
																			{
																				name: '0xf5d29614dc193aaa5c2de68a509b40e6267c18ef2a0cb3cbd938228c9ec78b4d',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xf5d29614dc193aaa5c2de68a509b40e6267c18ef2a0cb3cbd938228c9ec78b4d',
																				children: []
																			},
																			{
																				name: '0xf66323b804d147b61b943deba7baaf364af81689100280b35c85c27b0c7f0eb4',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xf66323b804d147b61b943deba7baaf364af81689100280b35c85c27b0c7f0eb4',
																				children: []
																			},
																			{
																				name: '0xf687d42803fb12310a36cf1ffa1e416f5410375c0d3f94b86438dc41dc39349b',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xf687d42803fb12310a36cf1ffa1e416f5410375c0d3f94b86438dc41dc39349b',
																				children: []
																			},
																			{
																				name: '0xf69122d0822800c49bd58baadbfda29022d6736255e970af6bd86a7be6e6d5ab',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xf69122d0822800c49bd58baadbfda29022d6736255e970af6bd86a7be6e6d5ab',
																				children: []
																			},
																			{
																				name: '0xf6d30fb5cb931b1ef9949adea8f652164765d4bfc08bdc62e660c981c5085c77',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xf6d30fb5cb931b1ef9949adea8f652164765d4bfc08bdc62e660c981c5085c77',
																				children: []
																			},
																			{
																				name: '0xf7926f36d9f24f39d643838ff3fe8b5a669b9c6e7623992c42b10f9a39cb59a1',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xf7926f36d9f24f39d643838ff3fe8b5a669b9c6e7623992c42b10f9a39cb59a1',
																				children: []
																			},
																			{
																				name: '0xf825ae8c00798b809678feff81fed85cd517ac3df042c1c91304bd2e95c0d6ae',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xf825ae8c00798b809678feff81fed85cd517ac3df042c1c91304bd2e95c0d6ae',
																				children: []
																			},
																			{
																				name: '0xf84ad0d1f1befa4533349df028769852e5c3ea74e730265b380d453576deb1d1',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xf84ad0d1f1befa4533349df028769852e5c3ea74e730265b380d453576deb1d1',
																				children: []
																			},
																			{
																				name: '0xf8c49683c0fa76bb696db95afa66af17620742184eb0f82fe70d840787152951',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xf8c49683c0fa76bb696db95afa66af17620742184eb0f82fe70d840787152951',
																				children: []
																			},
																			{
																				name: '0xf8d0a19ba5e5c54bd328b708b12f73b922ccf4e8ab42364081d1eb0ea5afa033',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xf8d0a19ba5e5c54bd328b708b12f73b922ccf4e8ab42364081d1eb0ea5afa033',
																				children: []
																			},
																			{
																				name: '0xf948981b806057580f91622417534f491da5f61aeaf33d0ed8e69fd5691c95ce',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xf948981b806057580f91622417534f491da5f61aeaf33d0ed8e69fd5691c95ce',
																				children: []
																			},
																			{
																				name: '0xf94d69fc080b44ef65fe1a86ce7888f2882d622e2dbd9f3629a86063c3064adf',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xf94d69fc080b44ef65fe1a86ce7888f2882d622e2dbd9f3629a86063c3064adf',
																				children: []
																			},
																			{
																				name: '0xf95b06141ed4a174f239417323bde3f209b972f5930d8521ea38a52aff3a6ddf',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xf95b06141ed4a174f239417323bde3f209b972f5930d8521ea38a52aff3a6ddf',
																				children: []
																			},
																			{
																				name: '0xf973bd2d22939c899cf674ade21cb60a1117689b21d0fa11f1429bb2396d2527',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xf973bd2d22939c899cf674ade21cb60a1117689b21d0fa11f1429bb2396d2527',
																				children: []
																			},
																			{
																				name: '0xfa24a6c340ef113af8cf85b16349ecd2e4e25657ce3267bed8eb4bd13ae01079',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xfa24a6c340ef113af8cf85b16349ecd2e4e25657ce3267bed8eb4bd13ae01079',
																				children: []
																			},
																			{
																				name: '0xfad5ed3da32195846d8320f82cd6e06a70712496a4c87b752481c7f5494d3034',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xfad5ed3da32195846d8320f82cd6e06a70712496a4c87b752481c7f5494d3034',
																				children: []
																			},
																			{
																				name: '0xfb339f0fbfc6ae543e4ce10396c2cbcf8fa81b2531cdfcfc99ca7855364dbb69',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xfb339f0fbfc6ae543e4ce10396c2cbcf8fa81b2531cdfcfc99ca7855364dbb69',
																				children: []
																			},
																			{
																				name: '0xfd56d7060f0a05fce4db63c134741dd6bd12c88210374a1ec4a9258f6afc0505',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xfd56d7060f0a05fce4db63c134741dd6bd12c88210374a1ec4a9258f6afc0505',
																				children: []
																			},
																			{
																				name: '0xfd6ab0d5f4e8a0cfa420756255850d4741999bf533f29937ee01f923236151ec',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xfd6ab0d5f4e8a0cfa420756255850d4741999bf533f29937ee01f923236151ec',
																				children: []
																			},
																			{
																				name: '0xfd8b440804df901bb253d88589555fd68e73cda1243fb3b8dd03c483dbc66d7d',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xfd8b440804df901bb253d88589555fd68e73cda1243fb3b8dd03c483dbc66d7d',
																				children: []
																			},
																			{
																				name: '0xfe76d7120e2e1509b0ffa2113869955a493e75a52127e26a8952e8cd67415407',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xfe76d7120e2e1509b0ffa2113869955a493e75a52127e26a8952e8cd67415407',
																				children: []
																			},
																			{
																				name: '0xfee487014e33fc5dbdb43810c90daf2651be52fbb787bd7778868329c19fbd30',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xfee487014e33fc5dbdb43810c90daf2651be52fbb787bd7778868329c19fbd30',
																				children: []
																			},
																			{
																				name: '0xffba73aeea3b4903de4f8e2f95047766342577c1c3a4abe840c90f5793d1ea98',
																				path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/objects/0xffba73aeea3b4903de4f8e2f95047766342577c1c3a4abe840c90f5793d1ea98',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'transaction',
																		path: 'crates/sui-replay-2/tests/data/offline-replay/.sui_data_store/4btiuiMPvEENsttpZC7CZ53DruC3MAgfznDbASZ7DR6S/transaction',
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
							}
						]
					},
					{
						name: 'sui-rosetta',
						path: 'crates/sui-rosetta',
						crateNames: ['sui-rosetta'],
						children: [
							{
								name: 'docker',
								path: 'crates/sui-rosetta/docker',
								children: [
									{
										name: 'sui-rosetta-devnet',
										path: 'crates/sui-rosetta/docker/sui-rosetta-devnet',
										children: [
											{
												name: 'remote',
												path: 'crates/sui-rosetta/docker/sui-rosetta-devnet/remote',
												children: []
											}
										]
									},
									{
										name: 'sui-rosetta-local',
										path: 'crates/sui-rosetta/docker/sui-rosetta-local',
										children: []
									}
								]
							},
							{
								name: 'resources',
								path: 'crates/sui-rosetta/resources',
								children: []
							},
							{
								name: 'src',
								path: 'crates/sui-rosetta/src',
								children: [
									{
										name: 'types',
										path: 'crates/sui-rosetta/src/types',
										children: [
											{
												name: 'internal_operation',
												path: 'crates/sui-rosetta/src/types/internal_operation',
												children: []
											}
										]
									}
								]
							},
							{
								name: 'tests',
								path: 'crates/sui-rosetta/tests',
								children: [
									{
										name: 'custom_coins',
										path: 'crates/sui-rosetta/tests/custom_coins',
										children: [
											{
												name: 'test_coin',
												path: 'crates/sui-rosetta/tests/custom_coins/test_coin',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-rosetta/tests/custom_coins/test_coin/sources',
														children: []
													}
												]
											},
											{
												name: 'test_coin_no_symbol',
												path: 'crates/sui-rosetta/tests/custom_coins/test_coin_no_symbol',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-rosetta/tests/custom_coins/test_coin_no_symbol/sources',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'dust_tests',
										path: 'crates/sui-rosetta/tests/dust_tests',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'sui-rpc-api',
						path: 'crates/sui-rpc-api',
						crateNames: ['sui-rpc-api'],
						children: [
							{
								name: 'proto',
								path: 'crates/sui-rpc-api/proto',
								children: [
									{
										name: 'sui',
										path: 'crates/sui-rpc-api/proto/sui',
										children: [
											{
												name: 'rpc',
												path: 'crates/sui-rpc-api/proto/sui/rpc',
												children: [
													{
														name: 'cursor',
														path: 'crates/sui-rpc-api/proto/sui/rpc/cursor',
														children: [
															{
																name: 'v1',
																path: 'crates/sui-rpc-api/proto/sui/rpc/cursor/v1',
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
								name: 'src',
								path: 'crates/sui-rpc-api/src',
								children: [
									{
										name: 'client',
										path: 'crates/sui-rpc-api/src/client',
										children: []
									},
									{
										name: 'grpc',
										path: 'crates/sui-rpc-api/src/grpc',
										children: [
											{
												name: 'v2',
												path: 'crates/sui-rpc-api/src/grpc/v2',
												children: [
													{
														name: 'ledger_service',
														path: 'crates/sui-rpc-api/src/grpc/v2/ledger_service',
														children: [
															{
																name: 'list_object_versions',
																path: 'crates/sui-rpc-api/src/grpc/v2/ledger_service/list_object_versions',
																children: []
															}
														]
													},
													{
														name: 'move_package_service',
														path: 'crates/sui-rpc-api/src/grpc/v2/move_package_service',
														children: []
													},
													{
														name: 'state_service',
														path: 'crates/sui-rpc-api/src/grpc/v2/state_service',
														children: []
													},
													{
														name: 'transaction_execution_service',
														path: 'crates/sui-rpc-api/src/grpc/v2/transaction_execution_service',
														children: [
															{
																name: 'simulate',
																path: 'crates/sui-rpc-api/src/grpc/v2/transaction_execution_service/simulate',
																children: [
																	{
																		name: 'resolve',
																		path: 'crates/sui-rpc-api/src/grpc/v2/transaction_execution_service/simulate/resolve',
																		children: []
																	}
																]
															}
														]
													}
												]
											},
											{
												name: 'v2alpha',
												path: 'crates/sui-rpc-api/src/grpc/v2alpha',
												children: [
													{
														name: 'proof_service',
														path: 'crates/sui-rpc-api/src/grpc/v2alpha/proof_service',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'ledger_history',
										path: 'crates/sui-rpc-api/src/ledger_history',
										children: [
											{
												name: 'cursor',
												path: 'crates/sui-rpc-api/src/ledger_history/cursor',
												children: [
													{
														name: 'proto',
														path: 'crates/sui-rpc-api/src/ledger_history/cursor/proto',
														children: [
															{
																name: 'generated',
																path: 'crates/sui-rpc-api/src/ledger_history/cursor/proto/generated',
																children: []
															}
														]
													}
												]
											}
										]
									},
									{
										name: 'service',
										path: 'crates/sui-rpc-api/src/service',
										children: []
									},
									{
										name: 'subscription',
										path: 'crates/sui-rpc-api/src/subscription',
										children: []
									}
								]
							},
							{
								name: 'tests',
								path: 'crates/sui-rpc-api/tests',
								children: []
							}
						]
					},
					{
						name: 'sui-rpc-benchmark',
						path: 'crates/sui-rpc-benchmark',
						crateNames: ['sui-rpc-benchmark'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-rpc-benchmark/src',
								children: [
									{
										name: 'bin',
										path: 'crates/sui-rpc-benchmark/src/bin',
										children: []
									},
									{
										name: 'direct',
										path: 'crates/sui-rpc-benchmark/src/direct',
										children: []
									},
									{
										name: 'json_rpc',
										path: 'crates/sui-rpc-benchmark/src/json_rpc',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'sui-rpc-resolver',
						path: 'crates/sui-rpc-resolver',
						crateNames: ['sui-rpc-resolver'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-rpc-resolver/src',
								children: []
							}
						]
					},
					{
						name: 'sui-rpc-store',
						path: 'crates/sui-rpc-store',
						crateNames: ['sui-rpc-store'],
						children: [
							{
								name: 'proto',
								path: 'crates/sui-rpc-store/proto',
								children: [
									{
										name: 'sui',
										path: 'crates/sui-rpc-store/proto/sui',
										children: [
											{
												name: 'rpc_store',
												path: 'crates/sui-rpc-store/proto/sui/rpc_store',
												children: [
													{
														name: 'v1alpha',
														path: 'crates/sui-rpc-store/proto/sui/rpc_store/v1alpha',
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
								path: 'crates/sui-rpc-store/src',
								children: [
									{
										name: 'indexer',
										path: 'crates/sui-rpc-store/src/indexer',
										children: []
									},
									{
										name: 'proto',
										path: 'crates/sui-rpc-store/src/proto',
										children: [
											{
												name: 'generated',
												path: 'crates/sui-rpc-store/src/proto/generated',
												children: []
											}
										]
									},
									{
										name: 'reader',
										path: 'crates/sui-rpc-store/src/reader',
										children: []
									},
									{
										name: 'schema',
										path: 'crates/sui-rpc-store/src/schema',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'sui-sdk',
						path: 'crates/sui-sdk',
						crateNames: ['sui-sdk'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-sdk/src',
								children: []
							},
							{
								name: 'tests',
								path: 'crates/sui-sdk/tests',
								children: []
							}
						]
					},
					{
						name: 'sui-simulator',
						path: 'crates/sui-simulator',
						crateNames: ['sui-simulator'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-simulator/src',
								children: []
							}
						]
					},
					{
						name: 'sui-single-node-benchmark',
						path: 'crates/sui-single-node-benchmark',
						crateNames: ['sui-single-node-benchmark'],
						children: [
							{
								name: 'move_package',
								path: 'crates/sui-single-node-benchmark/move_package',
								children: [
									{
										name: 'sources',
										path: 'crates/sui-single-node-benchmark/move_package/sources',
										children: []
									}
								]
							},
							{
								name: 'src',
								path: 'crates/sui-single-node-benchmark/src',
								children: [
									{
										name: 'tx_generator',
										path: 'crates/sui-single-node-benchmark/src/tx_generator',
										children: []
									}
								]
							},
							{
								name: 'tests',
								path: 'crates/sui-single-node-benchmark/tests',
								children: [
									{
										name: 'data',
										path: 'crates/sui-single-node-benchmark/tests/data',
										children: [
											{
												name: 'package_publish_from_bytecode',
												path: 'crates/sui-single-node-benchmark/tests/data/package_publish_from_bytecode',
												children: [
													{
														name: 'package_a',
														path: 'crates/sui-single-node-benchmark/tests/data/package_publish_from_bytecode/package_a',
														children: [
															{
																name: 'build',
																path: 'crates/sui-single-node-benchmark/tests/data/package_publish_from_bytecode/package_a/build',
																children: [
																	{
																		name: 'a',
																		path: 'crates/sui-single-node-benchmark/tests/data/package_publish_from_bytecode/package_a/build/a',
																		children: [
																			{
																				name: 'bytecode_modules',
																				path: 'crates/sui-single-node-benchmark/tests/data/package_publish_from_bytecode/package_a/build/a/bytecode_modules',
																				children: []
																			}
																		]
																	}
																]
															},
															{
																name: 'sources',
																path: 'crates/sui-single-node-benchmark/tests/data/package_publish_from_bytecode/package_a/sources',
																children: []
															}
														]
													},
													{
														name: 'package_b',
														path: 'crates/sui-single-node-benchmark/tests/data/package_publish_from_bytecode/package_b',
														children: [
															{
																name: 'build',
																path: 'crates/sui-single-node-benchmark/tests/data/package_publish_from_bytecode/package_b/build',
																children: [
																	{
																		name: 'b',
																		path: 'crates/sui-single-node-benchmark/tests/data/package_publish_from_bytecode/package_b/build/b',
																		children: [
																			{
																				name: 'bytecode_modules',
																				path: 'crates/sui-single-node-benchmark/tests/data/package_publish_from_bytecode/package_b/build/b/bytecode_modules',
																				children: []
																			}
																		]
																	}
																]
															},
															{
																name: 'sources',
																path: 'crates/sui-single-node-benchmark/tests/data/package_publish_from_bytecode/package_b/sources',
																children: []
															}
														]
													},
													{
														name: 'package_c',
														path: 'crates/sui-single-node-benchmark/tests/data/package_publish_from_bytecode/package_c',
														children: [
															{
																name: 'sources',
																path: 'crates/sui-single-node-benchmark/tests/data/package_publish_from_bytecode/package_c/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'package_publish_from_source',
												path: 'crates/sui-single-node-benchmark/tests/data/package_publish_from_source',
												children: [
													{
														name: 'package_a',
														path: 'crates/sui-single-node-benchmark/tests/data/package_publish_from_source/package_a',
														children: [
															{
																name: 'sources',
																path: 'crates/sui-single-node-benchmark/tests/data/package_publish_from_source/package_a/sources',
																children: []
															}
														]
													},
													{
														name: 'package_b',
														path: 'crates/sui-single-node-benchmark/tests/data/package_publish_from_source/package_b',
														children: [
															{
																name: 'sources',
																path: 'crates/sui-single-node-benchmark/tests/data/package_publish_from_source/package_b/sources',
																children: []
															}
														]
													},
													{
														name: 'package_c',
														path: 'crates/sui-single-node-benchmark/tests/data/package_publish_from_source/package_c',
														children: [
															{
																name: 'sources',
																path: 'crates/sui-single-node-benchmark/tests/data/package_publish_from_source/package_c/sources',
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
						name: 'sui-snapshot',
						path: 'crates/sui-snapshot',
						crateNames: ['sui-snapshot'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-snapshot/src',
								children: []
							}
						]
					},
					{
						name: 'sui-source-verification',
						path: 'crates/sui-source-verification',
						crateNames: ['sui-source-verification', 'shell_tests'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-source-verification/src',
								children: []
							},
							{
								name: 'tests',
								path: 'crates/sui-source-verification/tests',
								children: [
									{
										name: 'shell_tests',
										path: 'crates/sui-source-verification/tests/shell_tests',
										children: [
											{
												name: 'local_publish',
												path: 'crates/sui-source-verification/tests/shell_tests/local_publish',
												children: [
													{
														name: 'a',
														path: 'crates/sui-source-verification/tests/shell_tests/local_publish/a',
														children: [
															{
																name: 'sources',
																path: 'crates/sui-source-verification/tests/shell_tests/local_publish/a/sources',
																children: []
															}
														]
													},
													{
														name: 'b',
														path: 'crates/sui-source-verification/tests/shell_tests/local_publish/b',
														children: [
															{
																name: 'sources',
																path: 'crates/sui-source-verification/tests/shell_tests/local_publish/b/sources',
																children: []
															}
														]
													}
												]
											}
										]
									},
									{
										name: 'snapshots',
										path: 'crates/sui-source-verification/tests/snapshots',
										children: []
									},
									{
										name: 'version_fixtures',
										path: 'crates/sui-source-verification/tests/version_fixtures',
										children: [
											{
												name: 'legacy',
												path: 'crates/sui-source-verification/tests/version_fixtures/legacy',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-source-verification/tests/version_fixtures/legacy/sources',
														children: []
													}
												]
											},
											{
												name: 'self_contained',
												path: 'crates/sui-source-verification/tests/version_fixtures/self_contained',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-source-verification/tests/version_fixtures/self_contained/sources',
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
						name: 'sui-sql-macro',
						path: 'crates/sui-sql-macro',
						crateNames: ['sui-sql-macro'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-sql-macro/src',
								children: []
							}
						]
					},
					{
						name: 'sui-storage',
						path: 'crates/sui-storage',
						crateNames: ['sui-storage'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-storage/src',
								children: [
									{
										name: 'object_store',
										path: 'crates/sui-storage/src/object_store',
										children: [
											{
												name: 'http',
												path: 'crates/sui-storage/src/object_store/http',
												children: []
											}
										]
									}
								]
							}
						]
					},
					{
						name: 'sui-surfer',
						path: 'crates/sui-surfer',
						crateNames: ['sui-surfer'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-surfer/src',
								children: []
							},
							{
								name: 'tests',
								path: 'crates/sui-surfer/tests',
								children: [
									{
										name: 'move_building_blocks',
										path: 'crates/sui-surfer/tests/move_building_blocks',
										children: [
											{
												name: 'sources',
												path: 'crates/sui-surfer/tests/move_building_blocks/sources',
												children: []
											}
										]
									},
									{
										name: 'random',
										path: 'crates/sui-surfer/tests/random',
										children: [
											{
												name: 'sources',
												path: 'crates/sui-surfer/tests/random/sources',
												children: []
											}
										]
									}
								]
							}
						]
					},
					{
						name: 'sui-swarm',
						path: 'crates/sui-swarm',
						crateNames: ['sui-swarm'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-swarm/src',
								children: [
									{
										name: 'memory',
										path: 'crates/sui-swarm/src/memory',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'sui-swarm-config',
						path: 'crates/sui-swarm-config',
						crateNames: ['sui-swarm-config'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-swarm-config/src',
								children: []
							},
							{
								name: 'tests',
								path: 'crates/sui-swarm-config/tests',
								children: [
									{
										name: 'snapshots',
										path: 'crates/sui-swarm-config/tests/snapshots',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'sui-synthetic-ingestion',
						path: 'crates/sui-synthetic-ingestion',
						crateNames: ['sui-synthetic-ingestion'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-synthetic-ingestion/src',
								children: []
							}
						]
					},
					{
						name: 'sui-telemetry',
						path: 'crates/sui-telemetry',
						crateNames: ['sui-telemetry'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-telemetry/src',
								children: []
							}
						]
					},
					{
						name: 'sui-test-transaction-builder',
						path: 'crates/sui-test-transaction-builder',
						crateNames: ['sui-test-transaction-builder'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-test-transaction-builder/src',
								children: []
							}
						]
					},
					{
						name: 'sui-test-validator',
						path: 'crates/sui-test-validator',
						crateNames: ['sui-test-validator'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-test-validator/src',
								children: []
							}
						]
					},
					{
						name: 'sui-tls',
						path: 'crates/sui-tls',
						crateNames: ['sui-tls'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-tls/src',
								children: []
							}
						]
					},
					{
						name: 'sui-tool',
						path: 'crates/sui-tool',
						crateNames: ['sui-tool'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-tool/src',
								children: [
									{
										name: 'db_shell',
										path: 'crates/sui-tool/src/db_shell',
										children: []
									},
									{
										name: 'db_tool',
										path: 'crates/sui-tool/src/db_tool',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'sui-transaction-builder',
						path: 'crates/sui-transaction-builder',
						crateNames: ['sui-transaction-builder'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-transaction-builder/src',
								children: []
							}
						]
					},
					{
						name: 'sui-transaction-checks',
						path: 'crates/sui-transaction-checks',
						crateNames: ['sui-transaction-checks'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-transaction-checks/src',
								children: [
									{
										name: 'unit_tests',
										path: 'crates/sui-transaction-checks/src/unit_tests',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'sui-transactional-test-runner',
						path: 'crates/sui-transactional-test-runner',
						crateNames: ['sui-transactional-test-runner'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-transactional-test-runner/src',
								children: [
									{
										name: 'programmable_transaction_test_parser',
										path: 'crates/sui-transactional-test-runner/src/programmable_transaction_test_parser',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'sui-types',
						path: 'crates/sui-types',
						crateNames: ['sui-types', 'global_state_hash_bench', 'nitro_attestation_bench'],
						children: [
							{
								name: 'benches',
								path: 'crates/sui-types/benches',
								children: []
							},
							{
								name: 'src',
								path: 'crates/sui-types/src',
								children: [
									{
										name: 'dynamic_field',
										path: 'crates/sui-types/src/dynamic_field',
										children: []
									},
									{
										name: 'effects',
										path: 'crates/sui-types/src/effects',
										children: []
									},
									{
										name: 'gas_model',
										path: 'crates/sui-types/src/gas_model',
										children: []
									},
									{
										name: 'object',
										path: 'crates/sui-types/src/object',
										children: [
											{
												name: 'rpc_visitor',
												path: 'crates/sui-types/src/object/rpc_visitor',
												children: []
											}
										]
									},
									{
										name: 'storage',
										path: 'crates/sui-types/src/storage',
										children: []
									},
									{
										name: 'sui_system_state',
										path: 'crates/sui-types/src/sui_system_state',
										children: []
									},
									{
										name: 'unit_tests',
										path: 'crates/sui-types/src/unit_tests',
										children: []
									}
								]
							},
							{
								name: 'tests',
								path: 'crates/sui-types/tests',
								children: [
									{
										name: 'snapshots',
										path: 'crates/sui-types/tests/snapshots',
										children: []
									},
									{
										name: 'staged',
										path: 'crates/sui-types/tests/staged',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'sui-upgrade-compatibility-transactional-tests',
						path: 'crates/sui-upgrade-compatibility-transactional-tests',
						crateNames: ['sui-upgrade-compatibility-transactional-tests', 'tests'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-upgrade-compatibility-transactional-tests/src',
								children: []
							},
							{
								name: 'tests',
								path: 'crates/sui-upgrade-compatibility-transactional-tests/tests',
								children: [
									{
										name: 'constant_name_change',
										path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/constant_name_change',
										children: [
											{
												name: 'base',
												path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/constant_name_change/base',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/constant_name_change/base/sources',
														children: []
													}
												]
											},
											{
												name: 'upgraded',
												path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/constant_name_change/upgraded',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/constant_name_change/upgraded/sources',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'constant_value_changed',
										path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/constant_value_changed',
										children: [
											{
												name: 'base',
												path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/constant_value_changed/base',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/constant_value_changed/base/sources',
														children: []
													}
												]
											},
											{
												name: 'upgraded',
												path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/constant_value_changed/upgraded',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/constant_value_changed/upgraded/sources',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'friend_entry_changed',
										path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/friend_entry_changed',
										children: [
											{
												name: 'base',
												path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/friend_entry_changed/base',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/friend_entry_changed/base/sources',
														children: []
													}
												]
											},
											{
												name: 'upgraded',
												path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/friend_entry_changed/upgraded',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/friend_entry_changed/upgraded/sources',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'friend_function_change',
										path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/friend_function_change',
										children: [
											{
												name: 'base',
												path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/friend_function_change/base',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/friend_function_change/base/sources',
														children: []
													}
												]
											},
											{
												name: 'upgraded',
												path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/friend_function_change/upgraded',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/friend_function_change/upgraded/sources',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'large_package_equality_check',
										path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/large_package_equality_check',
										children: [
											{
												name: 'base',
												path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/large_package_equality_check/base',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/large_package_equality_check/base/sources',
														children: []
													}
												]
											},
											{
												name: 'upgraded',
												path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/large_package_equality_check/upgraded',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/large_package_equality_check/upgraded/sources',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'large_package_equality_check_alpha_rename',
										path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/large_package_equality_check_alpha_rename',
										children: [
											{
												name: 'base',
												path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/large_package_equality_check_alpha_rename/base',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/large_package_equality_check_alpha_rename/base/sources',
														children: []
													}
												]
											},
											{
												name: 'upgraded',
												path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/large_package_equality_check_alpha_rename/upgraded',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/large_package_equality_check_alpha_rename/upgraded/sources',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'large_package_equality_check_local_shuffle',
										path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/large_package_equality_check_local_shuffle',
										children: [
											{
												name: 'base',
												path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/large_package_equality_check_local_shuffle/base',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/large_package_equality_check_local_shuffle/base/sources',
														children: []
													}
												]
											},
											{
												name: 'upgraded',
												path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/large_package_equality_check_local_shuffle/upgraded',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/large_package_equality_check_local_shuffle/upgraded/sources',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'large_package_inclusion_check',
										path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/large_package_inclusion_check',
										children: [
											{
												name: 'base',
												path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/large_package_inclusion_check/base',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/large_package_inclusion_check/base/sources',
														children: []
													}
												]
											},
											{
												name: 'upgraded',
												path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/large_package_inclusion_check/upgraded',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/large_package_inclusion_check/upgraded/sources',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'large_package_invalid_equality_inclusion_check',
										path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/large_package_invalid_equality_inclusion_check',
										children: [
											{
												name: 'base',
												path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/large_package_invalid_equality_inclusion_check/base',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/large_package_invalid_equality_inclusion_check/base/sources',
														children: []
													}
												]
											},
											{
												name: 'upgraded',
												path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/large_package_invalid_equality_inclusion_check/upgraded',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/large_package_invalid_equality_inclusion_check/upgraded/sources',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'private_entry_and_friend_changes',
										path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/private_entry_and_friend_changes',
										children: [
											{
												name: 'base',
												path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/private_entry_and_friend_changes/base',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/private_entry_and_friend_changes/base/sources',
														children: []
													}
												]
											},
											{
												name: 'upgraded',
												path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/private_entry_and_friend_changes/upgraded',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/private_entry_and_friend_changes/upgraded/sources',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'private_entry_fun_entry_removed',
										path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/private_entry_fun_entry_removed',
										children: [
											{
												name: 'base',
												path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/private_entry_fun_entry_removed/base',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/private_entry_fun_entry_removed/base/sources',
														children: []
													}
												]
											},
											{
												name: 'upgraded',
												path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/private_entry_fun_entry_removed/upgraded',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/private_entry_fun_entry_removed/upgraded/sources',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'public_fun_param_alpha_rename',
										path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/public_fun_param_alpha_rename',
										children: [
											{
												name: 'base',
												path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/public_fun_param_alpha_rename/base',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/public_fun_param_alpha_rename/base/sources',
														children: []
													}
												]
											},
											{
												name: 'upgraded',
												path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/public_fun_param_alpha_rename/upgraded',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/public_fun_param_alpha_rename/upgraded/sources',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'public_fun_param_permute',
										path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/public_fun_param_permute',
										children: [
											{
												name: 'base',
												path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/public_fun_param_permute/base',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/public_fun_param_permute/base/sources',
														children: []
													}
												]
											},
											{
												name: 'upgraded',
												path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/public_fun_param_permute/upgraded',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/public_fun_param_permute/upgraded/sources',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'public_fun_rename',
										path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/public_fun_rename',
										children: [
											{
												name: 'base',
												path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/public_fun_rename/base',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/public_fun_rename/base/sources',
														children: []
													}
												]
											},
											{
												name: 'upgraded',
												path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/public_fun_rename/upgraded',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/public_fun_rename/upgraded/sources',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'snapshots',
										path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/snapshots',
										children: []
									},
									{
										name: 'struct_field_name_change',
										path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/struct_field_name_change',
										children: [
											{
												name: 'base',
												path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/struct_field_name_change/base',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/struct_field_name_change/base/sources',
														children: []
													}
												]
											},
											{
												name: 'upgraded',
												path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/struct_field_name_change/upgraded',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/struct_field_name_change/upgraded/sources',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'struct_field_reorder',
										path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/struct_field_reorder',
										children: [
											{
												name: 'base',
												path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/struct_field_reorder/base',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/struct_field_reorder/base/sources',
														children: []
													}
												]
											},
											{
												name: 'upgraded',
												path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/struct_field_reorder/upgraded',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/struct_field_reorder/upgraded/sources',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'struct_field_reorder_no_name_change',
										path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/struct_field_reorder_no_name_change',
										children: [
											{
												name: 'base',
												path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/struct_field_reorder_no_name_change/base',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/struct_field_reorder_no_name_change/base/sources',
														children: []
													}
												]
											},
											{
												name: 'upgraded',
												path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/struct_field_reorder_no_name_change/upgraded',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/struct_field_reorder_no_name_change/upgraded/sources',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'struct_layout_change',
										path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/struct_layout_change',
										children: [
											{
												name: 'base',
												path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/struct_layout_change/base',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/struct_layout_change/base/sources',
														children: []
													}
												]
											},
											{
												name: 'upgraded',
												path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/struct_layout_change/upgraded',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/struct_layout_change/upgraded/sources',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'struct_name_change',
										path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/struct_name_change',
										children: [
											{
												name: 'base',
												path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/struct_name_change/base',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/struct_name_change/base/sources',
														children: []
													}
												]
											},
											{
												name: 'upgraded',
												path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/struct_name_change/upgraded',
												children: [
													{
														name: 'sources',
														path: 'crates/sui-upgrade-compatibility-transactional-tests/tests/struct_name_change/upgraded/sources',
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
						name: 'sui-verifier-transactional-tests',
						path: 'crates/sui-verifier-transactional-tests',
						crateNames: ['sui-verifier-transactional-tests', 'tests'],
						children: [
							{
								name: 'src',
								path: 'crates/sui-verifier-transactional-tests/src',
								children: []
							},
							{
								name: 'tests',
								path: 'crates/sui-verifier-transactional-tests/tests',
								children: [
									{
										name: 'entry_points',
										path: 'crates/sui-verifier-transactional-tests/tests/entry_points',
										children: []
									},
									{
										name: 'enums',
										path: 'crates/sui-verifier-transactional-tests/tests/enums',
										children: []
									},
									{
										name: 'id_immutable',
										path: 'crates/sui-verifier-transactional-tests/tests/id_immutable',
										children: []
									},
									{
										name: 'id_leak',
										path: 'crates/sui-verifier-transactional-tests/tests/id_leak',
										children: []
									},
									{
										name: 'init',
										path: 'crates/sui-verifier-transactional-tests/tests/init',
										children: []
									},
									{
										name: 'one_time_witness',
										path: 'crates/sui-verifier-transactional-tests/tests/one_time_witness',
										children: []
									},
									{
										name: 'private_generics',
										path: 'crates/sui-verifier-transactional-tests/tests/private_generics',
										children: []
									},
									{
										name: 'private_transfer',
										path: 'crates/sui-verifier-transactional-tests/tests/private_transfer',
										children: []
									},
									{
										name: 'struct_with_key',
										path: 'crates/sui-verifier-transactional-tests/tests/struct_with_key',
										children: []
									},
									{
										name: 'tx_context_restrictions',
										path: 'crates/sui-verifier-transactional-tests/tests/tx_context_restrictions',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'telemetry-subscribers',
						path: 'crates/telemetry-subscribers',
						crateNames: ['telemetry-subscribers'],
						children: [
							{
								name: 'examples',
								path: 'crates/telemetry-subscribers/examples',
								children: []
							},
							{
								name: 'src',
								path: 'crates/telemetry-subscribers/src',
								children: [
									{
										name: 'bin',
										path: 'crates/telemetry-subscribers/src/bin',
										children: []
									}
								]
							},
							{
								name: 'tests',
								path: 'crates/telemetry-subscribers/tests',
								children: []
							}
						]
					},
					{
						name: 'test-cluster',
						path: 'crates/test-cluster',
						crateNames: ['test-cluster'],
						children: [
							{
								name: 'src',
								path: 'crates/test-cluster/src',
								children: []
							},
							{
								name: 'tests',
								path: 'crates/test-cluster/tests',
								children: []
							}
						]
					},
					{
						name: 'transaction-fuzzer',
						path: 'crates/transaction-fuzzer',
						crateNames: ['transaction-fuzzer'],
						children: [
							{
								name: 'data',
								path: 'crates/transaction-fuzzer/data',
								children: [
									{
										name: 'coin_factory',
										path: 'crates/transaction-fuzzer/data/coin_factory',
										children: [
											{
												name: 'sources',
												path: 'crates/transaction-fuzzer/data/coin_factory/sources',
												children: []
											}
										]
									},
									{
										name: 'type_factory',
										path: 'crates/transaction-fuzzer/data/type_factory',
										children: [
											{
												name: 'sources',
												path: 'crates/transaction-fuzzer/data/type_factory/sources',
												children: []
											}
										]
									}
								]
							},
							{
								name: 'scripts',
								path: 'crates/transaction-fuzzer/scripts',
								children: []
							},
							{
								name: 'src',
								path: 'crates/transaction-fuzzer/src',
								children: [
									{
										name: 'account_universe',
										path: 'crates/transaction-fuzzer/src/account_universe',
										children: []
									}
								]
							},
							{
								name: 'tests',
								path: 'crates/transaction-fuzzer/tests',
								children: []
							}
						]
					},
					{
						name: 'typed-store',
						path: 'crates/typed-store',
						crateNames: ['typed-store'],
						children: [
							{
								name: 'src',
								path: 'crates/typed-store/src',
								children: [
									{
										name: 'rocks',
										path: 'crates/typed-store/src/rocks',
										children: []
									}
								]
							},
							{
								name: 'tests',
								path: 'crates/typed-store/tests',
								children: []
							}
						]
					},
					{
						name: 'typed-store-derive',
						path: 'crates/typed-store-derive',
						crateNames: ['typed-store-derive'],
						children: [
							{
								name: 'src',
								path: 'crates/typed-store-derive/src',
								children: []
							}
						]
					},
					{
						name: 'typed-store-error',
						path: 'crates/typed-store-error',
						crateNames: ['typed-store-error'],
						children: [
							{
								name: 'src',
								path: 'crates/typed-store-error/src',
								children: []
							}
						]
					},
					{
						name: 'typed-store-workspace-hack',
						path: 'crates/typed-store-workspace-hack',
						crateNames: ['typed-store-workspace-hack'],
						children: [
							{
								name: 'src',
								path: 'crates/typed-store-workspace-hack/src',
								children: []
							}
						]
					},
					{
						name: 'x',
						path: 'crates/x',
						crateNames: ['x'],
						children: [
							{
								name: 'src',
								path: 'crates/x/src',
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
				name: 'doc',
				path: 'doc',
				children: [
					{
						name: 'paper',
						path: 'doc/paper',
						children: []
					}
				]
			},
			{
				name: 'docker',
				path: 'docker',
				children: [
					{
						name: 'deterministic-canary',
						path: 'docker/deterministic-canary',
						children: []
					},
					{
						name: 'fullnode',
						path: 'docker/fullnode',
						children: []
					},
					{
						name: 'grafana-local',
						path: 'docker/grafana-local',
						children: [
							{
								name: 'dashboards',
								path: 'docker/grafana-local/dashboards',
								children: []
							}
						]
					},
					{
						name: 'jaeger-local',
						path: 'docker/jaeger-local',
						children: []
					},
					{
						name: 'stress',
						path: 'docker/stress',
						children: []
					},
					{
						name: 'sui-analytics-indexer',
						path: 'docker/sui-analytics-indexer',
						children: []
					},
					{
						name: 'sui-bridge-indexer',
						path: 'docker/sui-bridge-indexer',
						children: []
					},
					{
						name: 'sui-bridge-indexer-alt',
						path: 'docker/sui-bridge-indexer-alt',
						children: []
					},
					{
						name: 'sui-checkpoint-blob-indexer',
						path: 'docker/sui-checkpoint-blob-indexer',
						children: []
					},
					{
						name: 'sui-indexer-alt',
						path: 'docker/sui-indexer-alt',
						children: []
					},
					{
						name: 'sui-indexer-alt-consistent-store',
						path: 'docker/sui-indexer-alt-consistent-store',
						children: []
					},
					{
						name: 'sui-indexer-alt-graphql',
						path: 'docker/sui-indexer-alt-graphql',
						children: []
					},
					{
						name: 'sui-kv-rpc',
						path: 'docker/sui-kv-rpc',
						children: []
					},
					{
						name: 'sui-kvstore',
						path: 'docker/sui-kvstore',
						children: []
					},
					{
						name: 'sui-node',
						path: 'docker/sui-node',
						children: []
					},
					{
						name: 'sui-node-deterministic',
						path: 'docker/sui-node-deterministic',
						children: [
							{
								name: 'images',
								path: 'docker/sui-node-deterministic/images',
								children: []
							}
						]
					},
					{
						name: 'sui-node-th',
						path: 'docker/sui-node-th',
						children: []
					},
					{
						name: 'sui-proxy',
						path: 'docker/sui-proxy',
						children: []
					},
					{
						name: 'sui-rpc-benchmark',
						path: 'docker/sui-rpc-benchmark',
						children: []
					},
					{
						name: 'sui-tools',
						path: 'docker/sui-tools',
						children: []
					}
				]
			},
			{
				name: 'docs',
				path: 'docs',
				children: []
			},
			{
				name: 'examples',
				path: 'examples',
				children: [
					{
						name: 'custom-indexer',
						path: 'examples/custom-indexer',
						children: [
							{
								name: 'rust',
								path: 'examples/custom-indexer/rust',
								crateNames: ['custom-indexer', 'local_reader', 'remote_reader'],
								children: []
							}
						]
					},
					{
						name: 'deepbook-margin',
						path: 'examples/deepbook-margin',
						children: [
							{
								name: 'src',
								path: 'examples/deepbook-margin/src',
								children: []
							}
						]
					},
					{
						name: 'deepbook-predict',
						path: 'examples/deepbook-predict',
						children: [
							{
								name: 'src',
								path: 'examples/deepbook-predict/src',
								children: []
							}
						]
					},
					{
						name: 'deepbook-spot',
						path: 'examples/deepbook-spot',
						children: [
							{
								name: 'src',
								path: 'examples/deepbook-spot/src',
								children: []
							}
						]
					},
					{
						name: 'mev_bot',
						path: 'examples/mev_bot',
						children: [
							{
								name: 'src',
								path: 'examples/mev_bot/src',
								children: []
							}
						]
					},
					{
						name: 'move',
						path: 'examples/move',
						children: [
							{
								name: 'basics',
								path: 'examples/move/basics',
								children: [
									{
										name: 'sources',
										path: 'examples/move/basics/sources',
										children: []
									}
								]
							},
							{
								name: 'coin',
								path: 'examples/move/coin',
								children: [
									{
										name: 'sources',
										path: 'examples/move/coin/sources',
										children: []
									}
								]
							},
							{
								name: 'color_object',
								path: 'examples/move/color_object',
								children: [
									{
										name: 'sources',
										path: 'examples/move/color_object/sources',
										children: []
									}
								]
							},
							{
								name: 'crypto',
								path: 'examples/move/crypto',
								children: [
									{
										name: 'bls_signature',
										path: 'examples/move/crypto/bls_signature',
										children: [
											{
												name: 'sources',
												path: 'examples/move/crypto/bls_signature/sources',
												children: []
											}
										]
									},
									{
										name: 'ecdsa_k1',
										path: 'examples/move/crypto/ecdsa_k1',
										children: [
											{
												name: 'sources',
												path: 'examples/move/crypto/ecdsa_k1/sources',
												children: []
											}
										]
									},
									{
										name: 'elgamal',
										path: 'examples/move/crypto/elgamal',
										children: [
											{
												name: 'sources',
												path: 'examples/move/crypto/elgamal/sources',
												children: []
											},
											{
												name: 'tests',
												path: 'examples/move/crypto/elgamal/tests',
												children: []
											}
										]
									},
									{
										name: 'groth16',
										path: 'examples/move/crypto/groth16',
										children: [
											{
												name: 'sources',
												path: 'examples/move/crypto/groth16/sources',
												children: []
											},
											{
												name: 'tests',
												path: 'examples/move/crypto/groth16/tests',
												children: []
											}
										]
									},
									{
										name: 'ibe',
										path: 'examples/move/crypto/ibe',
										children: [
											{
												name: 'sources',
												path: 'examples/move/crypto/ibe/sources',
												children: []
											},
											{
												name: 'tests',
												path: 'examples/move/crypto/ibe/tests',
												children: []
											}
										]
									}
								]
							},
							{
								name: 'dynamic_fields',
								path: 'examples/move/dynamic_fields',
								children: [
									{
										name: 'sources',
										path: 'examples/move/dynamic_fields/sources',
										children: []
									}
								]
							},
							{
								name: 'entry_functions',
								path: 'examples/move/entry_functions',
								children: [
									{
										name: 'sources',
										path: 'examples/move/entry_functions/sources',
										children: []
									}
								]
							},
							{
								name: 'first_package',
								path: 'examples/move/first_package',
								children: [
									{
										name: 'sources',
										path: 'examples/move/first_package/sources',
										children: []
									}
								]
							},
							{
								name: 'flash_lender',
								path: 'examples/move/flash_lender',
								children: [
									{
										name: 'sources',
										path: 'examples/move/flash_lender/sources',
										children: []
									}
								]
							},
							{
								name: 'hero',
								path: 'examples/move/hero',
								children: [
									{
										name: 'sources',
										path: 'examples/move/hero/sources',
										children: []
									}
								]
							},
							{
								name: 'locked_stake',
								path: 'examples/move/locked_stake',
								children: [
									{
										name: 'sources',
										path: 'examples/move/locked_stake/sources',
										children: []
									},
									{
										name: 'tests',
										path: 'examples/move/locked_stake/tests',
										children: []
									}
								]
							},
							{
								name: 'nft',
								path: 'examples/move/nft',
								children: [
									{
										name: 'sources',
										path: 'examples/move/nft/sources',
										children: []
									}
								]
							},
							{
								name: 'nft-rental',
								path: 'examples/move/nft-rental',
								children: [
									{
										name: 'c4-architecture',
										path: 'examples/move/nft-rental/c4-architecture',
										children: [
											{
												name: '.structurizr',
												path: 'examples/move/nft-rental/c4-architecture/.structurizr',
												children: [
													{
														name: 'images',
														path: 'examples/move/nft-rental/c4-architecture/.structurizr/images',
														children: []
													},
													{
														name: 'index',
														path: 'examples/move/nft-rental/c4-architecture/.structurizr/index',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'sources',
										path: 'examples/move/nft-rental/sources',
										children: []
									},
									{
										name: 'tests',
										path: 'examples/move/nft-rental/tests',
										children: []
									}
								]
							},
							{
								name: 'nft-soulbound',
								path: 'examples/move/nft-soulbound',
								children: [
									{
										name: 'sources',
										path: 'examples/move/nft-soulbound/sources',
										children: []
									}
								]
							},
							{
								name: 'object_balance',
								path: 'examples/move/object_balance',
								children: [
									{
										name: 'sources',
										path: 'examples/move/object_balance/sources',
										children: []
									}
								]
							},
							{
								name: 'object_bound',
								path: 'examples/move/object_bound',
								children: [
									{
										name: 'sources',
										path: 'examples/move/object_bound/sources',
										children: []
									}
								]
							},
							{
								name: 'profiles',
								path: 'examples/move/profiles',
								children: [
									{
										name: 'sources',
										path: 'examples/move/profiles/sources',
										children: []
									},
									{
										name: 'tests',
										path: 'examples/move/profiles/tests',
										children: []
									}
								]
							},
							{
								name: 'random',
								path: 'examples/move/random',
								children: [
									{
										name: 'raffles',
										path: 'examples/move/random/raffles',
										children: [
											{
												name: 'sources',
												path: 'examples/move/random/raffles/sources',
												children: []
											},
											{
												name: 'tests',
												path: 'examples/move/random/raffles/tests',
												children: []
											}
										]
									},
									{
										name: 'random_nft',
										path: 'examples/move/random/random_nft',
										children: [
											{
												name: 'sources',
												path: 'examples/move/random/random_nft/sources',
												children: []
											},
											{
												name: 'tests',
												path: 'examples/move/random/random_nft/tests',
												children: []
											}
										]
									},
									{
										name: 'slot_machine',
										path: 'examples/move/random/slot_machine',
										children: [
											{
												name: 'sources',
												path: 'examples/move/random/slot_machine/sources',
												children: []
											},
											{
												name: 'tests',
												path: 'examples/move/random/slot_machine/tests',
												children: []
											}
										]
									}
								]
							},
							{
								name: 'reviews_rating',
								path: 'examples/move/reviews_rating',
								children: [
									{
										name: 'sources',
										path: 'examples/move/reviews_rating/sources',
										children: []
									}
								]
							},
							{
								name: 'simple_warrior',
								path: 'examples/move/simple_warrior',
								children: [
									{
										name: 'sources',
										path: 'examples/move/simple_warrior/sources',
										children: []
									}
								]
							},
							{
								name: 'token',
								path: 'examples/move/token',
								children: [
									{
										name: 'sources',
										path: 'examples/move/token/sources',
										children: [
											{
												name: 'rules',
												path: 'examples/move/token/sources/rules',
												children: []
											}
										]
									}
								]
							},
							{
								name: 'transfer-to-object',
								path: 'examples/move/transfer-to-object',
								children: [
									{
										name: 'common',
										path: 'examples/move/transfer-to-object/common',
										children: [
											{
												name: 'sources',
												path: 'examples/move/transfer-to-object/common/sources',
												children: []
											}
										]
									},
									{
										name: 'owned-no-tto',
										path: 'examples/move/transfer-to-object/owned-no-tto',
										children: [
											{
												name: 'sources',
												path: 'examples/move/transfer-to-object/owned-no-tto/sources',
												children: []
											}
										]
									},
									{
										name: 'shared-no-tto',
										path: 'examples/move/transfer-to-object/shared-no-tto',
										children: [
											{
												name: 'sources',
												path: 'examples/move/transfer-to-object/shared-no-tto/sources',
												children: []
											}
										]
									},
									{
										name: 'shared-with-tto',
										path: 'examples/move/transfer-to-object/shared-with-tto',
										children: [
											{
												name: 'sources',
												path: 'examples/move/transfer-to-object/shared-with-tto/sources',
												children: []
											}
										]
									}
								]
							},
							{
								name: 'trusted_swap',
								path: 'examples/move/trusted_swap',
								children: [
									{
										name: 'sources',
										path: 'examples/move/trusted_swap/sources',
										children: []
									}
								]
							},
							{
								name: 'usdc_usage',
								path: 'examples/move/usdc_usage',
								children: [
									{
										name: 'sources',
										path: 'examples/move/usdc_usage/sources',
										children: []
									}
								]
							},
							{
								name: 'vdf',
								path: 'examples/move/vdf',
								children: [
									{
										name: 'sources',
										path: 'examples/move/vdf/sources',
										children: []
									},
									{
										name: 'tests',
										path: 'examples/move/vdf/tests',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'oracle-adapter',
						path: 'examples/oracle-adapter',
						children: [
							{
								name: 'move',
								path: 'examples/oracle-adapter/move',
								children: [
									{
										name: 'sources',
										path: 'examples/oracle-adapter/move/sources',
										children: []
									},
									{
										name: 'tests',
										path: 'examples/oracle-adapter/move/tests',
										children: []
									}
								]
							},
							{
								name: 'ts',
								path: 'examples/oracle-adapter/ts',
								children: [
									{
										name: 'src',
										path: 'examples/oracle-adapter/ts/src',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'prod-config',
						path: 'examples/prod-config',
						children: [
							{
								name: 'indexer',
								path: 'examples/prod-config/indexer',
								children: []
							}
						]
					},
					{
						name: 'ptb-cookbook',
						path: 'examples/ptb-cookbook',
						children: [
							{
								name: 'src',
								path: 'examples/ptb-cookbook/src',
								children: []
							}
						]
					},
					{
						name: 'regulated-coin',
						path: 'examples/regulated-coin',
						children: [
							{
								name: 'move',
								path: 'examples/regulated-coin/move',
								children: [
									{
										name: 'sources',
										path: 'examples/regulated-coin/move/sources',
										children: []
									}
								]
							},
							{
								name: 'ts-client',
								path: 'examples/regulated-coin/ts-client',
								children: [
									{
										name: 'src',
										path: 'examples/regulated-coin/ts-client/src',
										children: []
									}
								]
							}
						]
					},
					{
						name: 'rust',
						path: 'examples/rust',
						children: [
							{
								name: 'basic-sui-indexer',
								path: 'examples/rust/basic-sui-indexer',
								crateNames: ['basic-sui-indexer'],
								children: [
									{
										name: 'migrations',
										path: 'examples/rust/basic-sui-indexer/migrations',
										children: [
											{
												name: 'YYYY-MM-DD-HHMMSS_transaction_digests',
												path: 'examples/rust/basic-sui-indexer/migrations/YYYY-MM-DD-HHMMSS_transaction_digests',
												children: []
											}
										]
									},
									{
										name: 'src',
										path: 'examples/rust/basic-sui-indexer/src',
										children: []
									}
								]
							},
							{
								name: 'clickhouse-sui-indexer',
								path: 'examples/rust/clickhouse-sui-indexer',
								crateNames: ['clickhouse-sui-indexer'],
								children: [
									{
										name: 'src',
										path: 'examples/rust/clickhouse-sui-indexer/src',
										children: []
									}
								]
							},
							{
								name: 'walrus-attributes-indexer',
								path: 'examples/rust/walrus-attributes-indexer',
								crateNames: ['walrus-attributes-indexer'],
								children: [
									{
										name: 'migrations',
										path: 'examples/rust/walrus-attributes-indexer/migrations',
										children: [
											{
												name: '00000000000000_diesel_initial_setup',
												path: 'examples/rust/walrus-attributes-indexer/migrations/00000000000000_diesel_initial_setup',
												children: []
											},
											{
												name: 'YYYY-MM-DD-HHMMSS_blog-post',
												path: 'examples/rust/walrus-attributes-indexer/migrations/YYYY-MM-DD-HHMMSS_blog-post',
												children: []
											}
										]
									},
									{
										name: 'src',
										path: 'examples/rust/walrus-attributes-indexer/src',
										children: [
											{
												name: 'handlers',
												path: 'examples/rust/walrus-attributes-indexer/src/handlers',
												children: []
											}
										]
									}
								]
							}
						]
					},
					{
						name: 'tic-tac-toe',
						path: 'examples/tic-tac-toe',
						children: [
							{
								name: 'move',
								path: 'examples/tic-tac-toe/move',
								children: [
									{
										name: 'sources',
										path: 'examples/tic-tac-toe/move/sources',
										children: []
									},
									{
										name: 'tests',
										path: 'examples/tic-tac-toe/move/tests',
										children: []
									}
								]
							},
							{
								name: 'scripts',
								path: 'examples/tic-tac-toe/scripts',
								children: []
							},
							{
								name: 'ui',
								path: 'examples/tic-tac-toe/ui',
								children: [
									{
										name: 'src',
										path: 'examples/tic-tac-toe/ui/src',
										children: [
											{
												name: 'components',
												path: 'examples/tic-tac-toe/ui/src/components',
												children: []
											},
											{
												name: 'hooks',
												path: 'examples/tic-tac-toe/ui/src/hooks',
												children: []
											},
											{
												name: 'mutations',
												path: 'examples/tic-tac-toe/ui/src/mutations',
												children: []
											},
											{
												name: 'pages',
												path: 'examples/tic-tac-toe/ui/src/pages',
												children: []
											}
										]
									}
								]
							}
						]
					},
					{
						name: 'trading',
						path: 'examples/trading',
						children: [
							{
								name: 'api',
								path: 'examples/trading/api',
								children: [
									{
										name: 'helpers',
										path: 'examples/trading/api/helpers',
										children: []
									},
									{
										name: 'indexer',
										path: 'examples/trading/api/indexer',
										children: []
									},
									{
										name: 'prisma',
										path: 'examples/trading/api/prisma',
										children: [
											{
												name: 'migrations',
												path: 'examples/trading/api/prisma/migrations',
												children: [
													{
														name: '20240122110930_init',
														path: 'examples/trading/api/prisma/migrations/20240122110930_init',
														children: []
													},
													{
														name: '20240129111604_init',
														path: 'examples/trading/api/prisma/migrations/20240129111604_init',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'utils',
										path: 'examples/trading/api/utils',
										children: []
									}
								]
							},
							{
								name: 'contracts',
								path: 'examples/trading/contracts',
								children: [
									{
										name: 'demo',
										path: 'examples/trading/contracts/demo',
										children: [
											{
												name: 'sources',
												path: 'examples/trading/contracts/demo/sources',
												children: []
											}
										]
									},
									{
										name: 'escrow',
										path: 'examples/trading/contracts/escrow',
										children: [
											{
												name: 'sources',
												path: 'examples/trading/contracts/escrow/sources',
												children: []
											}
										]
									}
								]
							},
							{
								name: 'frontend',
								path: 'examples/trading/frontend',
								children: [
									{
										name: 'src',
										path: 'examples/trading/frontend/src',
										children: [
											{
												name: 'components',
												path: 'examples/trading/frontend/src/components',
												children: [
													{
														name: 'escrows',
														path: 'examples/trading/frontend/src/components/escrows',
														children: []
													},
													{
														name: 'locked',
														path: 'examples/trading/frontend/src/components/locked',
														children: [
															{
																name: 'partials',
																path: 'examples/trading/frontend/src/components/locked/partials',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'hooks',
												path: 'examples/trading/frontend/src/hooks',
												children: []
											},
											{
												name: 'mutations',
												path: 'examples/trading/frontend/src/mutations',
												children: []
											},
											{
												name: 'routes',
												path: 'examples/trading/frontend/src/routes',
												children: []
											},
											{
												name: 'styles',
												path: 'examples/trading/frontend/src/styles',
												children: []
											},
											{
												name: 'types',
												path: 'examples/trading/frontend/src/types',
												children: []
											},
											{
												name: 'utils',
												path: 'examples/trading/frontend/src/utils',
												children: []
											}
										]
									}
								]
							}
						]
					},
					{
						name: 'usdc-transfer-app',
						path: 'examples/usdc-transfer-app',
						children: [
							{
								name: 'lib',
								path: 'examples/usdc-transfer-app/lib',
								children: []
							}
						]
					},
					{
						name: 'vesting',
						path: 'examples/vesting',
						children: [
							{
								name: 'sources',
								path: 'examples/vesting/sources',
								children: []
							},
							{
								name: 'tests',
								path: 'examples/vesting/tests',
								children: []
							}
						]
					}
				]
			},
			{
				name: 'external-crates',
				path: 'external-crates',
				children: [
					{
						name: 'move',
						path: 'external-crates/move',
						children: [
							{
								name: 'crates',
								path: 'external-crates/move/crates',
								children: [
									{
										name: 'bytecode-interpreter-crypto',
										path: 'external-crates/move/crates/bytecode-interpreter-crypto',
										crateNames: ['bytecode-interpreter-crypto'],
										children: [
											{
												name: 'src',
												path: 'external-crates/move/crates/bytecode-interpreter-crypto/src',
												children: []
											}
										]
									},
									{
										name: 'bytecode-verifier-libfuzzer',
										path: 'external-crates/move/crates/bytecode-verifier-libfuzzer',
										crateNames: [
											'bytecode-verifier-libfuzzer',
											'code_unit',
											'compiled_module',
											'mixed'
										],
										children: [
											{
												name: 'fuzz_targets',
												path: 'external-crates/move/crates/bytecode-verifier-libfuzzer/fuzz_targets',
												children: []
											}
										]
									},
									{
										name: 'bytecode-verifier-prop-tests',
										path: 'external-crates/move/crates/bytecode-verifier-prop-tests',
										crateNames: ['bytecode-verifier-prop-tests'],
										children: [
											{
												name: 'src',
												path: 'external-crates/move/crates/bytecode-verifier-prop-tests/src',
												children: [
													{
														name: 'unit_tests',
														path: 'external-crates/move/crates/bytecode-verifier-prop-tests/src/unit_tests',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'bytecode-verifier-tests',
										path: 'external-crates/move/crates/bytecode-verifier-tests',
										crateNames: ['bytecode-verifier-tests'],
										children: [
											{
												name: 'src',
												path: 'external-crates/move/crates/bytecode-verifier-tests/src',
												children: [
													{
														name: 'support',
														path: 'external-crates/move/crates/bytecode-verifier-tests/src/support',
														children: []
													},
													{
														name: 'unit_tests',
														path: 'external-crates/move/crates/bytecode-verifier-tests/src/unit_tests',
														children: []
													}
												]
											},
											{
												name: 'tests',
												path: 'external-crates/move/crates/bytecode-verifier-tests/tests',
												children: [
													{
														name: 'binaries',
														path: 'external-crates/move/crates/bytecode-verifier-tests/tests/binaries',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'bytecode-verifier-transactional-tests',
										path: 'external-crates/move/crates/bytecode-verifier-transactional-tests',
										crateNames: [
											'bytecode-verifier-transactional-tests',
											'tests',
											'regex_reference_tests'
										],
										children: [
											{
												name: 'src',
												path: 'external-crates/move/crates/bytecode-verifier-transactional-tests/src',
												children: []
											},
											{
												name: 'tests',
												path: 'external-crates/move/crates/bytecode-verifier-transactional-tests/tests',
												children: [
													{
														name: 'ability_field_requirements',
														path: 'external-crates/move/crates/bytecode-verifier-transactional-tests/tests/ability_field_requirements',
														children: []
													},
													{
														name: 'check_bounds',
														path: 'external-crates/move/crates/bytecode-verifier-transactional-tests/tests/check_bounds',
														children: []
													},
													{
														name: 'check_duplication',
														path: 'external-crates/move/crates/bytecode-verifier-transactional-tests/tests/check_duplication',
														children: []
													},
													{
														name: 'constants',
														path: 'external-crates/move/crates/bytecode-verifier-transactional-tests/tests/constants',
														children: []
													},
													{
														name: 'control_flow',
														path: 'external-crates/move/crates/bytecode-verifier-transactional-tests/tests/control_flow',
														children: []
													},
													{
														name: 'dependencies',
														path: 'external-crates/move/crates/bytecode-verifier-transactional-tests/tests/dependencies',
														children: []
													},
													{
														name: 'enum_defs',
														path: 'external-crates/move/crates/bytecode-verifier-transactional-tests/tests/enum_defs',
														children: []
													},
													{
														name: 'friends',
														path: 'external-crates/move/crates/bytecode-verifier-transactional-tests/tests/friends',
														children: []
													},
													{
														name: 'instantiation_loops',
														path: 'external-crates/move/crates/bytecode-verifier-transactional-tests/tests/instantiation_loops',
														children: []
													},
													{
														name: 'locals_safety',
														path: 'external-crates/move/crates/bytecode-verifier-transactional-tests/tests/locals_safety',
														children: []
													},
													{
														name: 'reference_safety',
														path: 'external-crates/move/crates/bytecode-verifier-transactional-tests/tests/reference_safety',
														children: [
															{
																name: 'abstract_state',
																path: 'external-crates/move/crates/bytecode-verifier-transactional-tests/tests/reference_safety/abstract_state',
																children: []
															},
															{
																name: 'expressivity',
																path: 'external-crates/move/crates/bytecode-verifier-transactional-tests/tests/reference_safety/expressivity',
																children: []
															}
														]
													},
													{
														name: 'script_signature',
														path: 'external-crates/move/crates/bytecode-verifier-transactional-tests/tests/script_signature',
														children: []
													},
													{
														name: 'signature',
														path: 'external-crates/move/crates/bytecode-verifier-transactional-tests/tests/signature',
														children: []
													},
													{
														name: 'stack_usage_verifier',
														path: 'external-crates/move/crates/bytecode-verifier-transactional-tests/tests/stack_usage_verifier',
														children: []
													},
													{
														name: 'struct_defs',
														path: 'external-crates/move/crates/bytecode-verifier-transactional-tests/tests/struct_defs',
														children: []
													},
													{
														name: 'type_safety',
														path: 'external-crates/move/crates/bytecode-verifier-transactional-tests/tests/type_safety',
														children: [
															{
																name: 'phantom_params',
																path: 'external-crates/move/crates/bytecode-verifier-transactional-tests/tests/type_safety/phantom_params',
																children: []
															}
														]
													}
												]
											}
										]
									},
									{
										name: 'enum-compat-util',
										path: 'external-crates/move/crates/enum-compat-util',
										crateNames: ['enum-compat-util'],
										children: [
											{
												name: 'src',
												path: 'external-crates/move/crates/enum-compat-util/src',
												children: []
											}
										]
									},
									{
										name: 'invalid-mutations',
										path: 'external-crates/move/crates/invalid-mutations',
										crateNames: ['invalid-mutations'],
										children: [
											{
												name: 'src',
												path: 'external-crates/move/crates/invalid-mutations/src',
												children: [
													{
														name: 'bounds',
														path: 'external-crates/move/crates/invalid-mutations/src/bounds',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'jsonrpc',
										path: 'external-crates/move/crates/jsonrpc',
										crateNames: ['jsonrpc'],
										children: [
											{
												name: 'src',
												path: 'external-crates/move/crates/jsonrpc/src',
												children: []
											},
											{
												name: 'tests',
												path: 'external-crates/move/crates/jsonrpc/tests',
												children: []
											}
										]
									},
									{
										name: 'language-benchmarks',
										path: 'external-crates/move/crates/language-benchmarks',
										crateNames: ['language-benchmarks', 'criterion'],
										children: [
											{
												name: 'benches',
												path: 'external-crates/move/crates/language-benchmarks/benches',
												children: []
											},
											{
												name: 'src',
												path: 'external-crates/move/crates/language-benchmarks/src',
												children: []
											},
											{
												name: 'tests',
												path: 'external-crates/move/crates/language-benchmarks/tests',
												children: [
													{
														name: 'packages',
														path: 'external-crates/move/crates/language-benchmarks/tests/packages',
														children: [
															{
																name: 'a0',
																path: 'external-crates/move/crates/language-benchmarks/tests/packages/a0',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/language-benchmarks/tests/packages/a0/sources',
																		children: []
																	}
																]
															},
															{
																name: 'a1',
																path: 'external-crates/move/crates/language-benchmarks/tests/packages/a1',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/language-benchmarks/tests/packages/a1/sources',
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
										name: 'module-generation',
										path: 'external-crates/move/crates/module-generation',
										crateNames: ['module-generation'],
										children: [
											{
												name: 'src',
												path: 'external-crates/move/crates/module-generation/src',
												children: []
											}
										]
									},
									{
										name: 'move-abstract-interpreter',
										path: 'external-crates/move/crates/move-abstract-interpreter',
										crateNames: ['move-abstract-interpreter'],
										children: [
											{
												name: 'src',
												path: 'external-crates/move/crates/move-abstract-interpreter/src',
												children: []
											}
										]
									},
									{
										name: 'move-abstract-stack',
										path: 'external-crates/move/crates/move-abstract-stack',
										crateNames: ['move-abstract-stack'],
										children: [
											{
												name: 'src',
												path: 'external-crates/move/crates/move-abstract-stack/src',
												children: [
													{
														name: 'unit_tests',
														path: 'external-crates/move/crates/move-abstract-stack/src/unit_tests',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'move-analyzer',
										path: 'external-crates/move/crates/move-analyzer',
										crateNames: ['move-analyzer', 'ide_testsuite'],
										children: [
											{
												name: 'editors',
												path: 'external-crates/move/crates/move-analyzer/editors',
												children: [
													{
														name: 'code',
														path: 'external-crates/move/crates/move-analyzer/editors/code',
														children: [
															{
																name: 'images',
																path: 'external-crates/move/crates/move-analyzer/editors/code/images',
																children: []
															},
															{
																name: 'scripts',
																path: 'external-crates/move/crates/move-analyzer/editors/code/scripts',
																children: []
															},
															{
																name: 'src',
																path: 'external-crates/move/crates/move-analyzer/editors/code/src',
																children: [
																	{
																		name: 'commands',
																		path: 'external-crates/move/crates/move-analyzer/editors/code/src/commands',
																		children: []
																	}
																]
															},
															{
																name: 'tests',
																path: 'external-crates/move/crates/move-analyzer/editors/code/tests',
																children: [
																	{
																		name: 'lsp-demo',
																		path: 'external-crates/move/crates/move-analyzer/editors/code/tests/lsp-demo',
																		children: [
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-analyzer/editors/code/tests/lsp-demo/sources',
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
												name: 'prettier-plugin',
												path: 'external-crates/move/crates/move-analyzer/prettier-plugin',
												children: [
													{
														name: 'scripts',
														path: 'external-crates/move/crates/move-analyzer/prettier-plugin/scripts',
														children: []
													},
													{
														name: 'src',
														path: 'external-crates/move/crates/move-analyzer/prettier-plugin/src',
														children: []
													},
													{
														name: 'tests',
														path: 'external-crates/move/crates/move-analyzer/prettier-plugin/tests',
														children: [
															{
																name: 'constants',
																path: 'external-crates/move/crates/move-analyzer/prettier-plugin/tests/constants',
																children: []
															},
															{
																name: 'empty_module',
																path: 'external-crates/move/crates/move-analyzer/prettier-plugin/tests/empty_module',
																children: []
															},
															{
																name: 'functions',
																path: 'external-crates/move/crates/move-analyzer/prettier-plugin/tests/functions',
																children: []
															},
															{
																name: 'structs',
																path: 'external-crates/move/crates/move-analyzer/prettier-plugin/tests/structs',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'src',
												path: 'external-crates/move/crates/move-analyzer/src',
												children: [
													{
														name: 'analysis',
														path: 'external-crates/move/crates/move-analyzer/src/analysis',
														children: []
													},
													{
														name: 'bin',
														path: 'external-crates/move/crates/move-analyzer/src/bin',
														children: []
													},
													{
														name: 'completions',
														path: 'external-crates/move/crates/move-analyzer/src/completions',
														children: []
													},
													{
														name: 'symbols',
														path: 'external-crates/move/crates/move-analyzer/src/symbols',
														children: []
													}
												]
											},
											{
												name: 'tests',
												path: 'external-crates/move/crates/move-analyzer/tests',
												children: [
													{
														name: 'abilities',
														path: 'external-crates/move/crates/move-analyzer/tests/abilities',
														children: [
															{
																name: 'sources',
																path: 'external-crates/move/crates/move-analyzer/tests/abilities/sources',
																children: []
															}
														]
													},
													{
														name: 'autofix',
														path: 'external-crates/move/crates/move-analyzer/tests/autofix',
														children: [
															{
																name: 'sources',
																path: 'external-crates/move/crates/move-analyzer/tests/autofix/sources',
																children: []
															}
														]
													},
													{
														name: 'completion',
														path: 'external-crates/move/crates/move-analyzer/tests/completion',
														children: [
															{
																name: 'sources',
																path: 'external-crates/move/crates/move-analyzer/tests/completion/sources',
																children: []
															}
														]
													},
													{
														name: 'cross-module-consts',
														path: 'external-crates/move/crates/move-analyzer/tests/cross-module-consts',
														children: [
															{
																name: 'deps',
																path: 'external-crates/move/crates/move-analyzer/tests/cross-module-consts/deps',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-analyzer/tests/cross-module-consts/deps/sources',
																		children: []
																	}
																]
															},
															{
																name: 'sources',
																path: 'external-crates/move/crates/move-analyzer/tests/cross-module-consts/sources',
																children: []
															}
														]
													},
													{
														name: 'cursor_tests',
														path: 'external-crates/move/crates/move-analyzer/tests/cursor_tests',
														children: []
													},
													{
														name: 'enums',
														path: 'external-crates/move/crates/move-analyzer/tests/enums',
														children: [
															{
																name: 'sources',
																path: 'external-crates/move/crates/move-analyzer/tests/enums/sources',
																children: []
															}
														]
													},
													{
														name: 'ext-dep-error',
														path: 'external-crates/move/crates/move-analyzer/tests/ext-dep-error',
														children: [
															{
																name: 'sources',
																path: 'external-crates/move/crates/move-analyzer/tests/ext-dep-error/sources',
																children: []
															}
														]
													},
													{
														name: 'ext-friend-error',
														path: 'external-crates/move/crates/move-analyzer/tests/ext-friend-error',
														children: [
															{
																name: 'sources',
																path: 'external-crates/move/crates/move-analyzer/tests/ext-friend-error/sources',
																children: []
															}
														]
													},
													{
														name: 'generic-macro-type-param',
														path: 'external-crates/move/crates/move-analyzer/tests/generic-macro-type-param',
														children: [
															{
																name: 'sources',
																path: 'external-crates/move/crates/move-analyzer/tests/generic-macro-type-param/sources',
																children: []
															}
														]
													},
													{
														name: 'import',
														path: 'external-crates/move/crates/move-analyzer/tests/import',
														children: [
															{
																name: 'sources',
																path: 'external-crates/move/crates/move-analyzer/tests/import/sources',
																children: []
															}
														]
													},
													{
														name: 'import-conflict',
														path: 'external-crates/move/crates/move-analyzer/tests/import-conflict',
														children: [
															{
																name: 'sources',
																path: 'external-crates/move/crates/move-analyzer/tests/import-conflict/sources',
																children: []
															}
														]
													},
													{
														name: 'inlay-hints',
														path: 'external-crates/move/crates/move-analyzer/tests/inlay-hints',
														children: [
															{
																name: 'sources',
																path: 'external-crates/move/crates/move-analyzer/tests/inlay-hints/sources',
																children: []
															}
														]
													},
													{
														name: 'macros',
														path: 'external-crates/move/crates/move-analyzer/tests/macros',
														children: [
															{
																name: 'sources',
																path: 'external-crates/move/crates/move-analyzer/tests/macros/sources',
																children: []
															}
														]
													},
													{
														name: 'mod-ident-uniform',
														path: 'external-crates/move/crates/move-analyzer/tests/mod-ident-uniform',
														children: [
															{
																name: 'sources',
																path: 'external-crates/move/crates/move-analyzer/tests/mod-ident-uniform/sources',
																children: []
															}
														]
													},
													{
														name: 'module-ext',
														path: 'external-crates/move/crates/move-analyzer/tests/module-ext',
														children: [
															{
																name: 'sources',
																path: 'external-crates/move/crates/move-analyzer/tests/module-ext/sources',
																children: []
															}
														]
													},
													{
														name: 'move-2024',
														path: 'external-crates/move/crates/move-analyzer/tests/move-2024',
														children: [
															{
																name: 'sources',
																path: 'external-crates/move/crates/move-analyzer/tests/move-2024/sources',
																children: []
															}
														]
													},
													{
														name: 'parse-error',
														path: 'external-crates/move/crates/move-analyzer/tests/parse-error',
														children: [
															{
																name: 'sources',
																path: 'external-crates/move/crates/move-analyzer/tests/parse-error/sources',
																children: []
															}
														]
													},
													{
														name: 'parse-error-dep',
														path: 'external-crates/move/crates/move-analyzer/tests/parse-error-dep',
														children: [
															{
																name: 'sources',
																path: 'external-crates/move/crates/move-analyzer/tests/parse-error-dep/sources',
																children: []
															}
														]
													},
													{
														name: 'partial-dot',
														path: 'external-crates/move/crates/move-analyzer/tests/partial-dot',
														children: [
															{
																name: 'sources',
																path: 'external-crates/move/crates/move-analyzer/tests/partial-dot/sources',
																children: []
															}
														]
													},
													{
														name: 'partial-function',
														path: 'external-crates/move/crates/move-analyzer/tests/partial-function',
														children: [
															{
																name: 'sources',
																path: 'external-crates/move/crates/move-analyzer/tests/partial-function/sources',
																children: []
															}
														]
													},
													{
														name: 'pkg-naming-error',
														path: 'external-crates/move/crates/move-analyzer/tests/pkg-naming-error',
														children: [
															{
																name: 'sources',
																path: 'external-crates/move/crates/move-analyzer/tests/pkg-naming-error/sources',
																children: []
															}
														]
													},
													{
														name: 'pre-type-error',
														path: 'external-crates/move/crates/move-analyzer/tests/pre-type-error',
														children: [
															{
																name: 'sources',
																path: 'external-crates/move/crates/move-analyzer/tests/pre-type-error/sources',
																children: []
															}
														]
													},
													{
														name: 'pre-type-error-dep',
														path: 'external-crates/move/crates/move-analyzer/tests/pre-type-error-dep',
														children: [
															{
																name: 'sources',
																path: 'external-crates/move/crates/move-analyzer/tests/pre-type-error-dep/sources',
																children: []
															}
														]
													},
													{
														name: 'references',
														path: 'external-crates/move/crates/move-analyzer/tests/references',
														children: [
															{
																name: 'sources',
																path: 'external-crates/move/crates/move-analyzer/tests/references/sources',
																children: []
															}
														]
													},
													{
														name: 'rename',
														path: 'external-crates/move/crates/move-analyzer/tests/rename',
														children: [
															{
																name: 'sources',
																path: 'external-crates/move/crates/move-analyzer/tests/rename/sources',
																children: []
															}
														]
													},
													{
														name: 'rename_alias',
														path: 'external-crates/move/crates/move-analyzer/tests/rename_alias',
														children: [
															{
																name: 'sources',
																path: 'external-crates/move/crates/move-analyzer/tests/rename_alias/sources',
																children: []
															}
														]
													},
													{
														name: 'same-pkg-addr',
														path: 'external-crates/move/crates/move-analyzer/tests/same-pkg-addr',
														children: [
															{
																name: 'sources',
																path: 'external-crates/move/crates/move-analyzer/tests/same-pkg-addr/sources',
																children: []
															}
														]
													},
													{
														name: 'same-pkg-addr-std-dep',
														path: 'external-crates/move/crates/move-analyzer/tests/same-pkg-addr-std-dep',
														children: [
															{
																name: 'sources',
																path: 'external-crates/move/crates/move-analyzer/tests/same-pkg-addr-std-dep/sources',
																children: []
															}
														]
													},
													{
														name: 'same-pkg-name-error',
														path: 'external-crates/move/crates/move-analyzer/tests/same-pkg-name-error',
														children: [
															{
																name: 'dep-pkg',
																path: 'external-crates/move/crates/move-analyzer/tests/same-pkg-name-error/dep-pkg',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-analyzer/tests/same-pkg-name-error/dep-pkg/sources',
																		children: []
																	}
																]
															},
															{
																name: 'pkg',
																path: 'external-crates/move/crates/move-analyzer/tests/same-pkg-name-error/pkg',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-analyzer/tests/same-pkg-name-error/pkg/sources',
																		children: []
																	}
																]
															}
														]
													},
													{
														name: 'symbols',
														path: 'external-crates/move/crates/move-analyzer/tests/symbols',
														children: [
															{
																name: 'sources',
																path: 'external-crates/move/crates/move-analyzer/tests/symbols/sources',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'trace-adapter',
												path: 'external-crates/move/crates/move-analyzer/trace-adapter',
												children: [
													{
														name: 'src',
														path: 'external-crates/move/crates/move-analyzer/trace-adapter/src',
														children: []
													},
													{
														name: 'tests',
														path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests',
														children: [
															{
																name: 'abort_assert',
																path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/abort_assert',
																children: [
																	{
																		name: 'build',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/abort_assert/build',
																		children: [
																			{
																				name: 'abort_assert',
																				path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/abort_assert/build/abort_assert',
																				children: [
																					{
																						name: 'bytecode_modules',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/abort_assert/build/abort_assert/bytecode_modules',
																						children: []
																					},
																					{
																						name: 'debug_info',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/abort_assert/build/abort_assert/debug_info',
																						children: []
																					},
																					{
																						name: 'disassembly',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/abort_assert/build/abort_assert/disassembly',
																						children: []
																					},
																					{
																						name: 'sources',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/abort_assert/build/abort_assert/sources',
																						children: []
																					}
																				]
																			}
																		]
																	},
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/abort_assert/sources',
																		children: []
																	}
																]
															},
															{
																name: 'abort_math',
																path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/abort_math',
																children: [
																	{
																		name: 'build',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/abort_math/build',
																		children: [
																			{
																				name: 'abort_math',
																				path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/abort_math/build/abort_math',
																				children: [
																					{
																						name: 'bytecode_modules',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/abort_math/build/abort_math/bytecode_modules',
																						children: []
																					},
																					{
																						name: 'debug_info',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/abort_math/build/abort_math/debug_info',
																						children: []
																					},
																					{
																						name: 'disassembly',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/abort_math/build/abort_math/disassembly',
																						children: []
																					},
																					{
																						name: 'sources',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/abort_math/build/abort_math/sources',
																						children: []
																					}
																				]
																			}
																		]
																	},
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/abort_math/sources',
																		children: []
																	}
																]
															},
															{
																name: 'abort_native',
																path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/abort_native',
																children: [
																	{
																		name: 'build',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/abort_native/build',
																		children: [
																			{
																				name: 'abort_native',
																				path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/abort_native/build/abort_native',
																				children: [
																					{
																						name: 'bytecode_modules',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/abort_native/build/abort_native/bytecode_modules',
																						children: []
																					},
																					{
																						name: 'debug_info',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/abort_native/build/abort_native/debug_info',
																						children: [
																							{
																								name: 'dependencies',
																								path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/abort_native/build/abort_native/debug_info/dependencies',
																								children: []
																							}
																						]
																					},
																					{
																						name: 'disassembly',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/abort_native/build/abort_native/disassembly',
																						children: []
																					},
																					{
																						name: 'sources',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/abort_native/build/abort_native/sources',
																						children: [
																							{
																								name: 'dependencies',
																								path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/abort_native/build/abort_native/sources/dependencies',
																								children: []
																							}
																						]
																					}
																				]
																			}
																		]
																	},
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/abort_native/sources',
																		children: []
																	}
																]
															},
															{
																name: 'abort_native_bytecode',
																path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/abort_native_bytecode',
																children: [
																	{
																		name: 'build',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/abort_native_bytecode/build',
																		children: [
																			{
																				name: 'abort_native_bytecode',
																				path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/abort_native_bytecode/build/abort_native_bytecode',
																				children: [
																					{
																						name: 'bytecode_modules',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/abort_native_bytecode/build/abort_native_bytecode/bytecode_modules',
																						children: []
																					},
																					{
																						name: 'debug_info',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/abort_native_bytecode/build/abort_native_bytecode/debug_info',
																						children: []
																					},
																					{
																						name: 'disassembly',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/abort_native_bytecode/build/abort_native_bytecode/disassembly',
																						children: []
																					},
																					{
																						name: 'sources',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/abort_native_bytecode/build/abort_native_bytecode/sources',
																						children: [
																							{
																								name: 'dependencies',
																								path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/abort_native_bytecode/build/abort_native_bytecode/sources/dependencies',
																								children: []
																							}
																						]
																					}
																				]
																			}
																		]
																	},
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/abort_native_bytecode/sources',
																		children: []
																	}
																]
															},
															{
																name: 'breakpoints_line',
																path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/breakpoints_line',
																children: [
																	{
																		name: 'build',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/breakpoints_line/build',
																		children: [
																			{
																				name: 'breakpoints_line',
																				path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/breakpoints_line/build/breakpoints_line',
																				children: [
																					{
																						name: 'bytecode_modules',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/breakpoints_line/build/breakpoints_line/bytecode_modules',
																						children: []
																					},
																					{
																						name: 'debug_info',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/breakpoints_line/build/breakpoints_line/debug_info',
																						children: []
																					},
																					{
																						name: 'disassembly',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/breakpoints_line/build/breakpoints_line/disassembly',
																						children: []
																					},
																					{
																						name: 'sources',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/breakpoints_line/build/breakpoints_line/sources',
																						children: []
																					}
																				]
																			}
																		]
																	},
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/breakpoints_line/sources',
																		children: []
																	}
																]
															},
															{
																name: 'compound',
																path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/compound',
																children: [
																	{
																		name: 'build',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/compound/build',
																		children: [
																			{
																				name: 'compound',
																				path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/compound/build/compound',
																				children: [
																					{
																						name: 'bytecode_modules',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/compound/build/compound/bytecode_modules',
																						children: [
																							{
																								name: 'dependencies',
																								path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/compound/build/compound/bytecode_modules/dependencies',
																								children: []
																							}
																						]
																					},
																					{
																						name: 'debug_info',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/compound/build/compound/debug_info',
																						children: [
																							{
																								name: 'dependencies',
																								path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/compound/build/compound/debug_info/dependencies',
																								children: []
																							}
																						]
																					},
																					{
																						name: 'disassembly',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/compound/build/compound/disassembly',
																						children: []
																					},
																					{
																						name: 'sources',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/compound/build/compound/sources',
																						children: [
																							{
																								name: 'dependencies',
																								path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/compound/build/compound/sources/dependencies',
																								children: []
																							}
																						]
																					}
																				]
																			}
																		]
																	},
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/compound/sources',
																		children: []
																	}
																]
															},
															{
																name: 'debug-info-mismatch',
																path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/debug-info-mismatch',
																children: [
																	{
																		name: 'missing_code_map_source_file',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/debug-info-mismatch/missing_code_map_source_file',
																		children: [
																			{
																				name: 'build',
																				path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/debug-info-mismatch/missing_code_map_source_file/build',
																				children: [
																					{
																						name: 'missing_code_map_source_file',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/debug-info-mismatch/missing_code_map_source_file/build/missing_code_map_source_file',
																						children: [
																							{
																								name: 'debug_info',
																								path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/debug-info-mismatch/missing_code_map_source_file/build/missing_code_map_source_file/debug_info',
																								children: []
																							},
																							{
																								name: 'disassembly',
																								path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/debug-info-mismatch/missing_code_map_source_file/build/missing_code_map_source_file/disassembly',
																								children: []
																							},
																							{
																								name: 'sources',
																								path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/debug-info-mismatch/missing_code_map_source_file/build/missing_code_map_source_file/sources',
																								children: []
																							}
																						]
																					}
																				]
																			},
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/debug-info-mismatch/missing_code_map_source_file/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'missing_inlined_source_map',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/debug-info-mismatch/missing_inlined_source_map',
																		children: [
																			{
																				name: 'build',
																				path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/debug-info-mismatch/missing_inlined_source_map/build',
																				children: [
																					{
																						name: 'missing_inlined_source_map',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/debug-info-mismatch/missing_inlined_source_map/build/missing_inlined_source_map',
																						children: [
																							{
																								name: 'debug_info',
																								path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/debug-info-mismatch/missing_inlined_source_map/build/missing_inlined_source_map/debug_info',
																								children: []
																							},
																							{
																								name: 'disassembly',
																								path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/debug-info-mismatch/missing_inlined_source_map/build/missing_inlined_source_map/disassembly',
																								children: []
																							},
																							{
																								name: 'sources',
																								path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/debug-info-mismatch/missing_inlined_source_map/build/missing_inlined_source_map/sources',
																								children: []
																							}
																						]
																					}
																				]
																			},
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/debug-info-mismatch/missing_inlined_source_map/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'missing_source_function',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/debug-info-mismatch/missing_source_function',
																		children: [
																			{
																				name: 'build',
																				path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/debug-info-mismatch/missing_source_function/build',
																				children: [
																					{
																						name: 'missing_source_function',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/debug-info-mismatch/missing_source_function/build/missing_source_function',
																						children: [
																							{
																								name: 'debug_info',
																								path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/debug-info-mismatch/missing_source_function/build/missing_source_function/debug_info',
																								children: []
																							},
																							{
																								name: 'disassembly',
																								path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/debug-info-mismatch/missing_source_function/build/missing_source_function/disassembly',
																								children: []
																							},
																							{
																								name: 'sources',
																								path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/debug-info-mismatch/missing_source_function/build/missing_source_function/sources',
																								children: []
																							}
																						]
																					}
																				]
																			},
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/debug-info-mismatch/missing_source_function/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'missing_source_module',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/debug-info-mismatch/missing_source_module',
																		children: [
																			{
																				name: 'build',
																				path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/debug-info-mismatch/missing_source_module/build',
																				children: [
																					{
																						name: 'missing_source_module',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/debug-info-mismatch/missing_source_module/build/missing_source_module',
																						children: [
																							{
																								name: 'debug_info',
																								path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/debug-info-mismatch/missing_source_module/build/missing_source_module/debug_info',
																								children: []
																							},
																							{
																								name: 'disassembly',
																								path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/debug-info-mismatch/missing_source_module/build/missing_source_module/disassembly',
																								children: []
																							},
																							{
																								name: 'sources',
																								path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/debug-info-mismatch/missing_source_module/build/missing_source_module/sources',
																								children: []
																							}
																						]
																					}
																				]
																			},
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/debug-info-mismatch/missing_source_module/sources',
																				children: []
																			}
																		]
																	}
																]
															},
															{
																name: 'disassembly',
																path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/disassembly',
																children: [
																	{
																		name: 'build',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/disassembly/build',
																		children: [
																			{
																				name: 'disassembly',
																				path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/disassembly/build/disassembly',
																				children: [
																					{
																						name: 'bytecode_modules',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/disassembly/build/disassembly/bytecode_modules',
																						children: []
																					},
																					{
																						name: 'debug_info',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/disassembly/build/disassembly/debug_info',
																						children: []
																					},
																					{
																						name: 'disassembly',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/disassembly/build/disassembly/disassembly',
																						children: []
																					},
																					{
																						name: 'sources',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/disassembly/build/disassembly/sources',
																						children: []
																					}
																				]
																			}
																		]
																	},
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/disassembly/sources',
																		children: []
																	}
																]
															},
															{
																name: 'disassembly_no_source',
																path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/disassembly_no_source',
																children: [
																	{
																		name: 'build',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/disassembly_no_source/build',
																		children: [
																			{
																				name: 'disassembly_no_source',
																				path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/disassembly_no_source/build/disassembly_no_source',
																				children: [
																					{
																						name: 'bytecode_modules',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/disassembly_no_source/build/disassembly_no_source/bytecode_modules',
																						children: []
																					},
																					{
																						name: 'debug_info',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/disassembly_no_source/build/disassembly_no_source/debug_info',
																						children: []
																					},
																					{
																						name: 'disassembly',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/disassembly_no_source/build/disassembly_no_source/disassembly',
																						children: []
																					},
																					{
																						name: 'sources',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/disassembly_no_source/build/disassembly_no_source/sources',
																						children: []
																					}
																				]
																			}
																		]
																	},
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/disassembly_no_source/sources',
																		children: []
																	}
																]
															},
															{
																name: 'ext1',
																path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/ext1',
																children: [
																	{
																		name: '2GfjA',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/ext1/2GfjA',
																		children: [
																			{
																				name: '0x00001',
																				path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/ext1/2GfjA/0x00001',
																				children: [
																					{
																						name: 'bytecode',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/ext1/2GfjA/0x00001/bytecode',
																						children: []
																					}
																				]
																			},
																			{
																				name: '0x00002',
																				path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/ext1/2GfjA/0x00002',
																				children: [
																					{
																						name: 'bytecode',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/ext1/2GfjA/0x00002/bytecode',
																						children: []
																					}
																				]
																			},
																			{
																				name: '0x7398a',
																				path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/ext1/2GfjA/0x7398a',
																				children: [
																					{
																						name: 'bytecode',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/ext1/2GfjA/0x7398a/bytecode',
																						children: []
																					}
																				]
																			},
																			{
																				name: '0xb76b1',
																				path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/ext1/2GfjA/0xb76b1',
																				children: [
																					{
																						name: 'bytecode',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/ext1/2GfjA/0xb76b1/bytecode',
																						children: []
																					}
																				]
																			}
																		]
																	},
																	{
																		name: 'package',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/ext1/package',
																		children: [
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/ext1/package/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'package_with_init',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/ext1/package_with_init',
																		children: [
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/ext1/package_with_init/sources',
																				children: []
																			}
																		]
																	}
																]
															},
															{
																name: 'ext2',
																path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/ext2',
																children: [
																	{
																		name: '35fsf',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/ext2/35fsf',
																		children: [
																			{
																				name: '0xf2c3d',
																				path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/ext2/35fsf/0xf2c3d',
																				children: [
																					{
																						name: 'bytecode',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/ext2/35fsf/0xf2c3d/bytecode',
																						children: []
																					}
																				]
																			}
																		]
																	},
																	{
																		name: 'package',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/ext2/package',
																		children: [
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/ext2/package/sources',
																				children: []
																			}
																		]
																	}
																]
															},
															{
																name: 'ext3',
																path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/ext3',
																children: [
																	{
																		name: 'Hx8Y5',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/ext3/Hx8Y5',
																		children: [
																			{
																				name: '0xa40fc',
																				path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/ext3/Hx8Y5/0xa40fc',
																				children: [
																					{
																						name: 'bytecode',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/ext3/Hx8Y5/0xa40fc/bytecode',
																						children: []
																					}
																				]
																			}
																		]
																	},
																	{
																		name: 'package',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/ext3/package',
																		children: [
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/ext3/package/sources',
																				children: []
																			}
																		]
																	}
																]
															},
															{
																name: 'global_loc',
																path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/global_loc',
																children: [
																	{
																		name: 'build',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/global_loc/build',
																		children: [
																			{
																				name: 'global_loc',
																				path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/global_loc/build/global_loc',
																				children: [
																					{
																						name: 'bytecode_modules',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/global_loc/build/global_loc/bytecode_modules',
																						children: []
																					},
																					{
																						name: 'debug_info',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/global_loc/build/global_loc/debug_info',
																						children: [
																							{
																								name: 'dependencies',
																								path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/global_loc/build/global_loc/debug_info/dependencies',
																								children: []
																							}
																						]
																					},
																					{
																						name: 'disassembly',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/global_loc/build/global_loc/disassembly',
																						children: []
																					},
																					{
																						name: 'sources',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/global_loc/build/global_loc/sources',
																						children: [
																							{
																								name: 'dependencies',
																								path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/global_loc/build/global_loc/sources/dependencies',
																								children: []
																							}
																						]
																					}
																				]
																			}
																		]
																	},
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/global_loc/sources',
																		children: []
																	}
																]
															},
															{
																name: 'global_write',
																path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/global_write',
																children: [
																	{
																		name: 'build',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/global_write/build',
																		children: [
																			{
																				name: 'global_write',
																				path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/global_write/build/global_write',
																				children: [
																					{
																						name: 'bytecode_modules',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/global_write/build/global_write/bytecode_modules',
																						children: []
																					},
																					{
																						name: 'debug_info',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/global_write/build/global_write/debug_info',
																						children: [
																							{
																								name: 'dependencies',
																								path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/global_write/build/global_write/debug_info/dependencies',
																								children: []
																							}
																						]
																					},
																					{
																						name: 'disassembly',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/global_write/build/global_write/disassembly',
																						children: []
																					},
																					{
																						name: 'sources',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/global_write/build/global_write/sources',
																						children: [
																							{
																								name: 'dependencies',
																								path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/global_write/build/global_write/sources/dependencies',
																								children: []
																							}
																						]
																					}
																				]
																			}
																		]
																	},
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/global_write/sources',
																		children: []
																	}
																]
															},
															{
																name: 'global_write_ref',
																path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/global_write_ref',
																children: [
																	{
																		name: 'build',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/global_write_ref/build',
																		children: [
																			{
																				name: 'global_write_ref',
																				path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/global_write_ref/build/global_write_ref',
																				children: [
																					{
																						name: 'bytecode_modules',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/global_write_ref/build/global_write_ref/bytecode_modules',
																						children: []
																					},
																					{
																						name: 'debug_info',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/global_write_ref/build/global_write_ref/debug_info',
																						children: [
																							{
																								name: 'dependencies',
																								path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/global_write_ref/build/global_write_ref/debug_info/dependencies',
																								children: []
																							}
																						]
																					},
																					{
																						name: 'disassembly',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/global_write_ref/build/global_write_ref/disassembly',
																						children: []
																					},
																					{
																						name: 'sources',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/global_write_ref/build/global_write_ref/sources',
																						children: [
																							{
																								name: 'dependencies',
																								path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/global_write_ref/build/global_write_ref/sources/dependencies',
																								children: []
																							}
																						]
																					}
																				]
																			}
																		]
																	},
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/global_write_ref/sources',
																		children: []
																	}
																]
															},
															{
																name: 'macro_abort',
																path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_abort',
																children: [
																	{
																		name: 'build',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_abort/build',
																		children: [
																			{
																				name: 'macro_abort',
																				path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_abort/build/macro_abort',
																				children: [
																					{
																						name: 'bytecode_modules',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_abort/build/macro_abort/bytecode_modules',
																						children: []
																					},
																					{
																						name: 'debug_info',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_abort/build/macro_abort/debug_info',
																						children: []
																					},
																					{
																						name: 'disassembly',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_abort/build/macro_abort/disassembly',
																						children: []
																					},
																					{
																						name: 'sources',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_abort/build/macro_abort/sources',
																						children: []
																					}
																				]
																			}
																		]
																	},
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_abort/sources',
																		children: []
																	}
																]
															},
															{
																name: 'macro_breakpoint',
																path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_breakpoint',
																children: [
																	{
																		name: 'build',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_breakpoint/build',
																		children: [
																			{
																				name: 'macro_breakpoint',
																				path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_breakpoint/build/macro_breakpoint',
																				children: [
																					{
																						name: 'bytecode_modules',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_breakpoint/build/macro_breakpoint/bytecode_modules',
																						children: []
																					},
																					{
																						name: 'debug_info',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_breakpoint/build/macro_breakpoint/debug_info',
																						children: []
																					},
																					{
																						name: 'disassembly',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_breakpoint/build/macro_breakpoint/disassembly',
																						children: []
																					},
																					{
																						name: 'sources',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_breakpoint/build/macro_breakpoint/sources',
																						children: []
																					}
																				]
																			}
																		]
																	},
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_breakpoint/sources',
																		children: []
																	}
																]
															},
															{
																name: 'macro_different_different_files',
																path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_different_different_files',
																children: [
																	{
																		name: 'build',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_different_different_files/build',
																		children: [
																			{
																				name: 'macro_different_different_files',
																				path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_different_different_files/build/macro_different_different_files',
																				children: [
																					{
																						name: 'bytecode_modules',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_different_different_files/build/macro_different_different_files/bytecode_modules',
																						children: []
																					},
																					{
																						name: 'debug_info',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_different_different_files/build/macro_different_different_files/debug_info',
																						children: []
																					},
																					{
																						name: 'disassembly',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_different_different_files/build/macro_different_different_files/disassembly',
																						children: []
																					},
																					{
																						name: 'sources',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_different_different_files/build/macro_different_different_files/sources',
																						children: []
																					}
																				]
																			}
																		]
																	},
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_different_different_files/sources',
																		children: []
																	}
																]
															},
															{
																name: 'macro_different_different_files2',
																path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_different_different_files2',
																children: [
																	{
																		name: 'build',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_different_different_files2/build',
																		children: [
																			{
																				name: 'macro_different_different_files2',
																				path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_different_different_files2/build/macro_different_different_files2',
																				children: [
																					{
																						name: 'bytecode_modules',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_different_different_files2/build/macro_different_different_files2/bytecode_modules',
																						children: []
																					},
																					{
																						name: 'debug_info',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_different_different_files2/build/macro_different_different_files2/debug_info',
																						children: []
																					},
																					{
																						name: 'disassembly',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_different_different_files2/build/macro_different_different_files2/disassembly',
																						children: []
																					},
																					{
																						name: 'sources',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_different_different_files2/build/macro_different_different_files2/sources',
																						children: []
																					}
																				]
																			}
																		]
																	},
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_different_different_files2/sources',
																		children: []
																	}
																]
															},
															{
																name: 'macro_different_files',
																path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_different_files',
																children: [
																	{
																		name: 'build',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_different_files/build',
																		children: [
																			{
																				name: 'macro_different_files',
																				path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_different_files/build/macro_different_files',
																				children: [
																					{
																						name: 'bytecode_modules',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_different_files/build/macro_different_files/bytecode_modules',
																						children: []
																					},
																					{
																						name: 'debug_info',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_different_files/build/macro_different_files/debug_info',
																						children: []
																					},
																					{
																						name: 'disassembly',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_different_files/build/macro_different_files/disassembly',
																						children: []
																					},
																					{
																						name: 'sources',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_different_files/build/macro_different_files/sources',
																						children: []
																					}
																				]
																			}
																		]
																	},
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_different_files/sources',
																		children: []
																	}
																]
															},
															{
																name: 'macro_different_same_files',
																path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_different_same_files',
																children: [
																	{
																		name: 'build',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_different_same_files/build',
																		children: [
																			{
																				name: 'macro_different_same_files',
																				path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_different_same_files/build/macro_different_same_files',
																				children: [
																					{
																						name: 'bytecode_modules',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_different_same_files/build/macro_different_same_files/bytecode_modules',
																						children: []
																					},
																					{
																						name: 'debug_info',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_different_same_files/build/macro_different_same_files/debug_info',
																						children: []
																					},
																					{
																						name: 'disassembly',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_different_same_files/build/macro_different_same_files/disassembly',
																						children: []
																					},
																					{
																						name: 'sources',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_different_same_files/build/macro_different_same_files/sources',
																						children: []
																					}
																				]
																			}
																		]
																	},
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_different_same_files/sources',
																		children: []
																	}
																]
															},
															{
																name: 'macro_different_same_files2',
																path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_different_same_files2',
																children: [
																	{
																		name: 'build',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_different_same_files2/build',
																		children: [
																			{
																				name: 'macro_different_same_files2',
																				path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_different_same_files2/build/macro_different_same_files2',
																				children: [
																					{
																						name: 'bytecode_modules',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_different_same_files2/build/macro_different_same_files2/bytecode_modules',
																						children: []
																					},
																					{
																						name: 'debug_info',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_different_same_files2/build/macro_different_same_files2/debug_info',
																						children: []
																					},
																					{
																						name: 'disassembly',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_different_same_files2/build/macro_different_same_files2/disassembly',
																						children: []
																					},
																					{
																						name: 'sources',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_different_same_files2/build/macro_different_same_files2/sources',
																						children: []
																					}
																				]
																			}
																		]
																	},
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_different_same_files2/sources',
																		children: []
																	}
																]
															},
															{
																name: 'macro_inner_call',
																path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_inner_call',
																children: [
																	{
																		name: 'build',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_inner_call/build',
																		children: [
																			{
																				name: 'macro_inner_call',
																				path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_inner_call/build/macro_inner_call',
																				children: [
																					{
																						name: 'bytecode_modules',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_inner_call/build/macro_inner_call/bytecode_modules',
																						children: []
																					},
																					{
																						name: 'debug_info',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_inner_call/build/macro_inner_call/debug_info',
																						children: []
																					},
																					{
																						name: 'disassembly',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_inner_call/build/macro_inner_call/disassembly',
																						children: []
																					},
																					{
																						name: 'sources',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_inner_call/build/macro_inner_call/sources',
																						children: []
																					}
																				]
																			}
																		]
																	},
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_inner_call/sources',
																		children: []
																	}
																]
															},
															{
																name: 'macro_same_different_files',
																path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_same_different_files',
																children: [
																	{
																		name: 'build',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_same_different_files/build',
																		children: [
																			{
																				name: 'macro_same_different_files',
																				path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_same_different_files/build/macro_same_different_files',
																				children: [
																					{
																						name: 'bytecode_modules',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_same_different_files/build/macro_same_different_files/bytecode_modules',
																						children: []
																					},
																					{
																						name: 'debug_info',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_same_different_files/build/macro_same_different_files/debug_info',
																						children: []
																					},
																					{
																						name: 'disassembly',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_same_different_files/build/macro_same_different_files/disassembly',
																						children: []
																					},
																					{
																						name: 'sources',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_same_different_files/build/macro_same_different_files/sources',
																						children: []
																					}
																				]
																			}
																		]
																	},
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_same_different_files/sources',
																		children: []
																	}
																]
															},
															{
																name: 'macro_same_different_files2',
																path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_same_different_files2',
																children: [
																	{
																		name: 'build',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_same_different_files2/build',
																		children: [
																			{
																				name: 'macro_same_different_files2',
																				path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_same_different_files2/build/macro_same_different_files2',
																				children: [
																					{
																						name: 'bytecode_modules',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_same_different_files2/build/macro_same_different_files2/bytecode_modules',
																						children: []
																					},
																					{
																						name: 'debug_info',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_same_different_files2/build/macro_same_different_files2/debug_info',
																						children: []
																					},
																					{
																						name: 'disassembly',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_same_different_files2/build/macro_same_different_files2/disassembly',
																						children: []
																					},
																					{
																						name: 'sources',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_same_different_files2/build/macro_same_different_files2/sources',
																						children: []
																					}
																				]
																			}
																		]
																	},
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_same_different_files2/sources',
																		children: []
																	}
																]
															},
															{
																name: 'macro_same_file',
																path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_same_file',
																children: [
																	{
																		name: 'build',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_same_file/build',
																		children: [
																			{
																				name: 'macro_same_file',
																				path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_same_file/build/macro_same_file',
																				children: [
																					{
																						name: 'bytecode_modules',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_same_file/build/macro_same_file/bytecode_modules',
																						children: []
																					},
																					{
																						name: 'debug_info',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_same_file/build/macro_same_file/debug_info',
																						children: []
																					},
																					{
																						name: 'disassembly',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_same_file/build/macro_same_file/disassembly',
																						children: []
																					},
																					{
																						name: 'sources',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_same_file/build/macro_same_file/sources',
																						children: []
																					}
																				]
																			}
																		]
																	},
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/macro_same_file/sources',
																		children: []
																	}
																]
															},
															{
																name: 'native_fun',
																path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/native_fun',
																children: [
																	{
																		name: 'build',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/native_fun/build',
																		children: [
																			{
																				name: 'native_fun',
																				path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/native_fun/build/native_fun',
																				children: [
																					{
																						name: 'bytecode_modules',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/native_fun/build/native_fun/bytecode_modules',
																						children: []
																					},
																					{
																						name: 'debug_info',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/native_fun/build/native_fun/debug_info',
																						children: [
																							{
																								name: 'dependencies',
																								path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/native_fun/build/native_fun/debug_info/dependencies',
																								children: []
																							}
																						]
																					},
																					{
																						name: 'disassembly',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/native_fun/build/native_fun/disassembly',
																						children: []
																					},
																					{
																						name: 'sources',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/native_fun/build/native_fun/sources',
																						children: [
																							{
																								name: 'dependencies',
																								path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/native_fun/build/native_fun/sources/dependencies',
																								children: []
																							}
																						]
																					}
																				]
																			}
																		]
																	},
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/native_fun/sources',
																		children: []
																	}
																]
															},
															{
																name: 'ref_after_lifetime',
																path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/ref_after_lifetime',
																children: [
																	{
																		name: 'build',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/ref_after_lifetime/build',
																		children: [
																			{
																				name: 'ref_after_lifetime',
																				path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/ref_after_lifetime/build/ref_after_lifetime',
																				children: [
																					{
																						name: 'bytecode_modules',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/ref_after_lifetime/build/ref_after_lifetime/bytecode_modules',
																						children: []
																					},
																					{
																						name: 'debug_info',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/ref_after_lifetime/build/ref_after_lifetime/debug_info',
																						children: []
																					},
																					{
																						name: 'disassembly',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/ref_after_lifetime/build/ref_after_lifetime/disassembly',
																						children: []
																					},
																					{
																						name: 'sources',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/ref_after_lifetime/build/ref_after_lifetime/sources',
																						children: []
																					}
																				]
																			}
																		]
																	},
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/ref_after_lifetime/sources',
																		children: []
																	}
																]
															},
															{
																name: 'references',
																path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/references',
																children: [
																	{
																		name: 'build',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/references/build',
																		children: [
																			{
																				name: 'references',
																				path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/references/build/references',
																				children: [
																					{
																						name: 'bytecode_modules',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/references/build/references/bytecode_modules',
																						children: [
																							{
																								name: 'dependencies',
																								path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/references/build/references/bytecode_modules/dependencies',
																								children: []
																							}
																						]
																					},
																					{
																						name: 'debug_info',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/references/build/references/debug_info',
																						children: [
																							{
																								name: 'dependencies',
																								path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/references/build/references/debug_info/dependencies',
																								children: []
																							}
																						]
																					},
																					{
																						name: 'disassembly',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/references/build/references/disassembly',
																						children: []
																					},
																					{
																						name: 'sources',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/references/build/references/sources',
																						children: [
																							{
																								name: 'dependencies',
																								path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/references/build/references/sources/dependencies',
																								children: []
																							}
																						]
																					}
																				]
																			}
																		]
																	},
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/references/sources',
																		children: []
																	}
																]
															},
															{
																name: 'references_deep',
																path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/references_deep',
																children: [
																	{
																		name: 'build',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/references_deep/build',
																		children: [
																			{
																				name: 'references_deep',
																				path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/references_deep/build/references_deep',
																				children: [
																					{
																						name: 'bytecode_modules',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/references_deep/build/references_deep/bytecode_modules',
																						children: [
																							{
																								name: 'dependencies',
																								path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/references_deep/build/references_deep/bytecode_modules/dependencies',
																								children: []
																							}
																						]
																					},
																					{
																						name: 'debug_info',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/references_deep/build/references_deep/debug_info',
																						children: [
																							{
																								name: 'dependencies',
																								path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/references_deep/build/references_deep/debug_info/dependencies',
																								children: []
																							}
																						]
																					},
																					{
																						name: 'disassembly',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/references_deep/build/references_deep/disassembly',
																						children: []
																					},
																					{
																						name: 'sources',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/references_deep/build/references_deep/sources',
																						children: [
																							{
																								name: 'dependencies',
																								path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/references_deep/build/references_deep/sources/dependencies',
																								children: []
																							}
																						]
																					}
																				]
																			}
																		]
																	},
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/references_deep/sources',
																		children: []
																	}
																]
															},
															{
																name: 'shadowing',
																path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/shadowing',
																children: [
																	{
																		name: 'build',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/shadowing/build',
																		children: [
																			{
																				name: 'shadowing',
																				path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/shadowing/build/shadowing',
																				children: [
																					{
																						name: 'bytecode_modules',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/shadowing/build/shadowing/bytecode_modules',
																						children: []
																					},
																					{
																						name: 'debug_info',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/shadowing/build/shadowing/debug_info',
																						children: []
																					},
																					{
																						name: 'disassembly',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/shadowing/build/shadowing/disassembly',
																						children: []
																					},
																					{
																						name: 'sources',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/shadowing/build/shadowing/sources',
																						children: []
																					}
																				]
																			}
																		]
																	},
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/shadowing/sources',
																		children: []
																	}
																]
															},
															{
																name: 'stepping',
																path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/stepping',
																children: [
																	{
																		name: 'build',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/stepping/build',
																		children: [
																			{
																				name: 'stepping',
																				path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/stepping/build/stepping',
																				children: [
																					{
																						name: 'bytecode_modules',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/stepping/build/stepping/bytecode_modules',
																						children: []
																					},
																					{
																						name: 'debug_info',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/stepping/build/stepping/debug_info',
																						children: []
																					},
																					{
																						name: 'disassembly',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/stepping/build/stepping/disassembly',
																						children: []
																					},
																					{
																						name: 'sources',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/stepping/build/stepping/sources',
																						children: []
																					}
																				]
																			}
																		]
																	},
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/stepping/sources',
																		children: []
																	}
																]
															},
															{
																name: 'stepping_call',
																path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/stepping_call',
																children: [
																	{
																		name: 'build',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/stepping_call/build',
																		children: [
																			{
																				name: 'stepping_call',
																				path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/stepping_call/build/stepping_call',
																				children: [
																					{
																						name: 'bytecode_modules',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/stepping_call/build/stepping_call/bytecode_modules',
																						children: []
																					},
																					{
																						name: 'debug_info',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/stepping_call/build/stepping_call/debug_info',
																						children: []
																					},
																					{
																						name: 'disassembly',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/stepping_call/build/stepping_call/disassembly',
																						children: []
																					},
																					{
																						name: 'sources',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/stepping_call/build/stepping_call/sources',
																						children: []
																					}
																				]
																			}
																		]
																	},
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/stepping_call/sources',
																		children: []
																	}
																]
															},
															{
																name: 'stepping_dbg_info_1',
																path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/stepping_dbg_info_1',
																children: [
																	{
																		name: 'build',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/stepping_dbg_info_1/build',
																		children: [
																			{
																				name: 'stepping_dbg_info_1',
																				path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/stepping_dbg_info_1/build/stepping_dbg_info_1',
																				children: [
																					{
																						name: 'bytecode_modules',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/stepping_dbg_info_1/build/stepping_dbg_info_1/bytecode_modules',
																						children: []
																					},
																					{
																						name: 'debug_info',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/stepping_dbg_info_1/build/stepping_dbg_info_1/debug_info',
																						children: []
																					},
																					{
																						name: 'disassembly',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/stepping_dbg_info_1/build/stepping_dbg_info_1/disassembly',
																						children: []
																					},
																					{
																						name: 'sources',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/stepping_dbg_info_1/build/stepping_dbg_info_1/sources',
																						children: []
																					}
																				]
																			}
																		]
																	},
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/stepping_dbg_info_1/sources',
																		children: []
																	}
																]
															},
															{
																name: 'stepping_dbg_info_2',
																path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/stepping_dbg_info_2',
																children: [
																	{
																		name: 'build',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/stepping_dbg_info_2/build',
																		children: [
																			{
																				name: 'stepping_dbg_info_2',
																				path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/stepping_dbg_info_2/build/stepping_dbg_info_2',
																				children: [
																					{
																						name: 'bytecode_modules',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/stepping_dbg_info_2/build/stepping_dbg_info_2/bytecode_modules',
																						children: []
																					},
																					{
																						name: 'debug_info',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/stepping_dbg_info_2/build/stepping_dbg_info_2/debug_info',
																						children: []
																					},
																					{
																						name: 'disassembly',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/stepping_dbg_info_2/build/stepping_dbg_info_2/disassembly',
																						children: []
																					},
																					{
																						name: 'sources',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/stepping_dbg_info_2/build/stepping_dbg_info_2/sources',
																						children: []
																					}
																				]
																			}
																		]
																	},
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/stepping_dbg_info_2/sources',
																		children: []
																	}
																]
															},
															{
																name: 'u128_values',
																path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/u128_values',
																children: [
																	{
																		name: 'build',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/u128_values/build',
																		children: [
																			{
																				name: 'u128_values',
																				path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/u128_values/build/u128_values',
																				children: [
																					{
																						name: 'bytecode_modules',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/u128_values/build/u128_values/bytecode_modules',
																						children: []
																					},
																					{
																						name: 'debug_info',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/u128_values/build/u128_values/debug_info',
																						children: []
																					},
																					{
																						name: 'disassembly',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/u128_values/build/u128_values/disassembly',
																						children: []
																					},
																					{
																						name: 'sources',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/u128_values/build/u128_values/sources',
																						children: []
																					}
																				]
																			}
																		]
																	},
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/u128_values/sources',
																		children: []
																	}
																]
															},
															{
																name: 'u256_values',
																path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/u256_values',
																children: [
																	{
																		name: 'build',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/u256_values/build',
																		children: [
																			{
																				name: 'u256_values',
																				path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/u256_values/build/u256_values',
																				children: [
																					{
																						name: 'bytecode_modules',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/u256_values/build/u256_values/bytecode_modules',
																						children: []
																					},
																					{
																						name: 'debug_info',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/u256_values/build/u256_values/debug_info',
																						children: []
																					},
																					{
																						name: 'disassembly',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/u256_values/build/u256_values/disassembly',
																						children: []
																					},
																					{
																						name: 'sources',
																						path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/u256_values/build/u256_values/sources',
																						children: []
																					}
																				]
																			}
																		]
																	},
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-analyzer/trace-adapter/tests/u256_values/sources',
																		children: []
																	}
																]
															}
														]
													}
												]
											},
											{
												name: 'trace-debug',
												path: 'external-crates/move/crates/move-analyzer/trace-debug',
												children: [
													{
														name: 'images',
														path: 'external-crates/move/crates/move-analyzer/trace-debug/images',
														children: []
													},
													{
														name: 'src',
														path: 'external-crates/move/crates/move-analyzer/trace-debug/src',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'move-binary-format',
										path: 'external-crates/move/crates/move-binary-format',
										crateNames: ['move-binary-format'],
										children: [
											{
												name: 'src',
												path: 'external-crates/move/crates/move-binary-format/src',
												children: [
													{
														name: 'proptest_types',
														path: 'external-crates/move/crates/move-binary-format/src/proptest_types',
														children: []
													},
													{
														name: 'unit_tests',
														path: 'external-crates/move/crates/move-binary-format/src/unit_tests',
														children: [
															{
																name: 'staged_enum_variant_order',
																path: 'external-crates/move/crates/move-binary-format/src/unit_tests/staged_enum_variant_order',
																children: []
															}
														]
													}
												]
											}
										]
									},
									{
										name: 'move-borrow-graph',
										path: 'external-crates/move/crates/move-borrow-graph',
										crateNames: ['move-borrow-graph'],
										children: [
											{
												name: 'src',
												path: 'external-crates/move/crates/move-borrow-graph/src',
												children: []
											}
										]
									},
									{
										name: 'move-bytecode-source-map',
										path: 'external-crates/move/crates/move-bytecode-source-map',
										crateNames: ['move-bytecode-source-map'],
										children: [
											{
												name: 'src',
												path: 'external-crates/move/crates/move-bytecode-source-map/src',
												children: []
											},
											{
												name: 'tests',
												path: 'external-crates/move/crates/move-bytecode-source-map/tests',
												children: []
											}
										]
									},
									{
										name: 'move-bytecode-utils',
										path: 'external-crates/move/crates/move-bytecode-utils',
										crateNames: ['move-bytecode-utils'],
										children: [
											{
												name: 'src',
												path: 'external-crates/move/crates/move-bytecode-utils/src',
												children: []
											}
										]
									},
									{
										name: 'move-bytecode-verifier',
										path: 'external-crates/move/crates/move-bytecode-verifier',
										crateNames: ['move-bytecode-verifier'],
										children: [
											{
												name: 'src',
												path: 'external-crates/move/crates/move-bytecode-verifier/src',
												children: [
													{
														name: 'locals_safety',
														path: 'external-crates/move/crates/move-bytecode-verifier/src/locals_safety',
														children: []
													},
													{
														name: 'reference_safety',
														path: 'external-crates/move/crates/move-bytecode-verifier/src/reference_safety',
														children: []
													},
													{
														name: 'regex_reference_safety',
														path: 'external-crates/move/crates/move-bytecode-verifier/src/regex_reference_safety',
														children: []
													},
													{
														name: 'regression_tests',
														path: 'external-crates/move/crates/move-bytecode-verifier/src/regression_tests',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'move-bytecode-verifier-meter',
										path: 'external-crates/move/crates/move-bytecode-verifier-meter',
										crateNames: ['move-bytecode-verifier-meter'],
										children: [
											{
												name: 'src',
												path: 'external-crates/move/crates/move-bytecode-verifier-meter/src',
												children: []
											}
										]
									},
									{
										name: 'move-bytecode-viewer',
										path: 'external-crates/move/crates/move-bytecode-viewer',
										crateNames: ['move-bytecode-viewer'],
										children: [
											{
												name: 'src',
												path: 'external-crates/move/crates/move-bytecode-viewer/src',
												children: [
													{
														name: 'tui',
														path: 'external-crates/move/crates/move-bytecode-viewer/src/tui',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'move-cli',
										path: 'external-crates/move/crates/move-cli',
										crateNames: [
											'move-cli',
											'move',
											'sandbox_testsuite',
											'build_testsuite',
											'tracing_testsuite',
											'move_unit_testsuite'
										],
										children: [
											{
												name: 'src',
												path: 'external-crates/move/crates/move-cli/src',
												children: [
													{
														name: 'base',
														path: 'external-crates/move/crates/move-cli/src/base',
														children: []
													},
													{
														name: 'sandbox',
														path: 'external-crates/move/crates/move-cli/src/sandbox',
														children: [
															{
																name: 'commands',
																path: 'external-crates/move/crates/move-cli/src/sandbox/commands',
																children: []
															},
															{
																name: 'utils',
																path: 'external-crates/move/crates/move-cli/src/sandbox/utils',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'tests',
												path: 'external-crates/move/crates/move-cli/tests',
												children: [
													{
														name: 'build_tests',
														path: 'external-crates/move/crates/move-cli/tests/build_tests',
														children: [
															{
																name: 'build_with_bytecode',
																path: 'external-crates/move/crates/move-cli/tests/build_tests/build_with_bytecode',
																children: [
																	{
																		name: 'B',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/build_with_bytecode/B',
																		children: [
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/build_tests/build_with_bytecode/B/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'C',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/build_with_bytecode/C',
																		children: [
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/build_tests/build_with_bytecode/C/sources',
																				children: []
																			}
																		]
																	}
																]
															},
															{
																name: 'build_with_dep_warnings',
																path: 'external-crates/move/crates/move-cli/tests/build_tests/build_with_dep_warnings',
																children: [
																	{
																		name: 'dep',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/build_with_dep_warnings/dep',
																		children: [
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/build_tests/build_with_dep_warnings/dep/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/build_with_dep_warnings/sources',
																		children: []
																	}
																]
															},
															{
																name: 'build_with_warnings',
																path: 'external-crates/move/crates/move-cli/tests/build_tests/build_with_warnings',
																children: [
																	{
																		name: 'modules',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/build_with_warnings/modules',
																		children: []
																	},
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/build_with_warnings/sources',
																		children: []
																	}
																]
															},
															{
																name: 'canonicalize_module',
																path: 'external-crates/move/crates/move-cli/tests/build_tests/canonicalize_module',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/canonicalize_module/sources',
																		children: []
																	}
																]
															},
															{
																name: 'circular_dependencies',
																path: 'external-crates/move/crates/move-cli/tests/build_tests/circular_dependencies',
																children: [
																	{
																		name: 'bar',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/circular_dependencies/bar',
																		children: [
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/build_tests/circular_dependencies/bar/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/circular_dependencies/sources',
																		children: []
																	}
																]
															},
															{
																name: 'cross_module_constants',
																path: 'external-crates/move/crates/move-cli/tests/build_tests/cross_module_constants',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/cross_module_constants/sources',
																		children: []
																	}
																]
															},
															{
																name: 'cross_module_constants_different_packages',
																path: 'external-crates/move/crates/move-cli/tests/build_tests/cross_module_constants_different_packages',
																children: [
																	{
																		name: 'defn',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/cross_module_constants_different_packages/defn',
																		children: [
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/build_tests/cross_module_constants_different_packages/defn/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/cross_module_constants_different_packages/sources',
																		children: []
																	}
																]
															},
															{
																name: 'cross_module_constants_different_packages_macros',
																path: 'external-crates/move/crates/move-cli/tests/build_tests/cross_module_constants_different_packages_macros',
																children: [
																	{
																		name: 'defn',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/cross_module_constants_different_packages_macros/defn',
																		children: [
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/build_tests/cross_module_constants_different_packages_macros/defn/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/cross_module_constants_different_packages_macros/sources',
																		children: []
																	}
																]
															},
															{
																name: 'decompile_module',
																path: 'external-crates/move/crates/move-cli/tests/build_tests/decompile_module',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/decompile_module/sources',
																		children: []
																	}
																]
															},
															{
																name: 'dependency_deprecated_attributes',
																path: 'external-crates/move/crates/move-cli/tests/build_tests/dependency_deprecated_attributes',
																children: [
																	{
																		name: 'dep',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/dependency_deprecated_attributes/dep',
																		children: [
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/build_tests/dependency_deprecated_attributes/dep/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/dependency_deprecated_attributes/sources',
																		children: []
																	}
																]
															},
															{
																name: 'dependency_deprecations',
																path: 'external-crates/move/crates/move-cli/tests/build_tests/dependency_deprecations',
																children: [
																	{
																		name: 'dep',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/dependency_deprecations/dep',
																		children: [
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/build_tests/dependency_deprecations/dep/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/dependency_deprecations/sources',
																		children: []
																	}
																]
															},
															{
																name: 'dev_address',
																path: 'external-crates/move/crates/move-cli/tests/build_tests/dev_address',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/dev_address/sources',
																		children: []
																	}
																]
															},
															{
																name: 'disassemble_module',
																path: 'external-crates/move/crates/move-cli/tests/build_tests/disassemble_module',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/disassemble_module/sources',
																		children: []
																	}
																]
															},
															{
																name: 'disassemble_module_source_map',
																path: 'external-crates/move/crates/move-cli/tests/build_tests/disassemble_module_source_map',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/disassemble_module_source_map/sources',
																		children: []
																	}
																]
															},
															{
																name: 'empty_module_no_deps',
																path: 'external-crates/move/crates/move-cli/tests/build_tests/empty_module_no_deps',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/empty_module_no_deps/sources',
																		children: []
																	}
																]
															},
															{
																name: 'help',
																path: 'external-crates/move/crates/move-cli/tests/build_tests/help',
																children: []
															},
															{
																name: 'include_exclude_stdlib',
																path: 'external-crates/move/crates/move-cli/tests/build_tests/include_exclude_stdlib',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/include_exclude_stdlib/sources',
																		children: []
																	}
																]
															},
															{
																name: 'json_errors',
																path: 'external-crates/move/crates/move-cli/tests/build_tests/json_errors',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/json_errors/sources',
																		children: []
																	}
																]
															},
															{
																name: 'lint_command',
																path: 'external-crates/move/crates/move-cli/tests/build_tests/lint_command',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/lint_command/sources',
																		children: []
																	}
																]
															},
															{
																name: 'lint_flags',
																path: 'external-crates/move/crates/move-cli/tests/build_tests/lint_flags',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/lint_flags/sources',
																		children: []
																	}
																]
															},
															{
																name: 'manifest_lints',
																path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints',
																children: [
																	{
																		name: '_fixtures',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/_fixtures',
																		children: [
																			{
																				name: 'dep',
																				path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/_fixtures/dep',
																				children: [
																					{
																						name: 'sources',
																						path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/_fixtures/dep/sources',
																						children: []
																					}
																				]
																			},
																			{
																				name: 'unit-test',
																				path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/_fixtures/unit-test',
																				children: [
																					{
																						name: 'sources',
																						path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/_fixtures/unit-test/sources',
																						children: []
																					}
																				]
																			}
																		]
																	},
																	{
																		name: 'build_profile',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/build_profile',
																		children: [
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/build_profile/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'compiler_allow',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/compiler_allow',
																		children: [
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/compiler_allow/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'compiler_deny',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/compiler_deny',
																		children: [
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/compiler_deny/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'compiler_specificity',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/compiler_specificity',
																		children: [
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/compiler_specificity/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'compiler_warn',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/compiler_warn',
																		children: [
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/compiler_warn/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'dependency_lints',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/dependency_lints',
																		children: [
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/dependency_lints/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'dependency_malformed_legacy',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/dependency_malformed_legacy',
																		children: [
																			{
																				name: 'dep',
																				path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/dependency_malformed_legacy/dep',
																				children: [
																					{
																						name: 'sources',
																						path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/dependency_malformed_legacy/dep/sources',
																						children: []
																					}
																				]
																			},
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/dependency_malformed_legacy/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'dependency_malformed_modern',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/dependency_malformed_modern',
																		children: [
																			{
																				name: 'dep',
																				path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/dependency_malformed_modern/dep',
																				children: [
																					{
																						name: 'sources',
																						path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/dependency_malformed_modern/dep/sources',
																						children: []
																					}
																				]
																			},
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/dependency_malformed_modern/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'dependency_suppression',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/dependency_suppression',
																		children: [
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/dependency_suppression/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'dependency_unknown_legacy',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/dependency_unknown_legacy',
																		children: [
																			{
																				name: 'dep',
																				path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/dependency_unknown_legacy/dep',
																				children: [
																					{
																						name: 'sources',
																						path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/dependency_unknown_legacy/dep/sources',
																						children: []
																					}
																				]
																			},
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/dependency_unknown_legacy/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'dependency_unknown_modern',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/dependency_unknown_modern',
																		children: [
																			{
																				name: 'dep',
																				path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/dependency_unknown_modern/dep',
																				children: [
																					{
																						name: 'sources',
																						path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/dependency_unknown_modern/dep/sources',
																						children: []
																					}
																				]
																			},
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/dependency_unknown_modern/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'duplicate_key',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/duplicate_key',
																		children: [
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/duplicate_key/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'duplicate_profile_key',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/duplicate_profile_key',
																		children: [
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/duplicate_profile_key/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'explicit_test_mode',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/explicit_test_mode',
																		children: [
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/explicit_test_mode/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'invalid_level',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/invalid_level',
																		children: [
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/invalid_level/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'lint_allow',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/lint_allow',
																		children: [
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/lint_allow/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'lint_category',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/lint_category',
																		children: [
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/lint_category/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'lint_deny',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/lint_deny',
																		children: [
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/lint_deny/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'lint_respects_manifest',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/lint_respects_manifest',
																		children: [
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/lint_respects_manifest/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'lint_selective',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/lint_selective',
																		children: [
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/lint_selective/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'lint_under_warnings',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/lint_under_warnings',
																		children: [
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/lint_under_warnings/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'lint_warn',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/lint_warn',
																		children: [
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/lint_warn/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'lints_all_warn',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/lints_all_warn',
																		children: [
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/lints_all_warn/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'manifest_deny_over_silence',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/manifest_deny_over_silence',
																		children: [
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/manifest_deny_over_silence/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'manifest_lint_deny_over_silence',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/manifest_lint_deny_over_silence',
																		children: [
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/manifest_lint_deny_over_silence/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'member_allow_all',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/member_allow_all',
																		children: [
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/member_allow_all/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'member_deny_all',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/member_deny_all',
																		children: [
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/member_deny_all/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'module_allow_all',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/module_allow_all',
																		children: [
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/module_allow_all/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'module_lint_allow_all',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/module_lint_allow_all',
																		children: [
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/module_lint_allow_all/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'module_warn_all',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/module_warn_all',
																		children: [
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/module_warn_all/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'multiple_invalid_filters_build',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/multiple_invalid_filters_build',
																		children: [
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/multiple_invalid_filters_build/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'multiple_invalid_filters_test',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/multiple_invalid_filters_test',
																		children: [
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/multiple_invalid_filters_test/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'no_lint',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/no_lint',
																		children: [
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/no_lint/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'silence_over_manifest_lint_warn',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/silence_over_manifest_lint_warn',
																		children: [
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/silence_over_manifest_lint_warn/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'silence_over_manifest_warn',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/silence_over_manifest_warn',
																		children: [
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/silence_over_manifest_warn/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'silence_unconfigured_warnings',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/silence_unconfigured_warnings',
																		children: [
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/silence_unconfigured_warnings/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'source_allow',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/source_allow',
																		children: [
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/source_allow/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'source_cannot_enable_lint',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/source_cannot_enable_lint',
																		children: [
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/source_cannot_enable_lint/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'source_deny',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/source_deny',
																		children: [
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/source_deny/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'source_expect',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/source_expect',
																		children: [
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/source_expect/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'source_lint_allow',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/source_lint_allow',
																		children: [
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/source_lint_allow/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'source_warn',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/source_warn',
																		children: [
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/source_warn/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'sui_lint_allow',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/sui_lint_allow',
																		children: [
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/sui_lint_allow/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'sui_lint_core',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/sui_lint_core',
																		children: [
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/sui_lint_core/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'sui_lint_deny',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/sui_lint_deny',
																		children: [
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/sui_lint_deny/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'sui_lint_warn',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/sui_lint_warn',
																		children: [
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/sui_lint_warn/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'test_profile',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/test_profile',
																		children: [
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/test_profile/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'unknown_lint',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/unknown_lint',
																		children: [
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/unknown_lint/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'unknown_warning',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/unknown_warning',
																		children: [
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/unknown_warning/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'warning_under_lints',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/warning_under_lints',
																		children: [
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/warning_under_lints/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'warnings_all_warn',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/warnings_all_warn',
																		children: [
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/build_tests/manifest_lints/warnings_all_warn/sources',
																				children: []
																			}
																		]
																	}
																]
															},
															{
																name: 'migration',
																path: 'external-crates/move/crates/move-cli/tests/build_tests/migration',
																children: [
																	{
																		name: 'backup_sources',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/migration/backup_sources',
																		children: []
																	},
																	{
																		name: 'migration_sources',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/migration/migration_sources',
																		children: []
																	},
																	{
																		name: 'migration_tests',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/migration/migration_tests',
																		children: []
																	},
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/migration/sources',
																		children: []
																	},
																	{
																		name: 'tests',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/migration/tests',
																		children: []
																	}
																]
															},
															{
																name: 'modes',
																path: 'external-crates/move/crates/move-cli/tests/build_tests/modes',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/modes/sources',
																		children: []
																	}
																]
															},
															{
																name: 'new_clobber',
																path: 'external-crates/move/crates/move-cli/tests/build_tests/new_clobber',
																children: [
																	{
																		name: 'gitignore_exists',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/new_clobber/gitignore_exists',
																		children: [
																			{
																				name: 'package',
																				path: 'external-crates/move/crates/move-cli/tests/build_tests/new_clobber/gitignore_exists/package',
																				children: []
																			}
																		]
																	}
																]
															},
															{
																name: 'new_simple',
																path: 'external-crates/move/crates/move-cli/tests/build_tests/new_simple',
																children: []
															},
															{
																name: 'public_package',
																path: 'external-crates/move/crates/move-cli/tests/build_tests/public_package',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/public_package/sources',
																		children: []
																	}
																]
															},
															{
																name: 'public_package_different_addresses',
																path: 'external-crates/move/crates/move-cli/tests/build_tests/public_package_different_addresses',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/public_package_different_addresses/sources',
																		children: []
																	}
																]
															},
															{
																name: 'public_package_different_both',
																path: 'external-crates/move/crates/move-cli/tests/build_tests/public_package_different_both',
																children: [
																	{
																		name: 'defn',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/public_package_different_both/defn',
																		children: [
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/build_tests/public_package_different_both/defn/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/public_package_different_both/sources',
																		children: []
																	}
																]
															},
															{
																name: 'rebuild_after_adding_new_source',
																path: 'external-crates/move/crates/move-cli/tests/build_tests/rebuild_after_adding_new_source',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/rebuild_after_adding_new_source/sources',
																		children: []
																	}
																]
															},
															{
																name: 'rebuild_after_deleting_output_artifact',
																path: 'external-crates/move/crates/move-cli/tests/build_tests/rebuild_after_deleting_output_artifact',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/rebuild_after_deleting_output_artifact/sources',
																		children: []
																	}
																]
															},
															{
																name: 'rebuild_after_touching_manifest',
																path: 'external-crates/move/crates/move-cli/tests/build_tests/rebuild_after_touching_manifest',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/rebuild_after_touching_manifest/sources',
																		children: []
																	}
																]
															},
															{
																name: 'rebuild_after_touching_source',
																path: 'external-crates/move/crates/move-cli/tests/build_tests/rebuild_after_touching_source',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/rebuild_after_touching_source/sources',
																		children: []
																	}
																]
															},
															{
																name: 'rebuild_no_modification',
																path: 'external-crates/move/crates/move-cli/tests/build_tests/rebuild_no_modification',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/rebuild_no_modification/sources',
																		children: []
																	}
																]
															},
															{
																name: 'simple_build_with_docs',
																path: 'external-crates/move/crates/move-cli/tests/build_tests/simple_build_with_docs',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/simple_build_with_docs/sources',
																		children: []
																	}
																]
															},
															{
																name: 'stdlib_summaries',
																path: 'external-crates/move/crates/move-cli/tests/build_tests/stdlib_summaries',
																children: []
															},
															{
																name: 'string_literals',
																path: 'external-crates/move/crates/move-cli/tests/build_tests/string_literals',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/string_literals/sources',
																		children: []
																	},
																	{
																		name: 'tests',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/string_literals/tests',
																		children: []
																	}
																]
															},
															{
																name: 'string_literals_no_ctor',
																path: 'external-crates/move/crates/move-cli/tests/build_tests/string_literals_no_ctor',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/string_literals_no_ctor/sources',
																		children: []
																	}
																]
															},
															{
																name: 'summaries',
																path: 'external-crates/move/crates/move-cli/tests/build_tests/summaries',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/summaries/sources',
																		children: []
																	}
																]
															},
															{
																name: 'unbound_dependency',
																path: 'external-crates/move/crates/move-cli/tests/build_tests/unbound_dependency',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/unbound_dependency/sources',
																		children: []
																	}
																]
															},
															{
																name: 'vec_instructions',
																path: 'external-crates/move/crates/move-cli/tests/build_tests/vec_instructions',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-cli/tests/build_tests/vec_instructions/sources',
																		children: []
																	}
																]
															}
														]
													},
													{
														name: 'disabled_pkg_alt',
														path: 'external-crates/move/crates/move-cli/tests/disabled_pkg_alt',
														children: [
															{
																name: 'build_tests',
																path: 'external-crates/move/crates/move-cli/tests/disabled_pkg_alt/build_tests',
																children: [
																	{
																		name: 'build_with_bytecode',
																		path: 'external-crates/move/crates/move-cli/tests/disabled_pkg_alt/build_tests/build_with_bytecode',
																		children: [
																			{
																				name: 'B',
																				path: 'external-crates/move/crates/move-cli/tests/disabled_pkg_alt/build_tests/build_with_bytecode/B',
																				children: []
																			},
																			{
																				name: 'C',
																				path: 'external-crates/move/crates/move-cli/tests/disabled_pkg_alt/build_tests/build_with_bytecode/C',
																				children: []
																			},
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/disabled_pkg_alt/build_tests/build_with_bytecode/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'dependency_chain',
																		path: 'external-crates/move/crates/move-cli/tests/disabled_pkg_alt/build_tests/dependency_chain',
																		children: [
																			{
																				name: 'bar',
																				path: 'external-crates/move/crates/move-cli/tests/disabled_pkg_alt/build_tests/dependency_chain/bar',
																				children: [
																					{
																						name: 'sources',
																						path: 'external-crates/move/crates/move-cli/tests/disabled_pkg_alt/build_tests/dependency_chain/bar/sources',
																						children: []
																					}
																				]
																			},
																			{
																				name: 'foo',
																				path: 'external-crates/move/crates/move-cli/tests/disabled_pkg_alt/build_tests/dependency_chain/foo',
																				children: [
																					{
																						name: 'sources',
																						path: 'external-crates/move/crates/move-cli/tests/disabled_pkg_alt/build_tests/dependency_chain/foo/sources',
																						children: []
																					}
																				]
																			},
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/disabled_pkg_alt/build_tests/dependency_chain/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'public_package_different_packages',
																		path: 'external-crates/move/crates/move-cli/tests/disabled_pkg_alt/build_tests/public_package_different_packages',
																		children: [
																			{
																				name: 'defn',
																				path: 'external-crates/move/crates/move-cli/tests/disabled_pkg_alt/build_tests/public_package_different_packages/defn',
																				children: [
																					{
																						name: 'sources',
																						path: 'external-crates/move/crates/move-cli/tests/disabled_pkg_alt/build_tests/public_package_different_packages/defn/sources',
																						children: []
																					}
																				]
																			},
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/disabled_pkg_alt/build_tests/public_package_different_packages/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'summary_generation_renames',
																		path: 'external-crates/move/crates/move-cli/tests/disabled_pkg_alt/build_tests/summary_generation_renames',
																		children: [
																			{
																				name: 'deps_only',
																				path: 'external-crates/move/crates/move-cli/tests/disabled_pkg_alt/build_tests/summary_generation_renames/deps_only',
																				children: [
																					{
																						name: 'C',
																						path: 'external-crates/move/crates/move-cli/tests/disabled_pkg_alt/build_tests/summary_generation_renames/deps_only/C',
																						children: [
																							{
																								name: 'sources',
																								path: 'external-crates/move/crates/move-cli/tests/disabled_pkg_alt/build_tests/summary_generation_renames/deps_only/C/sources',
																								children: []
																							}
																						]
																					},
																					{
																						name: 'D',
																						path: 'external-crates/move/crates/move-cli/tests/disabled_pkg_alt/build_tests/summary_generation_renames/deps_only/D',
																						children: [
																							{
																								name: 'sources',
																								path: 'external-crates/move/crates/move-cli/tests/disabled_pkg_alt/build_tests/summary_generation_renames/deps_only/D/sources',
																								children: []
																							}
																						]
																					}
																				]
																			},
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/disabled_pkg_alt/build_tests/summary_generation_renames/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'unbound_address',
																		path: 'external-crates/move/crates/move-cli/tests/disabled_pkg_alt/build_tests/unbound_address',
																		children: [
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/disabled_pkg_alt/build_tests/unbound_address/sources',
																				children: []
																			}
																		]
																	}
																]
															},
															{
																name: 'move_unit_tests',
																path: 'external-crates/move/crates/move-cli/tests/disabled_pkg_alt/move_unit_tests',
																children: [
																	{
																		name: 'assign_dev_addr_for_dep',
																		path: 'external-crates/move/crates/move-cli/tests/disabled_pkg_alt/move_unit_tests/assign_dev_addr_for_dep',
																		children: [
																			{
																				name: 'dep',
																				path: 'external-crates/move/crates/move-cli/tests/disabled_pkg_alt/move_unit_tests/assign_dev_addr_for_dep/dep',
																				children: [
																					{
																						name: 'sources',
																						path: 'external-crates/move/crates/move-cli/tests/disabled_pkg_alt/move_unit_tests/assign_dev_addr_for_dep/dep/sources',
																						children: []
																					}
																				]
																			},
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/disabled_pkg_alt/move_unit_tests/assign_dev_addr_for_dep/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'bytecode_deps',
																		path: 'external-crates/move/crates/move-cli/tests/disabled_pkg_alt/move_unit_tests/bytecode_deps',
																		children: [
																			{
																				name: 'B',
																				path: 'external-crates/move/crates/move-cli/tests/disabled_pkg_alt/move_unit_tests/bytecode_deps/B',
																				children: [
																					{
																						name: 'sources',
																						path: 'external-crates/move/crates/move-cli/tests/disabled_pkg_alt/move_unit_tests/bytecode_deps/B/sources',
																						children: []
																					}
																				]
																			},
																			{
																				name: 'C',
																				path: 'external-crates/move/crates/move-cli/tests/disabled_pkg_alt/move_unit_tests/bytecode_deps/C',
																				children: [
																					{
																						name: 'sources',
																						path: 'external-crates/move/crates/move-cli/tests/disabled_pkg_alt/move_unit_tests/bytecode_deps/C/sources',
																						children: []
																					}
																				]
																			},
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/disabled_pkg_alt/move_unit_tests/bytecode_deps/sources',
																				children: []
																			}
																		]
																	}
																]
															}
														]
													},
													{
														name: 'metatests',
														path: 'external-crates/move/crates/move-cli/tests/metatests',
														children: [
															{
																name: 'cov',
																path: 'external-crates/move/crates/move-cli/tests/metatests/cov',
																children: [
																	{
																		name: 'plain',
																		path: 'external-crates/move/crates/move-cli/tests/metatests/cov/plain',
																		children: [
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/metatests/cov/plain/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'two-runs-diff-module',
																		path: 'external-crates/move/crates/move-cli/tests/metatests/cov/two-runs-diff-module',
																		children: [
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/metatests/cov/two-runs-diff-module/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'two-runs-same-module',
																		path: 'external-crates/move/crates/move-cli/tests/metatests/cov/two-runs-same-module',
																		children: [
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/metatests/cov/two-runs-same-module/sources',
																				children: []
																			}
																		]
																	}
																]
															},
															{
																name: 'dummy',
																path: 'external-crates/move/crates/move-cli/tests/metatests/dummy',
																children: [
																	{
																		name: 'test_1',
																		path: 'external-crates/move/crates/move-cli/tests/metatests/dummy/test_1',
																		children: []
																	},
																	{
																		name: 'test_2',
																		path: 'external-crates/move/crates/move-cli/tests/metatests/dummy/test_2',
																		children: []
																	}
																]
															}
														]
													},
													{
														name: 'move_unit_tests',
														path: 'external-crates/move/crates/move-cli/tests/move_unit_tests',
														children: [
															{
																name: 'standalone_module_with_dev_addr_assignment',
																path: 'external-crates/move/crates/move-cli/tests/move_unit_tests/standalone_module_with_dev_addr_assignment',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-cli/tests/move_unit_tests/standalone_module_with_dev_addr_assignment/sources',
																		children: []
																	}
																]
															},
															{
																name: 'standalone_module_with_regular_addr_assignment',
																path: 'external-crates/move/crates/move-cli/tests/move_unit_tests/standalone_module_with_regular_addr_assignment',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-cli/tests/move_unit_tests/standalone_module_with_regular_addr_assignment/sources',
																		children: []
																	}
																]
															},
															{
																name: 'test_extension',
																path: 'external-crates/move/crates/move-cli/tests/move_unit_tests/test_extension',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-cli/tests/move_unit_tests/test_extension/sources',
																		children: []
																	}
																]
															},
															{
																name: 'test_extension_upstream',
																path: 'external-crates/move/crates/move-cli/tests/move_unit_tests/test_extension_upstream',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-cli/tests/move_unit_tests/test_extension_upstream/sources',
																		children: []
																	}
																]
															},
															{
																name: 'test_filtering',
																path: 'external-crates/move/crates/move-cli/tests/move_unit_tests/test_filtering',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-cli/tests/move_unit_tests/test_filtering/sources',
																		children: []
																	}
																]
															},
															{
																name: 'test_mode_unpublishable',
																path: 'external-crates/move/crates/move-cli/tests/move_unit_tests/test_mode_unpublishable',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-cli/tests/move_unit_tests/test_mode_unpublishable/sources',
																		children: []
																	}
																]
															}
														]
													},
													{
														name: 'sandbox_tests',
														path: 'external-crates/move/crates/move-cli/tests/sandbox_tests',
														children: [
															{
																name: 'clever_errors',
																path: 'external-crates/move/crates/move-cli/tests/sandbox_tests/clever_errors',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-cli/tests/sandbox_tests/clever_errors/sources',
																		children: []
																	},
																	{
																		name: 'tests',
																		path: 'external-crates/move/crates/move-cli/tests/sandbox_tests/clever_errors/tests',
																		children: []
																	}
																]
															},
															{
																name: 'explain_arithmetic_failure',
																path: 'external-crates/move/crates/move-cli/tests/sandbox_tests/explain_arithmetic_failure',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-cli/tests/sandbox_tests/explain_arithmetic_failure/sources',
																		children: []
																	}
																]
															},
															{
																name: 'explain_stdlib_abort',
																path: 'external-crates/move/crates/move-cli/tests/sandbox_tests/explain_stdlib_abort',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-cli/tests/sandbox_tests/explain_stdlib_abort/sources',
																		children: []
																	}
																]
															},
															{
																name: 'explain_user_module_abort',
																path: 'external-crates/move/crates/move-cli/tests/sandbox_tests/explain_user_module_abort',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-cli/tests/sandbox_tests/explain_user_module_abort/sources',
																		children: []
																	}
																]
															},
															{
																name: 'gas_metering',
																path: 'external-crates/move/crates/move-cli/tests/sandbox_tests/gas_metering',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-cli/tests/sandbox_tests/gas_metering/sources',
																		children: []
																	}
																]
															},
															{
																name: 'generate_struct_layout',
																path: 'external-crates/move/crates/move-cli/tests/sandbox_tests/generate_struct_layout',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-cli/tests/sandbox_tests/generate_struct_layout/sources',
																		children: []
																	}
																]
															},
															{
																name: 'module_disassemble',
																path: 'external-crates/move/crates/move-cli/tests/sandbox_tests/module_disassemble',
																children: [
																	{
																		name: 'deps1',
																		path: 'external-crates/move/crates/move-cli/tests/sandbox_tests/module_disassemble/deps1',
																		children: [
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/sandbox_tests/module_disassemble/deps1/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'deps2',
																		path: 'external-crates/move/crates/move-cli/tests/sandbox_tests/module_disassemble/deps2',
																		children: [
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/sandbox_tests/module_disassemble/deps2/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-cli/tests/sandbox_tests/module_disassemble/sources',
																		children: []
																	}
																]
															},
															{
																name: 'module_publish_view',
																path: 'external-crates/move/crates/move-cli/tests/sandbox_tests/module_publish_view',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-cli/tests/sandbox_tests/module_publish_view/sources',
																		children: []
																	}
																]
															},
															{
																name: 'named_address_conflicts_in_error',
																path: 'external-crates/move/crates/move-cli/tests/sandbox_tests/named_address_conflicts_in_error',
																children: [
																	{
																		name: 'dep',
																		path: 'external-crates/move/crates/move-cli/tests/sandbox_tests/named_address_conflicts_in_error/dep',
																		children: [
																			{
																				name: 'sources',
																				path: 'external-crates/move/crates/move-cli/tests/sandbox_tests/named_address_conflicts_in_error/dep/sources',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-cli/tests/sandbox_tests/named_address_conflicts_in_error/sources',
																		children: []
																	}
																]
															},
															{
																name: 'print_stack_trace',
																path: 'external-crates/move/crates/move-cli/tests/sandbox_tests/print_stack_trace',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-cli/tests/sandbox_tests/print_stack_trace/sources',
																		children: []
																	}
																]
															},
															{
																name: 'print_values',
																path: 'external-crates/move/crates/move-cli/tests/sandbox_tests/print_values',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-cli/tests/sandbox_tests/print_values/sources',
																		children: []
																	}
																]
															},
															{
																name: 'publish_then_run',
																path: 'external-crates/move/crates/move-cli/tests/sandbox_tests/publish_then_run',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-cli/tests/sandbox_tests/publish_then_run/sources',
																		children: []
																	}
																]
															},
															{
																name: 'random_test_flag_correctness',
																path: 'external-crates/move/crates/move-cli/tests/sandbox_tests/random_test_flag_correctness',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-cli/tests/sandbox_tests/random_test_flag_correctness/sources',
																		children: []
																	}
																]
															},
															{
																name: 'unit_test_named_address_resolution',
																path: 'external-crates/move/crates/move-cli/tests/sandbox_tests/unit_test_named_address_resolution',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-cli/tests/sandbox_tests/unit_test_named_address_resolution/sources',
																		children: []
																	},
																	{
																		name: 'tests',
																		path: 'external-crates/move/crates/move-cli/tests/sandbox_tests/unit_test_named_address_resolution/tests',
																		children: []
																	}
																]
															},
															{
																name: 'use_named_address',
																path: 'external-crates/move/crates/move-cli/tests/sandbox_tests/use_named_address',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-cli/tests/sandbox_tests/use_named_address/sources',
																		children: []
																	}
																]
															},
															{
																name: 'verify_native_functions_in_multi_module_publish',
																path: 'external-crates/move/crates/move-cli/tests/sandbox_tests/verify_native_functions_in_multi_module_publish',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-cli/tests/sandbox_tests/verify_native_functions_in_multi_module_publish/sources',
																		children: []
																	}
																]
															},
															{
																name: 'verify_native_functions_in_publish',
																path: 'external-crates/move/crates/move-cli/tests/sandbox_tests/verify_native_functions_in_publish',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-cli/tests/sandbox_tests/verify_native_functions_in_publish/sources',
																		children: []
																	}
																]
															}
														]
													},
													{
														name: 'tracing_tests',
														path: 'external-crates/move/crates/move-cli/tests/tracing_tests',
														children: [
															{
																name: 'package_basics',
																path: 'external-crates/move/crates/move-cli/tests/tracing_tests/package_basics',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-cli/tests/tracing_tests/package_basics/sources',
																		children: []
																	},
																	{
																		name: 'tests',
																		path: 'external-crates/move/crates/move-cli/tests/tracing_tests/package_basics/tests',
																		children: []
																	}
																]
															},
															{
																name: 'tracing-unit-tests',
																path: 'external-crates/move/crates/move-cli/tests/tracing_tests/tracing-unit-tests',
																children: [
																	{
																		name: 'gas_profiles',
																		path: 'external-crates/move/crates/move-cli/tests/tracing_tests/tracing-unit-tests/gas_profiles',
																		children: []
																	},
																	{
																		name: 'saved_function_only_traces',
																		path: 'external-crates/move/crates/move-cli/tests/tracing_tests/tracing-unit-tests/saved_function_only_traces',
																		children: []
																	},
																	{
																		name: 'saved_instruction_only_traces',
																		path: 'external-crates/move/crates/move-cli/tests/tracing_tests/tracing-unit-tests/saved_instruction_only_traces',
																		children: []
																	},
																	{
																		name: 'saved_traces',
																		path: 'external-crates/move/crates/move-cli/tests/tracing_tests/tracing-unit-tests/saved_traces',
																		children: []
																	},
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-cli/tests/tracing_tests/tracing-unit-tests/sources',
																		children: []
																	}
																]
															}
														]
													},
													{
														name: 'upload_tests',
														path: 'external-crates/move/crates/move-cli/tests/upload_tests',
														children: [
															{
																name: 'no_git_remote_package',
																path: 'external-crates/move/crates/move-cli/tests/upload_tests/no_git_remote_package',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-cli/tests/upload_tests/no_git_remote_package/sources',
																		children: []
																	}
																]
															},
															{
																name: 'valid_package1',
																path: 'external-crates/move/crates/move-cli/tests/upload_tests/valid_package1',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-cli/tests/upload_tests/valid_package1/sources',
																		children: []
																	}
																]
															},
															{
																name: 'valid_package2',
																path: 'external-crates/move/crates/move-cli/tests/upload_tests/valid_package2',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-cli/tests/upload_tests/valid_package2/sources',
																		children: []
																	}
																]
															},
															{
																name: 'valid_package3',
																path: 'external-crates/move/crates/move-cli/tests/upload_tests/valid_package3',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-cli/tests/upload_tests/valid_package3/sources',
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
										name: 'move-command-line-common',
										path: 'external-crates/move/crates/move-command-line-common',
										crateNames: ['move-command-line-common'],
										children: [
											{
												name: 'src',
												path: 'external-crates/move/crates/move-command-line-common/src',
												children: []
											}
										]
									},
									{
										name: 'move-compiler',
										path: 'external-crates/move/crates/move-compiler',
										crateNames: ['move-compiler', 'move_check_testsuite'],
										children: [
											{
												name: 'src',
												path: 'external-crates/move/crates/move-compiler/src',
												children: [
													{
														name: 'bin',
														path: 'external-crates/move/crates/move-compiler/src/bin',
														children: []
													},
													{
														name: 'cfgir',
														path: 'external-crates/move/crates/move-compiler/src/cfgir',
														children: [
															{
																name: 'borrows',
																path: 'external-crates/move/crates/move-compiler/src/cfgir/borrows',
																children: []
															},
															{
																name: 'constants',
																path: 'external-crates/move/crates/move-compiler/src/cfgir/constants',
																children: []
															},
															{
																name: 'liveness',
																path: 'external-crates/move/crates/move-compiler/src/cfgir/liveness',
																children: []
															},
															{
																name: 'locals',
																path: 'external-crates/move/crates/move-compiler/src/cfgir/locals',
																children: []
															},
															{
																name: 'optimize',
																path: 'external-crates/move/crates/move-compiler/src/cfgir/optimize',
																children: []
															}
														]
													},
													{
														name: 'command_line',
														path: 'external-crates/move/crates/move-compiler/src/command_line',
														children: []
													},
													{
														name: 'diagnostics',
														path: 'external-crates/move/crates/move-compiler/src/diagnostics',
														children: []
													},
													{
														name: 'editions',
														path: 'external-crates/move/crates/move-compiler/src/editions',
														children: []
													},
													{
														name: 'expansion',
														path: 'external-crates/move/crates/move-compiler/src/expansion',
														children: []
													},
													{
														name: 'hlir',
														path: 'external-crates/move/crates/move-compiler/src/hlir',
														children: []
													},
													{
														name: 'linters',
														path: 'external-crates/move/crates/move-compiler/src/linters',
														children: [
															{
																name: 'utils',
																path: 'external-crates/move/crates/move-compiler/src/linters/utils',
																children: []
															}
														]
													},
													{
														name: 'naming',
														path: 'external-crates/move/crates/move-compiler/src/naming',
														children: []
													},
													{
														name: 'parser',
														path: 'external-crates/move/crates/move-compiler/src/parser',
														children: []
													},
													{
														name: 'shared',
														path: 'external-crates/move/crates/move-compiler/src/shared',
														children: []
													},
													{
														name: 'sui_mode',
														path: 'external-crates/move/crates/move-compiler/src/sui_mode',
														children: [
															{
																name: 'linters',
																path: 'external-crates/move/crates/move-compiler/src/sui_mode/linters',
																children: []
															}
														]
													},
													{
														name: 'to_bytecode',
														path: 'external-crates/move/crates/move-compiler/src/to_bytecode',
														children: [
															{
																name: 'optimize',
																path: 'external-crates/move/crates/move-compiler/src/to_bytecode/optimize',
																children: []
															}
														]
													},
													{
														name: 'typing',
														path: 'external-crates/move/crates/move-compiler/src/typing',
														children: []
													},
													{
														name: 'unit_test',
														path: 'external-crates/move/crates/move-compiler/src/unit_test',
														children: []
													}
												]
											},
											{
												name: 'tests',
												path: 'external-crates/move/crates/move-compiler/tests',
												children: [
													{
														name: 'linter',
														path: 'external-crates/move/crates/move-compiler/tests/linter',
														children: [
															{
																name: 'move_2024',
																path: 'external-crates/move/crates/move-compiler/tests/linter/move_2024',
																children: []
															}
														]
													},
													{
														name: 'move_2024',
														path: 'external-crates/move/crates/move-compiler/tests/move_2024',
														children: [
															{
																name: 'borrows',
																path: 'external-crates/move/crates/move-compiler/tests/move_2024/borrows',
																children: []
															},
															{
																name: 'cfgir',
																path: 'external-crates/move/crates/move-compiler/tests/move_2024/cfgir',
																children: []
															},
															{
																name: 'constants',
																path: 'external-crates/move/crates/move-compiler/tests/move_2024/constants',
																children: []
															},
															{
																name: 'expansion',
																path: 'external-crates/move/crates/move-compiler/tests/move_2024/expansion',
																children: [
																	{
																		name: 'expansion',
																		path: 'external-crates/move/crates/move-compiler/tests/move_2024/expansion/expansion',
																		children: []
																	}
																]
															},
															{
																name: 'extensions',
																path: 'external-crates/move/crates/move-compiler/tests/move_2024/extensions',
																children: []
															},
															{
																name: 'folding',
																path: 'external-crates/move/crates/move-compiler/tests/move_2024/folding',
																children: []
															},
															{
																name: 'hlir',
																path: 'external-crates/move/crates/move-compiler/tests/move_2024/hlir',
																children: []
															},
															{
																name: 'ide_mode',
																path: 'external-crates/move/crates/move-compiler/tests/move_2024/ide_mode',
																children: []
															},
															{
																name: 'matching',
																path: 'external-crates/move/crates/move-compiler/tests/move_2024/matching',
																children: []
															},
															{
																name: 'migration',
																path: 'external-crates/move/crates/move-compiler/tests/move_2024/migration',
																children: []
															},
															{
																name: 'naming',
																path: 'external-crates/move/crates/move-compiler/tests/move_2024/naming',
																children: []
															},
															{
																name: 'old_spec',
																path: 'external-crates/move/crates/move-compiler/tests/move_2024/old_spec',
																children: []
															},
															{
																name: 'parser',
																path: 'external-crates/move/crates/move-compiler/tests/move_2024/parser',
																children: []
															},
															{
																name: 'parsing',
																path: 'external-crates/move/crates/move-compiler/tests/move_2024/parsing',
																children: []
															},
															{
																name: 'suggestions',
																path: 'external-crates/move/crates/move-compiler/tests/move_2024/suggestions',
																children: []
															},
															{
																name: 'sui_mode',
																path: 'external-crates/move/crates/move-compiler/tests/move_2024/sui_mode',
																children: []
															},
															{
																name: 'to_bytecode',
																path: 'external-crates/move/crates/move-compiler/tests/move_2024/to_bytecode',
																children: []
															},
															{
																name: 'typing',
																path: 'external-crates/move/crates/move-compiler/tests/move_2024/typing',
																children: []
															},
															{
																name: 'unit_test',
																path: 'external-crates/move/crates/move-compiler/tests/move_2024/unit_test',
																children: []
															},
															{
																name: 'warning_suppression',
																path: 'external-crates/move/crates/move-compiler/tests/move_2024/warning_suppression',
																children: []
															}
														]
													},
													{
														name: 'move_check',
														path: 'external-crates/move/crates/move-compiler/tests/move_check',
														children: [
															{
																name: 'borrows',
																path: 'external-crates/move/crates/move-compiler/tests/move_check/borrows',
																children: []
															},
															{
																name: 'control_flow',
																path: 'external-crates/move/crates/move-compiler/tests/move_check/control_flow',
																children: []
															},
															{
																name: 'dependencies',
																path: 'external-crates/move/crates/move-compiler/tests/move_check/dependencies',
																children: []
															},
															{
																name: 'deprecated',
																path: 'external-crates/move/crates/move-compiler/tests/move_check/deprecated',
																children: []
															},
															{
																name: 'expansion',
																path: 'external-crates/move/crates/move-compiler/tests/move_check/expansion',
																children: []
															},
															{
																name: 'feature_gate',
																path: 'external-crates/move/crates/move-compiler/tests/move_check/feature_gate',
																children: []
															},
															{
																name: 'folding',
																path: 'external-crates/move/crates/move-compiler/tests/move_check/folding',
																children: []
															},
															{
																name: 'ide_mode',
																path: 'external-crates/move/crates/move-compiler/tests/move_check/ide_mode',
																children: []
															},
															{
																name: 'liveness',
																path: 'external-crates/move/crates/move-compiler/tests/move_check/liveness',
																children: []
															},
															{
																name: 'locals',
																path: 'external-crates/move/crates/move-compiler/tests/move_check/locals',
																children: []
															},
															{
																name: 'move_2024',
																path: 'external-crates/move/crates/move-compiler/tests/move_check/move_2024',
																children: [
																	{
																		name: 'ide_mode',
																		path: 'external-crates/move/crates/move-compiler/tests/move_check/move_2024/ide_mode',
																		children: []
																	}
																]
															},
															{
																name: 'naming',
																path: 'external-crates/move/crates/move-compiler/tests/move_check/naming',
																children: []
															},
															{
																name: 'parser',
																path: 'external-crates/move/crates/move-compiler/tests/move_check/parser',
																children: []
															},
															{
																name: 'to_bytecode',
																path: 'external-crates/move/crates/move-compiler/tests/move_check/to_bytecode',
																children: []
															},
															{
																name: 'translated_ir_tests',
																path: 'external-crates/move/crates/move-compiler/tests/move_check/translated_ir_tests',
																children: [
																	{
																		name: 'move',
																		path: 'external-crates/move/crates/move-compiler/tests/move_check/translated_ir_tests/move',
																		children: [
																			{
																				name: 'borrow_tests',
																				path: 'external-crates/move/crates/move-compiler/tests/move_check/translated_ir_tests/move/borrow_tests',
																				children: []
																			},
																			{
																				name: 'commands',
																				path: 'external-crates/move/crates/move-compiler/tests/move_check/translated_ir_tests/move/commands',
																				children: []
																			},
																			{
																				name: 'generics',
																				path: 'external-crates/move/crates/move-compiler/tests/move_check/translated_ir_tests/move/generics',
																				children: [
																					{
																						name: 'instantiation_loops',
																						path: 'external-crates/move/crates/move-compiler/tests/move_check/translated_ir_tests/move/generics/instantiation_loops',
																						children: []
																					}
																				]
																			},
																			{
																				name: 'operators',
																				path: 'external-crates/move/crates/move-compiler/tests/move_check/translated_ir_tests/move/operators',
																				children: []
																			},
																			{
																				name: 'signer',
																				path: 'external-crates/move/crates/move-compiler/tests/move_check/translated_ir_tests/move/signer',
																				children: []
																			}
																		]
																	}
																]
															},
															{
																name: 'typing',
																path: 'external-crates/move/crates/move-compiler/tests/move_check/typing',
																children: []
															},
															{
																name: 'unit_test',
																path: 'external-crates/move/crates/move-compiler/tests/move_check/unit_test',
																children: []
															},
															{
																name: 'verification',
																path: 'external-crates/move/crates/move-compiler/tests/move_check/verification',
																children: []
															},
															{
																name: 'warning_suppression',
																path: 'external-crates/move/crates/move-compiler/tests/move_check/warning_suppression',
																children: []
															}
														]
													},
													{
														name: 'sui_mode',
														path: 'external-crates/move/crates/move-compiler/tests/sui_mode',
														children: [
															{
																name: 'entry_points',
																path: 'external-crates/move/crates/move-compiler/tests/sui_mode/entry_points',
																children: []
															},
															{
																name: 'init',
																path: 'external-crates/move/crates/move-compiler/tests/sui_mode/init',
																children: []
															},
															{
																name: 'linter',
																path: 'external-crates/move/crates/move-compiler/tests/sui_mode/linter',
																children: []
															},
															{
																name: 'move_2024',
																path: 'external-crates/move/crates/move-compiler/tests/sui_mode/move_2024',
																children: [
																	{
																		name: 'constants',
																		path: 'external-crates/move/crates/move-compiler/tests/sui_mode/move_2024/constants',
																		children: []
																	},
																	{
																		name: 'expansion',
																		path: 'external-crates/move/crates/move-compiler/tests/sui_mode/move_2024/expansion',
																		children: []
																	},
																	{
																		name: 'typing',
																		path: 'external-crates/move/crates/move-compiler/tests/sui_mode/move_2024/typing',
																		children: []
																	}
																]
															},
															{
																name: 'one_time_witness',
																path: 'external-crates/move/crates/move-compiler/tests/sui_mode/one_time_witness',
																children: []
															},
															{
																name: 'private_generics',
																path: 'external-crates/move/crates/move-compiler/tests/sui_mode/private_generics',
																children: []
															},
															{
																name: 'struct_with_key',
																path: 'external-crates/move/crates/move-compiler/tests/sui_mode/struct_with_key',
																children: []
															}
														]
													}
												]
											}
										]
									},
									{
										name: 'move-compiler-transactional-tests',
										path: 'external-crates/move/crates/move-compiler-transactional-tests',
										crateNames: ['move-compiler-transactional-tests', 'tests'],
										children: [
											{
												name: 'src',
												path: 'external-crates/move/crates/move-compiler-transactional-tests/src',
												children: []
											},
											{
												name: 'tests',
												path: 'external-crates/move/crates/move-compiler-transactional-tests/tests',
												children: [
													{
														name: 'constants',
														path: 'external-crates/move/crates/move-compiler-transactional-tests/tests/constants',
														children: []
													},
													{
														name: 'control_flow',
														path: 'external-crates/move/crates/move-compiler-transactional-tests/tests/control_flow',
														children: []
													},
													{
														name: 'dependencies',
														path: 'external-crates/move/crates/move-compiler-transactional-tests/tests/dependencies',
														children: []
													},
													{
														name: 'evaluation_order',
														path: 'external-crates/move/crates/move-compiler-transactional-tests/tests/evaluation_order',
														children: []
													},
													{
														name: 'functions',
														path: 'external-crates/move/crates/move-compiler-transactional-tests/tests/functions',
														children: []
													},
													{
														name: 'macros',
														path: 'external-crates/move/crates/move-compiler-transactional-tests/tests/macros',
														children: []
													},
													{
														name: 'matching',
														path: 'external-crates/move/crates/move-compiler-transactional-tests/tests/matching',
														children: []
													},
													{
														name: 'operators',
														path: 'external-crates/move/crates/move-compiler-transactional-tests/tests/operators',
														children: []
													},
													{
														name: 'parser',
														path: 'external-crates/move/crates/move-compiler-transactional-tests/tests/parser',
														children: []
													},
													{
														name: 'syntax',
														path: 'external-crates/move/crates/move-compiler-transactional-tests/tests/syntax',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'move-core-types',
										path: 'external-crates/move/crates/move-core-types',
										crateNames: ['move-core-types'],
										children: [
											{
												name: 'src',
												path: 'external-crates/move/crates/move-core-types/src',
												children: [
													{
														name: 'compressed',
														path: 'external-crates/move/crates/move-core-types/src/compressed',
														children: [
															{
																name: 'annotated',
																path: 'external-crates/move/crates/move-core-types/src/compressed/annotated',
																children: []
															},
															{
																name: 'runtime',
																path: 'external-crates/move/crates/move-core-types/src/compressed/runtime',
																children: []
															}
														]
													},
													{
														name: 'parsing',
														path: 'external-crates/move/crates/move-core-types/src/parsing',
														children: []
													},
													{
														name: 'unit_tests',
														path: 'external-crates/move/crates/move-core-types/src/unit_tests',
														children: [
															{
																name: 'snapshots',
																path: 'external-crates/move/crates/move-core-types/src/unit_tests/snapshots',
																children: []
															},
															{
																name: 'staged_enum_variant_order',
																path: 'external-crates/move/crates/move-core-types/src/unit_tests/staged_enum_variant_order',
																children: []
															}
														]
													}
												]
											}
										]
									},
									{
										name: 'move-coverage',
										path: 'external-crates/move/crates/move-coverage',
										crateNames: ['move-coverage'],
										children: [
											{
												name: 'src',
												path: 'external-crates/move/crates/move-coverage/src',
												children: [
													{
														name: 'bin',
														path: 'external-crates/move/crates/move-coverage/src/bin',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'move-decompiler',
										path: 'external-crates/move/crates/move-decompiler',
										crateNames: ['move-decompiler', 'tests'],
										children: [
											{
												name: 'src',
												path: 'external-crates/move/crates/move-decompiler/src',
												children: [
													{
														name: 'ast',
														path: 'external-crates/move/crates/move-decompiler/src/ast',
														children: []
													},
													{
														name: 'refinement',
														path: 'external-crates/move/crates/move-decompiler/src/refinement',
														children: []
													},
													{
														name: 'structuring',
														path: 'external-crates/move/crates/move-decompiler/src/structuring',
														children: []
													}
												]
											},
											{
												name: 'tests',
												path: 'external-crates/move/crates/move-decompiler/tests',
												children: [
													{
														name: 'bytecode',
														path: 'external-crates/move/crates/move-decompiler/tests/bytecode',
														children: []
													},
													{
														name: 'move',
														path: 'external-crates/move/crates/move-decompiler/tests/move',
														children: [
															{
																name: 'basic',
																path: 'external-crates/move/crates/move-decompiler/tests/move/basic',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-decompiler/tests/move/basic/sources',
																		children: []
																	}
																]
															},
															{
																name: 'enums',
																path: 'external-crates/move/crates/move-decompiler/tests/move/enums',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-decompiler/tests/move/enums/sources',
																		children: []
																	}
																]
															},
															{
																name: 'loops',
																path: 'external-crates/move/crates/move-decompiler/tests/move/loops',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-decompiler/tests/move/loops/sources',
																		children: []
																	}
																]
															},
															{
																name: 'misc',
																path: 'external-crates/move/crates/move-decompiler/tests/move/misc',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-decompiler/tests/move/misc/sources',
																		children: []
																	}
																]
															},
															{
																name: 'refinements',
																path: 'external-crates/move/crates/move-decompiler/tests/move/refinements',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-decompiler/tests/move/refinements/sources',
																		children: []
																	}
																]
															},
															{
																name: 'staleness',
																path: 'external-crates/move/crates/move-decompiler/tests/move/staleness',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-decompiler/tests/move/staleness/sources',
																		children: []
																	}
																]
															}
														]
													},
													{
														name: 'structuring',
														path: 'external-crates/move/crates/move-decompiler/tests/structuring',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'move-disassembler',
										path: 'external-crates/move/crates/move-disassembler',
										crateNames: ['move-disassembler'],
										children: [
											{
												name: 'src',
												path: 'external-crates/move/crates/move-disassembler/src',
												children: []
											}
										]
									},
									{
										name: 'move-docgen',
										path: 'external-crates/move/crates/move-docgen',
										crateNames: ['move-docgen'],
										children: [
											{
												name: 'src',
												path: 'external-crates/move/crates/move-docgen/src',
												children: []
											}
										]
									},
									{
										name: 'move-docgen-tests',
										path: 'external-crates/move/crates/move-docgen-tests',
										crateNames: ['move-docgen-tests', 'testsuite'],
										children: [
											{
												name: 'src',
												path: 'external-crates/move/crates/move-docgen-tests/src',
												children: []
											},
											{
												name: 'tests',
												path: 'external-crates/move/crates/move-docgen-tests/tests',
												children: [
													{
														name: 'move',
														path: 'external-crates/move/crates/move-docgen-tests/tests/move',
														children: [
															{
																name: 'annotation',
																path: 'external-crates/move/crates/move-docgen-tests/tests/move/annotation',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-docgen-tests/tests/move/annotation/sources',
																		children: []
																	}
																]
															},
															{
																name: 'code_block',
																path: 'external-crates/move/crates/move-docgen-tests/tests/move/code_block',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-docgen-tests/tests/move/code_block/sources',
																		children: []
																	}
																]
															},
															{
																name: 'code_block_indent',
																path: 'external-crates/move/crates/move-docgen-tests/tests/move/code_block_indent',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-docgen-tests/tests/move/code_block_indent/sources',
																		children: []
																	}
																]
															},
															{
																name: 'const_string',
																path: 'external-crates/move/crates/move-docgen-tests/tests/move/const_string',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-docgen-tests/tests/move/const_string/sources',
																		children: []
																	}
																]
															},
															{
																name: 'different_visibilities',
																path: 'external-crates/move/crates/move-docgen-tests/tests/move/different_visibilities',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-docgen-tests/tests/move/different_visibilities/sources',
																		children: []
																	}
																]
															},
															{
																name: 'enums',
																path: 'external-crates/move/crates/move-docgen-tests/tests/move/enums',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-docgen-tests/tests/move/enums/sources',
																		children: []
																	}
																]
															},
															{
																name: 'nested_lists',
																path: 'external-crates/move/crates/move-docgen-tests/tests/move/nested_lists',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-docgen-tests/tests/move/nested_lists/sources',
																		children: []
																	}
																]
															},
															{
																name: 'root_template',
																path: 'external-crates/move/crates/move-docgen-tests/tests/move/root_template',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-docgen-tests/tests/move/root_template/sources',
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
										name: 'move-ir-compiler',
										path: 'external-crates/move/crates/move-ir-compiler',
										crateNames: ['move-ir-compiler'],
										children: [
											{
												name: 'src',
												path: 'external-crates/move/crates/move-ir-compiler/src',
												children: [
													{
														name: 'unit_tests',
														path: 'external-crates/move/crates/move-ir-compiler/src/unit_tests',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'move-ir-compiler-transactional-tests',
										path: 'external-crates/move/crates/move-ir-compiler-transactional-tests',
										crateNames: ['move-ir-compiler-transactional-tests', 'tests'],
										children: [
											{
												name: 'tests',
												path: 'external-crates/move/crates/move-ir-compiler-transactional-tests/tests',
												children: [
													{
														name: 'bytecode-generation',
														path: 'external-crates/move/crates/move-ir-compiler-transactional-tests/tests/bytecode-generation',
														children: [
															{
																name: 'declarations',
																path: 'external-crates/move/crates/move-ir-compiler-transactional-tests/tests/bytecode-generation/declarations',
																children: []
															},
															{
																name: 'expressions',
																path: 'external-crates/move/crates/move-ir-compiler-transactional-tests/tests/bytecode-generation/expressions',
																children: [
																	{
																		name: 'builtins',
																		path: 'external-crates/move/crates/move-ir-compiler-transactional-tests/tests/bytecode-generation/expressions/builtins',
																		children: []
																	}
																]
															},
															{
																name: 'statements',
																path: 'external-crates/move/crates/move-ir-compiler-transactional-tests/tests/bytecode-generation/statements',
																children: []
															},
															{
																name: 'types',
																path: 'external-crates/move/crates/move-ir-compiler-transactional-tests/tests/bytecode-generation/types',
																children: []
															}
														]
													},
													{
														name: 'parsing',
														path: 'external-crates/move/crates/move-ir-compiler-transactional-tests/tests/parsing',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'move-ir-to-bytecode',
										path: 'external-crates/move/crates/move-ir-to-bytecode',
										crateNames: ['move-ir-to-bytecode'],
										children: [
											{
												name: 'src',
												path: 'external-crates/move/crates/move-ir-to-bytecode/src',
												children: []
											}
										]
									},
									{
										name: 'move-ir-to-bytecode-syntax',
										path: 'external-crates/move/crates/move-ir-to-bytecode-syntax',
										crateNames: ['move-ir-to-bytecode-syntax'],
										children: [
											{
												name: 'src',
												path: 'external-crates/move/crates/move-ir-to-bytecode-syntax/src',
												children: []
											}
										]
									},
									{
										name: 'move-ir-types',
										path: 'external-crates/move/crates/move-ir-types',
										crateNames: ['move-ir-types'],
										children: [
											{
												name: 'src',
												path: 'external-crates/move/crates/move-ir-types/src',
												children: []
											}
										]
									},
									{
										name: 'move-model-2',
										path: 'external-crates/move/crates/move-model-2',
										crateNames: ['move-model-2'],
										children: [
											{
												name: 'src',
												path: 'external-crates/move/crates/move-model-2/src',
												children: []
											}
										]
									},
									{
										name: 'move-package',
										path: 'external-crates/move/crates/move-package',
										crateNames: ['move-package', 'mock-resolver', 'mock-resolver-2'],
										children: [
											{
												name: 'design',
												path: 'external-crates/move/crates/move-package/design',
												children: []
											},
											{
												name: 'src',
												path: 'external-crates/move/crates/move-package/src',
												children: [
													{
														name: 'cli',
														path: 'external-crates/move/crates/move-package/src/cli',
														children: []
													},
													{
														name: 'compatibility',
														path: 'external-crates/move/crates/move-package/src/compatibility',
														children: []
													},
													{
														name: 'dependency',
														path: 'external-crates/move/crates/move-package/src/dependency',
														children: []
													},
													{
														name: 'errors',
														path: 'external-crates/move/crates/move-package/src/errors',
														children: []
													},
													{
														name: 'flavor',
														path: 'external-crates/move/crates/move-package/src/flavor',
														children: []
													},
													{
														name: 'git',
														path: 'external-crates/move/crates/move-package/src/git',
														children: []
													},
													{
														name: 'graph',
														path: 'external-crates/move/crates/move-package/src/graph',
														children: []
													},
													{
														name: 'mocks',
														path: 'external-crates/move/crates/move-package/src/mocks',
														children: []
													},
													{
														name: 'package',
														path: 'external-crates/move/crates/move-package/src/package',
														children: [
															{
																name: 'snapshots',
																path: 'external-crates/move/crates/move-package/src/package/snapshots',
																children: []
															}
														]
													},
													{
														name: 'schema',
														path: 'external-crates/move/crates/move-package/src/schema',
														children: []
													},
													{
														name: 'test_utils',
														path: 'external-crates/move/crates/move-package/src/test_utils',
														children: []
													}
												]
											},
											{
												name: 'tests',
												path: 'external-crates/move/crates/move-package/tests',
												children: [
													{
														name: 'compatibility',
														path: 'external-crates/move/crates/move-package/tests/compatibility',
														children: [
															{
																name: 'compatibility_a',
																path: 'external-crates/move/crates/move-package/tests/compatibility/compatibility_a',
																children: []
															},
															{
																name: 'compatibility_b',
																path: 'external-crates/move/crates/move-package/tests/compatibility/compatibility_b',
																children: []
															},
															{
																name: 'compatibility_c',
																path: 'external-crates/move/crates/move-package/tests/compatibility/compatibility_c',
																children: []
															},
															{
																name: 'compatibility_modern_with_legacy',
																path: 'external-crates/move/crates/move-package/tests/compatibility/compatibility_modern_with_legacy',
																children: []
															},
															{
																name: 'compatibility_not_zero',
																path: 'external-crates/move/crates/move-package/tests/compatibility/compatibility_not_zero',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-package/tests/compatibility/compatibility_not_zero/sources',
																		children: []
																	}
																]
															}
														]
													},
													{
														name: 'data',
														path: 'external-crates/move/crates/move-package/tests/data',
														children: [
															{
																name: 'basic_move_project',
																path: 'external-crates/move/crates/move-package/tests/data/basic_move_project',
																children: [
																	{
																		name: 'graph',
																		path: 'external-crates/move/crates/move-package/tests/data/basic_move_project/graph',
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
										name: 'move-package-compilation',
										path: 'external-crates/move/crates/move-package-compilation',
										crateNames: ['move-package-compilation'],
										children: [
											{
												name: 'src',
												path: 'external-crates/move/crates/move-package-compilation/src',
												children: []
											},
											{
												name: 'tests',
												path: 'external-crates/move/crates/move-package-compilation/tests',
												children: []
											}
										]
									},
									{
										name: 'move-proc-macros',
										path: 'external-crates/move/crates/move-proc-macros',
										crateNames: ['move-proc-macros'],
										children: [
											{
												name: 'src',
												path: 'external-crates/move/crates/move-proc-macros/src',
												children: []
											}
										]
									},
									{
										name: 'move-regex-borrow-graph',
										path: 'external-crates/move/crates/move-regex-borrow-graph',
										crateNames: ['move-regex-borrow-graph', 'borrow_graph_tests'],
										children: [
											{
												name: 'proptest-regressions',
												path: 'external-crates/move/crates/move-regex-borrow-graph/proptest-regressions',
												children: [
													{
														name: 'tests',
														path: 'external-crates/move/crates/move-regex-borrow-graph/proptest-regressions/tests',
														children: []
													}
												]
											},
											{
												name: 'src',
												path: 'external-crates/move/crates/move-regex-borrow-graph/src',
												children: [
													{
														name: 'tests',
														path: 'external-crates/move/crates/move-regex-borrow-graph/src/tests',
														children: []
													}
												]
											},
											{
												name: 'tests',
												path: 'external-crates/move/crates/move-regex-borrow-graph/tests',
												children: [
													{
														name: 'graph',
														path: 'external-crates/move/crates/move-regex-borrow-graph/tests/graph',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'move-stackless-bytecode-2',
										path: 'external-crates/move/crates/move-stackless-bytecode-2',
										crateNames: ['move-stackless-bytecode-2', 'from_source', 'from_compiled'],
										children: [
											{
												name: 'src',
												path: 'external-crates/move/crates/move-stackless-bytecode-2/src',
												children: [
													{
														name: 'optimizations',
														path: 'external-crates/move/crates/move-stackless-bytecode-2/src/optimizations',
														children: []
													}
												]
											},
											{
												name: 'tests',
												path: 'external-crates/move/crates/move-stackless-bytecode-2/tests',
												children: [
													{
														name: 'common',
														path: 'external-crates/move/crates/move-stackless-bytecode-2/tests/common',
														children: []
													},
													{
														name: 'move',
														path: 'external-crates/move/crates/move-stackless-bytecode-2/tests/move',
														children: [
															{
																name: 'basics',
																path: 'external-crates/move/crates/move-stackless-bytecode-2/tests/move/basics',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-stackless-bytecode-2/tests/move/basics/sources',
																		children: []
																	}
																]
															},
															{
																name: 'binary_ops',
																path: 'external-crates/move/crates/move-stackless-bytecode-2/tests/move/binary_ops',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-stackless-bytecode-2/tests/move/binary_ops/sources',
																		children: []
																	}
																]
															},
															{
																name: 'bit_ops',
																path: 'external-crates/move/crates/move-stackless-bytecode-2/tests/move/bit_ops',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-stackless-bytecode-2/tests/move/bit_ops/sources',
																		children: []
																	}
																]
															},
															{
																name: 'branch',
																path: 'external-crates/move/crates/move-stackless-bytecode-2/tests/move/branch',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-stackless-bytecode-2/tests/move/branch/sources',
																		children: []
																	}
																]
															},
															{
																name: 'constants',
																path: 'external-crates/move/crates/move-stackless-bytecode-2/tests/move/constants',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-stackless-bytecode-2/tests/move/constants/sources',
																		children: []
																	}
																]
															},
															{
																name: 'counter',
																path: 'external-crates/move/crates/move-stackless-bytecode-2/tests/move/counter',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-stackless-bytecode-2/tests/move/counter/sources',
																		children: []
																	}
																]
															},
															{
																name: 'enums',
																path: 'external-crates/move/crates/move-stackless-bytecode-2/tests/move/enums',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-stackless-bytecode-2/tests/move/enums/sources',
																		children: []
																	},
																	{
																		name: 'tests',
																		path: 'external-crates/move/crates/move-stackless-bytecode-2/tests/move/enums/tests',
																		children: []
																	}
																]
															},
															{
																name: 'structs',
																path: 'external-crates/move/crates/move-stackless-bytecode-2/tests/move/structs',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-stackless-bytecode-2/tests/move/structs/sources',
																		children: []
																	},
																	{
																		name: 'tests',
																		path: 'external-crates/move/crates/move-stackless-bytecode-2/tests/move/structs/tests',
																		children: []
																	}
																]
															},
															{
																name: 'sui_move_2024',
																path: 'external-crates/move/crates/move-stackless-bytecode-2/tests/move/sui_move_2024',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-stackless-bytecode-2/tests/move/sui_move_2024/sources',
																		children: []
																	}
																]
															},
															{
																name: 'vector',
																path: 'external-crates/move/crates/move-stackless-bytecode-2/tests/move/vector',
																children: [
																	{
																		name: 'sources',
																		path: 'external-crates/move/crates/move-stackless-bytecode-2/tests/move/vector/sources',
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
										name: 'move-stdlib',
										path: 'external-crates/move/crates/move-stdlib',
										crateNames: ['move-stdlib'],
										children: [
											{
												name: 'doc_templates',
												path: 'external-crates/move/crates/move-stdlib/doc_templates',
												children: []
											},
											{
												name: 'docs',
												path: 'external-crates/move/crates/move-stdlib/docs',
												children: [
													{
														name: 'std',
														path: 'external-crates/move/crates/move-stdlib/docs/std',
														children: []
													}
												]
											},
											{
												name: 'sources',
												path: 'external-crates/move/crates/move-stdlib/sources',
												children: []
											},
											{
												name: 'src',
												path: 'external-crates/move/crates/move-stdlib/src',
												children: []
											},
											{
												name: 'tests',
												path: 'external-crates/move/crates/move-stdlib/tests',
												children: []
											}
										]
									},
									{
										name: 'move-symbol-pool',
										path: 'external-crates/move/crates/move-symbol-pool',
										crateNames: ['move-symbol-pool'],
										children: [
											{
												name: 'src',
												path: 'external-crates/move/crates/move-symbol-pool/src',
												children: []
											},
											{
												name: 'tests',
												path: 'external-crates/move/crates/move-symbol-pool/tests',
												children: []
											}
										]
									},
									{
										name: 'move-trace-format',
										path: 'external-crates/move/crates/move-trace-format',
										crateNames: ['move-trace-format'],
										children: [
											{
												name: 'src',
												path: 'external-crates/move/crates/move-trace-format/src',
												children: [
													{
														name: 'tracers',
														path: 'external-crates/move/crates/move-trace-format/src/tracers',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'move-transactional-test-runner',
										path: 'external-crates/move/crates/move-transactional-test-runner',
										crateNames: ['move-transactional-test-runner', 'tests'],
										children: [
											{
												name: 'src',
												path: 'external-crates/move/crates/move-transactional-test-runner/src',
												children: []
											},
											{
												name: 'tests',
												path: 'external-crates/move/crates/move-transactional-test-runner/tests',
												children: [
													{
														name: 'vm_test_harness',
														path: 'external-crates/move/crates/move-transactional-test-runner/tests/vm_test_harness',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'move-unit-test',
										path: 'external-crates/move/crates/move-unit-test',
										crateNames: ['move-unit-test', 'move_unit_test_testsuite'],
										children: [
											{
												name: 'src',
												path: 'external-crates/move/crates/move-unit-test/src',
												children: []
											},
											{
												name: 'tests',
												path: 'external-crates/move/crates/move-unit-test/tests',
												children: [
													{
														name: 'sources',
														path: 'external-crates/move/crates/move-unit-test/tests/sources',
														children: []
													},
													{
														name: 'test_sources',
														path: 'external-crates/move/crates/move-unit-test/tests/test_sources',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'move-vm-config',
										path: 'external-crates/move/crates/move-vm-config',
										crateNames: ['move-vm-config'],
										children: [
											{
												name: 'src',
												path: 'external-crates/move/crates/move-vm-config/src',
												children: []
											}
										]
									},
									{
										name: 'move-vm-profiler',
										path: 'external-crates/move/crates/move-vm-profiler',
										crateNames: ['move-vm-profiler'],
										children: [
											{
												name: 'src',
												path: 'external-crates/move/crates/move-vm-profiler/src',
												children: []
											}
										]
									},
									{
										name: 'move-vm-runtime',
										path: 'external-crates/move/crates/move-vm-runtime',
										crateNames: ['move-vm-runtime'],
										children: [
											{
												name: 'src',
												path: 'external-crates/move/crates/move-vm-runtime/src',
												children: [
													{
														name: 'cache',
														path: 'external-crates/move/crates/move-vm-runtime/src/cache',
														children: []
													},
													{
														name: 'dev_utils',
														path: 'external-crates/move/crates/move-vm-runtime/src/dev_utils',
														children: []
													},
													{
														name: 'execution',
														path: 'external-crates/move/crates/move-vm-runtime/src/execution',
														children: [
															{
																name: 'interpreter',
																path: 'external-crates/move/crates/move-vm-runtime/src/execution/interpreter',
																children: []
															},
															{
																name: 'tracing',
																path: 'external-crates/move/crates/move-vm-runtime/src/execution/tracing',
																children: []
															},
															{
																name: 'values',
																path: 'external-crates/move/crates/move-vm-runtime/src/execution/values',
																children: []
															}
														]
													},
													{
														name: 'jit',
														path: 'external-crates/move/crates/move-vm-runtime/src/jit',
														children: [
															{
																name: 'execution',
																path: 'external-crates/move/crates/move-vm-runtime/src/jit/execution',
																children: []
															},
															{
																name: 'optimization',
																path: 'external-crates/move/crates/move-vm-runtime/src/jit/optimization',
																children: []
															}
														]
													},
													{
														name: 'natives',
														path: 'external-crates/move/crates/move-vm-runtime/src/natives',
														children: [
															{
																name: 'move_stdlib',
																path: 'external-crates/move/crates/move-vm-runtime/src/natives/move_stdlib',
																children: []
															}
														]
													},
													{
														name: 'runtime',
														path: 'external-crates/move/crates/move-vm-runtime/src/runtime',
														children: []
													},
													{
														name: 'shared',
														path: 'external-crates/move/crates/move-vm-runtime/src/shared',
														children: []
													},
													{
														name: 'unit_tests',
														path: 'external-crates/move/crates/move-vm-runtime/src/unit_tests',
														children: [
															{
																name: 'move_packages',
																path: 'external-crates/move/crates/move-vm-runtime/src/unit_tests/move_packages',
																children: [
																	{
																		name: 'old',
																		path: 'external-crates/move/crates/move-vm-runtime/src/unit_tests/move_packages/old',
																		children: []
																	}
																]
															},
															{
																name: 'snapshots',
																path: 'external-crates/move/crates/move-vm-runtime/src/unit_tests/snapshots',
																children: []
															}
														]
													},
													{
														name: 'validation',
														path: 'external-crates/move/crates/move-vm-runtime/src/validation',
														children: [
															{
																name: 'deserialization',
																path: 'external-crates/move/crates/move-vm-runtime/src/validation/deserialization',
																children: []
															},
															{
																name: 'verification',
																path: 'external-crates/move/crates/move-vm-runtime/src/validation/verification',
																children: []
															}
														]
													}
												]
											}
										]
									},
									{
										name: 'move-vm-transactional-tests',
										path: 'external-crates/move/crates/move-vm-transactional-tests',
										crateNames: ['move-vm-transactional-tests', 'tests'],
										children: [
											{
												name: 'src',
												path: 'external-crates/move/crates/move-vm-transactional-tests/src',
												children: []
											},
											{
												name: 'tests',
												path: 'external-crates/move/crates/move-vm-transactional-tests/tests',
												children: [
													{
														name: 'builtins',
														path: 'external-crates/move/crates/move-vm-transactional-tests/tests/builtins',
														children: []
													},
													{
														name: 'commands',
														path: 'external-crates/move/crates/move-vm-transactional-tests/tests/commands',
														children: []
													},
													{
														name: 'constants',
														path: 'external-crates/move/crates/move-vm-transactional-tests/tests/constants',
														children: []
													},
													{
														name: 'control_flow',
														path: 'external-crates/move/crates/move-vm-transactional-tests/tests/control_flow',
														children: []
													},
													{
														name: 'entry_points',
														path: 'external-crates/move/crates/move-vm-transactional-tests/tests/entry_points',
														children: []
													},
													{
														name: 'enums',
														path: 'external-crates/move/crates/move-vm-transactional-tests/tests/enums',
														children: [
															{
																name: 'mono',
																path: 'external-crates/move/crates/move-vm-transactional-tests/tests/enums/mono',
																children: []
															},
															{
																name: 'poly',
																path: 'external-crates/move/crates/move-vm-transactional-tests/tests/enums/poly',
																children: []
															}
														]
													},
													{
														name: 'instructions',
														path: 'external-crates/move/crates/move-vm-transactional-tests/tests/instructions',
														children: []
													},
													{
														name: 'module_publishing',
														path: 'external-crates/move/crates/move-vm-transactional-tests/tests/module_publishing',
														children: []
													},
													{
														name: 'native_functions',
														path: 'external-crates/move/crates/move-vm-transactional-tests/tests/native_functions',
														children: []
													},
													{
														name: 'native_structs',
														path: 'external-crates/move/crates/move-vm-transactional-tests/tests/native_structs',
														children: []
													},
													{
														name: 'recursion',
														path: 'external-crates/move/crates/move-vm-transactional-tests/tests/recursion',
														children: []
													},
													{
														name: 'references',
														path: 'external-crates/move/crates/move-vm-transactional-tests/tests/references',
														children: []
													},
													{
														name: 'stack_and_function_calls',
														path: 'external-crates/move/crates/move-vm-transactional-tests/tests/stack_and_function_calls',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'serializer-tests',
										path: 'external-crates/move/crates/serializer-tests',
										crateNames: ['serializer-tests'],
										children: [
											{
												name: 'src',
												path: 'external-crates/move/crates/serializer-tests/src',
												children: []
											},
											{
												name: 'tests',
												path: 'external-crates/move/crates/serializer-tests/tests',
												children: []
											}
										]
									},
									{
										name: 'test-generation',
										path: 'external-crates/move/crates/test-generation',
										crateNames: ['test-generation'],
										children: [
											{
												name: 'src',
												path: 'external-crates/move/crates/test-generation/src',
												children: []
											},
											{
												name: 'tests',
												path: 'external-crates/move/crates/test-generation/tests',
												children: []
											}
										]
									}
								]
							},
							{
								name: 'documentation',
								path: 'external-crates/move/documentation',
								children: [
									{
										name: 'book',
										path: 'external-crates/move/documentation/book',
										children: [
											{
												name: 'src',
												path: 'external-crates/move/documentation/book/src',
												children: [
													{
														name: 'abilities',
														path: 'external-crates/move/documentation/book/src/abilities',
														children: []
													},
													{
														name: 'control-flow',
														path: 'external-crates/move/documentation/book/src/control-flow',
														children: []
													},
													{
														name: 'primitive-types',
														path: 'external-crates/move/documentation/book/src/primitive-types',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'spec',
										path: 'external-crates/move/documentation/spec',
										children: []
									}
								]
							},
							{
								name: 'historical-versions',
								path: 'external-crates/move/historical-versions',
								children: [
									{
										name: 'v0',
										path: 'external-crates/move/historical-versions/v0',
										children: [
											{
												name: 'crates',
												path: 'external-crates/move/historical-versions/v0/crates',
												children: [
													{
														name: 'bytecode-verifier-tests',
														path: 'external-crates/move/historical-versions/v0/crates/bytecode-verifier-tests',
														crateNames: ['bytecode-verifier-tests-v0'],
														children: [
															{
																name: 'src',
																path: 'external-crates/move/historical-versions/v0/crates/bytecode-verifier-tests/src',
																children: [
																	{
																		name: 'support',
																		path: 'external-crates/move/historical-versions/v0/crates/bytecode-verifier-tests/src/support',
																		children: []
																	},
																	{
																		name: 'unit_tests',
																		path: 'external-crates/move/historical-versions/v0/crates/bytecode-verifier-tests/src/unit_tests',
																		children: []
																	}
																]
															},
															{
																name: 'tests',
																path: 'external-crates/move/historical-versions/v0/crates/bytecode-verifier-tests/tests',
																children: [
																	{
																		name: 'binaries',
																		path: 'external-crates/move/historical-versions/v0/crates/bytecode-verifier-tests/tests/binaries',
																		children: []
																	}
																]
															}
														]
													},
													{
														name: 'move-bytecode-verifier',
														path: 'external-crates/move/historical-versions/v0/crates/move-bytecode-verifier',
														crateNames: ['move-bytecode-verifier-v0'],
														children: [
															{
																name: 'src',
																path: 'external-crates/move/historical-versions/v0/crates/move-bytecode-verifier/src',
																children: [
																	{
																		name: 'locals_safety',
																		path: 'external-crates/move/historical-versions/v0/crates/move-bytecode-verifier/src/locals_safety',
																		children: []
																	},
																	{
																		name: 'reference_safety',
																		path: 'external-crates/move/historical-versions/v0/crates/move-bytecode-verifier/src/reference_safety',
																		children: []
																	},
																	{
																		name: 'regression_tests',
																		path: 'external-crates/move/historical-versions/v0/crates/move-bytecode-verifier/src/regression_tests',
																		children: []
																	}
																]
															}
														]
													},
													{
														name: 'move-stdlib-natives',
														path: 'external-crates/move/historical-versions/v0/crates/move-stdlib-natives',
														crateNames: ['move-stdlib-natives-v0'],
														children: [
															{
																name: 'src',
																path: 'external-crates/move/historical-versions/v0/crates/move-stdlib-natives/src',
																children: []
															}
														]
													},
													{
														name: 'move-vm-runtime',
														path: 'external-crates/move/historical-versions/v0/crates/move-vm-runtime',
														crateNames: ['move-vm-runtime-v0'],
														children: [
															{
																name: 'src',
																path: 'external-crates/move/historical-versions/v0/crates/move-vm-runtime/src',
																children: [
																	{
																		name: 'unit_tests',
																		path: 'external-crates/move/historical-versions/v0/crates/move-vm-runtime/src/unit_tests',
																		children: []
																	}
																]
															}
														]
													},
													{
														name: 'move-vm-types',
														path: 'external-crates/move/historical-versions/v0/crates/move-vm-types',
														crateNames: ['move-vm-types-v0'],
														children: [
															{
																name: 'src',
																path: 'external-crates/move/historical-versions/v0/crates/move-vm-types/src',
																children: [
																	{
																		name: 'loaded_data',
																		path: 'external-crates/move/historical-versions/v0/crates/move-vm-types/src/loaded_data',
																		children: []
																	},
																	{
																		name: 'natives',
																		path: 'external-crates/move/historical-versions/v0/crates/move-vm-types/src/natives',
																		children: []
																	},
																	{
																		name: 'unit_tests',
																		path: 'external-crates/move/historical-versions/v0/crates/move-vm-types/src/unit_tests',
																		children: []
																	},
																	{
																		name: 'values',
																		path: 'external-crates/move/historical-versions/v0/crates/move-vm-types/src/values',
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
										name: 'v1',
										path: 'external-crates/move/historical-versions/v1',
										children: [
											{
												name: 'crates',
												path: 'external-crates/move/historical-versions/v1/crates',
												children: [
													{
														name: 'bytecode-verifier-tests',
														path: 'external-crates/move/historical-versions/v1/crates/bytecode-verifier-tests',
														crateNames: ['bytecode-verifier-tests-v1'],
														children: [
															{
																name: 'src',
																path: 'external-crates/move/historical-versions/v1/crates/bytecode-verifier-tests/src',
																children: [
																	{
																		name: 'support',
																		path: 'external-crates/move/historical-versions/v1/crates/bytecode-verifier-tests/src/support',
																		children: []
																	},
																	{
																		name: 'unit_tests',
																		path: 'external-crates/move/historical-versions/v1/crates/bytecode-verifier-tests/src/unit_tests',
																		children: []
																	}
																]
															},
															{
																name: 'tests',
																path: 'external-crates/move/historical-versions/v1/crates/bytecode-verifier-tests/tests',
																children: [
																	{
																		name: 'binaries',
																		path: 'external-crates/move/historical-versions/v1/crates/bytecode-verifier-tests/tests/binaries',
																		children: []
																	}
																]
															}
														]
													},
													{
														name: 'move-bytecode-verifier',
														path: 'external-crates/move/historical-versions/v1/crates/move-bytecode-verifier',
														crateNames: ['move-bytecode-verifier-v1'],
														children: [
															{
																name: 'src',
																path: 'external-crates/move/historical-versions/v1/crates/move-bytecode-verifier/src',
																children: [
																	{
																		name: 'locals_safety',
																		path: 'external-crates/move/historical-versions/v1/crates/move-bytecode-verifier/src/locals_safety',
																		children: []
																	},
																	{
																		name: 'reference_safety',
																		path: 'external-crates/move/historical-versions/v1/crates/move-bytecode-verifier/src/reference_safety',
																		children: []
																	},
																	{
																		name: 'regression_tests',
																		path: 'external-crates/move/historical-versions/v1/crates/move-bytecode-verifier/src/regression_tests',
																		children: []
																	}
																]
															}
														]
													},
													{
														name: 'move-stdlib-natives',
														path: 'external-crates/move/historical-versions/v1/crates/move-stdlib-natives',
														crateNames: ['move-stdlib-natives-v1'],
														children: [
															{
																name: 'src',
																path: 'external-crates/move/historical-versions/v1/crates/move-stdlib-natives/src',
																children: []
															}
														]
													},
													{
														name: 'move-vm-runtime',
														path: 'external-crates/move/historical-versions/v1/crates/move-vm-runtime',
														crateNames: ['move-vm-runtime-v1'],
														children: [
															{
																name: 'src',
																path: 'external-crates/move/historical-versions/v1/crates/move-vm-runtime/src',
																children: [
																	{
																		name: 'unit_tests',
																		path: 'external-crates/move/historical-versions/v1/crates/move-vm-runtime/src/unit_tests',
																		children: []
																	}
																]
															}
														]
													},
													{
														name: 'move-vm-types',
														path: 'external-crates/move/historical-versions/v1/crates/move-vm-types',
														crateNames: ['move-vm-types-v1'],
														children: [
															{
																name: 'src',
																path: 'external-crates/move/historical-versions/v1/crates/move-vm-types/src',
																children: [
																	{
																		name: 'loaded_data',
																		path: 'external-crates/move/historical-versions/v1/crates/move-vm-types/src/loaded_data',
																		children: []
																	},
																	{
																		name: 'natives',
																		path: 'external-crates/move/historical-versions/v1/crates/move-vm-types/src/natives',
																		children: []
																	},
																	{
																		name: 'unit_tests',
																		path: 'external-crates/move/historical-versions/v1/crates/move-vm-types/src/unit_tests',
																		children: []
																	},
																	{
																		name: 'values',
																		path: 'external-crates/move/historical-versions/v1/crates/move-vm-types/src/values',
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
										name: 'v2',
										path: 'external-crates/move/historical-versions/v2',
										children: [
											{
												name: 'crates',
												path: 'external-crates/move/historical-versions/v2/crates',
												children: [
													{
														name: 'bytecode-verifier-tests',
														path: 'external-crates/move/historical-versions/v2/crates/bytecode-verifier-tests',
														crateNames: ['bytecode-verifier-tests-v2'],
														children: [
															{
																name: 'src',
																path: 'external-crates/move/historical-versions/v2/crates/bytecode-verifier-tests/src',
																children: [
																	{
																		name: 'support',
																		path: 'external-crates/move/historical-versions/v2/crates/bytecode-verifier-tests/src/support',
																		children: []
																	},
																	{
																		name: 'unit_tests',
																		path: 'external-crates/move/historical-versions/v2/crates/bytecode-verifier-tests/src/unit_tests',
																		children: []
																	}
																]
															},
															{
																name: 'tests',
																path: 'external-crates/move/historical-versions/v2/crates/bytecode-verifier-tests/tests',
																children: [
																	{
																		name: 'binaries',
																		path: 'external-crates/move/historical-versions/v2/crates/bytecode-verifier-tests/tests/binaries',
																		children: []
																	}
																]
															}
														]
													},
													{
														name: 'move-abstract-interpreter',
														path: 'external-crates/move/historical-versions/v2/crates/move-abstract-interpreter',
														crateNames: ['move-abstract-interpreter-v2'],
														children: [
															{
																name: 'src',
																path: 'external-crates/move/historical-versions/v2/crates/move-abstract-interpreter/src',
																children: [
																	{
																		name: 'unit_tests',
																		path: 'external-crates/move/historical-versions/v2/crates/move-abstract-interpreter/src/unit_tests',
																		children: []
																	}
																]
															}
														]
													},
													{
														name: 'move-bytecode-verifier',
														path: 'external-crates/move/historical-versions/v2/crates/move-bytecode-verifier',
														crateNames: ['move-bytecode-verifier-v2'],
														children: [
															{
																name: 'src',
																path: 'external-crates/move/historical-versions/v2/crates/move-bytecode-verifier/src',
																children: [
																	{
																		name: 'locals_safety',
																		path: 'external-crates/move/historical-versions/v2/crates/move-bytecode-verifier/src/locals_safety',
																		children: []
																	},
																	{
																		name: 'reference_safety',
																		path: 'external-crates/move/historical-versions/v2/crates/move-bytecode-verifier/src/reference_safety',
																		children: []
																	},
																	{
																		name: 'regression_tests',
																		path: 'external-crates/move/historical-versions/v2/crates/move-bytecode-verifier/src/regression_tests',
																		children: []
																	}
																]
															}
														]
													},
													{
														name: 'move-stdlib-natives',
														path: 'external-crates/move/historical-versions/v2/crates/move-stdlib-natives',
														crateNames: ['move-stdlib-natives-v2'],
														children: [
															{
																name: 'src',
																path: 'external-crates/move/historical-versions/v2/crates/move-stdlib-natives/src',
																children: []
															}
														]
													},
													{
														name: 'move-vm-runtime',
														path: 'external-crates/move/historical-versions/v2/crates/move-vm-runtime',
														crateNames: ['move-vm-runtime-v2'],
														children: [
															{
																name: 'src',
																path: 'external-crates/move/historical-versions/v2/crates/move-vm-runtime/src',
																children: [
																	{
																		name: 'unit_tests',
																		path: 'external-crates/move/historical-versions/v2/crates/move-vm-runtime/src/unit_tests',
																		children: []
																	}
																]
															}
														]
													},
													{
														name: 'move-vm-types',
														path: 'external-crates/move/historical-versions/v2/crates/move-vm-types',
														crateNames: ['move-vm-types-v2'],
														children: [
															{
																name: 'src',
																path: 'external-crates/move/historical-versions/v2/crates/move-vm-types/src',
																children: [
																	{
																		name: 'loaded_data',
																		path: 'external-crates/move/historical-versions/v2/crates/move-vm-types/src/loaded_data',
																		children: []
																	},
																	{
																		name: 'natives',
																		path: 'external-crates/move/historical-versions/v2/crates/move-vm-types/src/natives',
																		children: []
																	},
																	{
																		name: 'unit_tests',
																		path: 'external-crates/move/historical-versions/v2/crates/move-vm-types/src/unit_tests',
																		children: []
																	},
																	{
																		name: 'values',
																		path: 'external-crates/move/historical-versions/v2/crates/move-vm-types/src/values',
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
										name: 'v3',
										path: 'external-crates/move/historical-versions/v3',
										children: [
											{
												name: 'crates',
												path: 'external-crates/move/historical-versions/v3/crates',
												children: [
													{
														name: 'bytecode-verifier-tests',
														path: 'external-crates/move/historical-versions/v3/crates/bytecode-verifier-tests',
														crateNames: ['bytecode-verifier-tests-v3'],
														children: [
															{
																name: 'src',
																path: 'external-crates/move/historical-versions/v3/crates/bytecode-verifier-tests/src',
																children: [
																	{
																		name: 'support',
																		path: 'external-crates/move/historical-versions/v3/crates/bytecode-verifier-tests/src/support',
																		children: []
																	},
																	{
																		name: 'unit_tests',
																		path: 'external-crates/move/historical-versions/v3/crates/bytecode-verifier-tests/src/unit_tests',
																		children: []
																	}
																]
															},
															{
																name: 'tests',
																path: 'external-crates/move/historical-versions/v3/crates/bytecode-verifier-tests/tests',
																children: [
																	{
																		name: 'binaries',
																		path: 'external-crates/move/historical-versions/v3/crates/bytecode-verifier-tests/tests/binaries',
																		children: []
																	}
																]
															}
														]
													},
													{
														name: 'move-abstract-interpreter',
														path: 'external-crates/move/historical-versions/v3/crates/move-abstract-interpreter',
														crateNames: ['move-abstract-interpreter-v3'],
														children: [
															{
																name: 'src',
																path: 'external-crates/move/historical-versions/v3/crates/move-abstract-interpreter/src',
																children: []
															}
														]
													},
													{
														name: 'move-bytecode-verifier',
														path: 'external-crates/move/historical-versions/v3/crates/move-bytecode-verifier',
														crateNames: ['move-bytecode-verifier-v3'],
														children: [
															{
																name: 'src',
																path: 'external-crates/move/historical-versions/v3/crates/move-bytecode-verifier/src',
																children: [
																	{
																		name: 'locals_safety',
																		path: 'external-crates/move/historical-versions/v3/crates/move-bytecode-verifier/src/locals_safety',
																		children: []
																	},
																	{
																		name: 'reference_safety',
																		path: 'external-crates/move/historical-versions/v3/crates/move-bytecode-verifier/src/reference_safety',
																		children: []
																	},
																	{
																		name: 'regex_reference_safety',
																		path: 'external-crates/move/historical-versions/v3/crates/move-bytecode-verifier/src/regex_reference_safety',
																		children: []
																	},
																	{
																		name: 'regression_tests',
																		path: 'external-crates/move/historical-versions/v3/crates/move-bytecode-verifier/src/regression_tests',
																		children: []
																	}
																]
															}
														]
													},
													{
														name: 'move-stdlib-natives',
														path: 'external-crates/move/historical-versions/v3/crates/move-stdlib-natives',
														crateNames: ['move-stdlib-natives-v3'],
														children: [
															{
																name: 'src',
																path: 'external-crates/move/historical-versions/v3/crates/move-stdlib-natives/src',
																children: []
															}
														]
													},
													{
														name: 'move-vm-runtime',
														path: 'external-crates/move/historical-versions/v3/crates/move-vm-runtime',
														crateNames: ['move-vm-runtime-v3'],
														children: [
															{
																name: 'src',
																path: 'external-crates/move/historical-versions/v3/crates/move-vm-runtime/src',
																children: [
																	{
																		name: 'tracing2',
																		path: 'external-crates/move/historical-versions/v3/crates/move-vm-runtime/src/tracing2',
																		children: []
																	},
																	{
																		name: 'unit_tests',
																		path: 'external-crates/move/historical-versions/v3/crates/move-vm-runtime/src/unit_tests',
																		children: []
																	}
																]
															}
														]
													},
													{
														name: 'move-vm-types',
														path: 'external-crates/move/historical-versions/v3/crates/move-vm-types',
														crateNames: ['move-vm-types-v3'],
														children: [
															{
																name: 'src',
																path: 'external-crates/move/historical-versions/v3/crates/move-vm-types/src',
																children: [
																	{
																		name: 'loaded_data',
																		path: 'external-crates/move/historical-versions/v3/crates/move-vm-types/src/loaded_data',
																		children: []
																	},
																	{
																		name: 'natives',
																		path: 'external-crates/move/historical-versions/v3/crates/move-vm-types/src/natives',
																		children: []
																	},
																	{
																		name: 'values',
																		path: 'external-crates/move/historical-versions/v3/crates/move-vm-types/src/values',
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
										name: 'v4',
										path: 'external-crates/move/historical-versions/v4',
										children: [
											{
												name: 'crates',
												path: 'external-crates/move/historical-versions/v4/crates',
												children: [
													{
														name: 'bytecode-verifier-tests',
														path: 'external-crates/move/historical-versions/v4/crates/bytecode-verifier-tests',
														crateNames: ['bytecode-verifier-tests-v4'],
														children: [
															{
																name: 'src',
																path: 'external-crates/move/historical-versions/v4/crates/bytecode-verifier-tests/src',
																children: [
																	{
																		name: 'support',
																		path: 'external-crates/move/historical-versions/v4/crates/bytecode-verifier-tests/src/support',
																		children: []
																	},
																	{
																		name: 'unit_tests',
																		path: 'external-crates/move/historical-versions/v4/crates/bytecode-verifier-tests/src/unit_tests',
																		children: []
																	}
																]
															},
															{
																name: 'tests',
																path: 'external-crates/move/historical-versions/v4/crates/bytecode-verifier-tests/tests',
																children: [
																	{
																		name: 'binaries',
																		path: 'external-crates/move/historical-versions/v4/crates/bytecode-verifier-tests/tests/binaries',
																		children: []
																	}
																]
															}
														]
													},
													{
														name: 'move-abstract-interpreter',
														path: 'external-crates/move/historical-versions/v4/crates/move-abstract-interpreter',
														crateNames: ['move-abstract-interpreter-v4'],
														children: [
															{
																name: 'src',
																path: 'external-crates/move/historical-versions/v4/crates/move-abstract-interpreter/src',
																children: []
															}
														]
													},
													{
														name: 'move-bytecode-verifier',
														path: 'external-crates/move/historical-versions/v4/crates/move-bytecode-verifier',
														crateNames: ['move-bytecode-verifier-v4'],
														children: [
															{
																name: 'src',
																path: 'external-crates/move/historical-versions/v4/crates/move-bytecode-verifier/src',
																children: [
																	{
																		name: 'locals_safety',
																		path: 'external-crates/move/historical-versions/v4/crates/move-bytecode-verifier/src/locals_safety',
																		children: []
																	},
																	{
																		name: 'reference_safety',
																		path: 'external-crates/move/historical-versions/v4/crates/move-bytecode-verifier/src/reference_safety',
																		children: []
																	},
																	{
																		name: 'regex_reference_safety',
																		path: 'external-crates/move/historical-versions/v4/crates/move-bytecode-verifier/src/regex_reference_safety',
																		children: []
																	},
																	{
																		name: 'regression_tests',
																		path: 'external-crates/move/historical-versions/v4/crates/move-bytecode-verifier/src/regression_tests',
																		children: []
																	}
																]
															}
														]
													},
													{
														name: 'move-vm-runtime',
														path: 'external-crates/move/historical-versions/v4/crates/move-vm-runtime',
														crateNames: ['move-vm-runtime-v4'],
														children: [
															{
																name: 'src',
																path: 'external-crates/move/historical-versions/v4/crates/move-vm-runtime/src',
																children: [
																	{
																		name: 'cache',
																		path: 'external-crates/move/historical-versions/v4/crates/move-vm-runtime/src/cache',
																		children: []
																	},
																	{
																		name: 'dev_utils',
																		path: 'external-crates/move/historical-versions/v4/crates/move-vm-runtime/src/dev_utils',
																		children: []
																	},
																	{
																		name: 'execution',
																		path: 'external-crates/move/historical-versions/v4/crates/move-vm-runtime/src/execution',
																		children: [
																			{
																				name: 'interpreter',
																				path: 'external-crates/move/historical-versions/v4/crates/move-vm-runtime/src/execution/interpreter',
																				children: []
																			},
																			{
																				name: 'tracing',
																				path: 'external-crates/move/historical-versions/v4/crates/move-vm-runtime/src/execution/tracing',
																				children: []
																			},
																			{
																				name: 'values',
																				path: 'external-crates/move/historical-versions/v4/crates/move-vm-runtime/src/execution/values',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'jit',
																		path: 'external-crates/move/historical-versions/v4/crates/move-vm-runtime/src/jit',
																		children: [
																			{
																				name: 'execution',
																				path: 'external-crates/move/historical-versions/v4/crates/move-vm-runtime/src/jit/execution',
																				children: []
																			},
																			{
																				name: 'optimization',
																				path: 'external-crates/move/historical-versions/v4/crates/move-vm-runtime/src/jit/optimization',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'natives',
																		path: 'external-crates/move/historical-versions/v4/crates/move-vm-runtime/src/natives',
																		children: [
																			{
																				name: 'move_stdlib',
																				path: 'external-crates/move/historical-versions/v4/crates/move-vm-runtime/src/natives/move_stdlib',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'runtime',
																		path: 'external-crates/move/historical-versions/v4/crates/move-vm-runtime/src/runtime',
																		children: []
																	},
																	{
																		name: 'shared',
																		path: 'external-crates/move/historical-versions/v4/crates/move-vm-runtime/src/shared',
																		children: []
																	},
																	{
																		name: 'unit_tests',
																		path: 'external-crates/move/historical-versions/v4/crates/move-vm-runtime/src/unit_tests',
																		children: [
																			{
																				name: 'move_packages',
																				path: 'external-crates/move/historical-versions/v4/crates/move-vm-runtime/src/unit_tests/move_packages',
																				children: [
																					{
																						name: 'old',
																						path: 'external-crates/move/historical-versions/v4/crates/move-vm-runtime/src/unit_tests/move_packages/old',
																						children: []
																					}
																				]
																			},
																			{
																				name: 'snapshots',
																				path: 'external-crates/move/historical-versions/v4/crates/move-vm-runtime/src/unit_tests/snapshots',
																				children: []
																			}
																		]
																	},
																	{
																		name: 'validation',
																		path: 'external-crates/move/historical-versions/v4/crates/move-vm-runtime/src/validation',
																		children: [
																			{
																				name: 'deserialization',
																				path: 'external-crates/move/historical-versions/v4/crates/move-vm-runtime/src/validation/deserialization',
																				children: []
																			},
																			{
																				name: 'verification',
																				path: 'external-crates/move/historical-versions/v4/crates/move-vm-runtime/src/validation/verification',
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
									}
								]
							},
							{
								name: 'tooling',
								path: 'external-crates/move/tooling',
								children: [
									{
										name: 'prettier-extension',
										path: 'external-crates/move/tooling/prettier-extension',
										children: [
											{
												name: 'img',
												path: 'external-crates/move/tooling/prettier-extension/img',
												children: []
											},
											{
												name: 'src',
												path: 'external-crates/move/tooling/prettier-extension/src',
												children: []
											}
										]
									},
									{
										name: 'prettier-move',
										path: 'external-crates/move/tooling/prettier-move',
										children: [
											{
												name: 'bin',
												path: 'external-crates/move/tooling/prettier-move/bin',
												children: []
											},
											{
												name: 'scripts',
												path: 'external-crates/move/tooling/prettier-move/scripts',
												children: []
											},
											{
												name: 'src',
												path: 'external-crates/move/tooling/prettier-move/src',
												children: [
													{
														name: 'cst',
														path: 'external-crates/move/tooling/prettier-move/src/cst',
														children: [
															{
																name: 'expression',
																path: 'external-crates/move/tooling/prettier-move/src/cst/expression',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'tests',
												path: 'external-crates/move/tooling/prettier-move/tests',
												children: [
													{
														name: 'control-flow',
														path: 'external-crates/move/tooling/prettier-move/tests/control-flow',
														children: []
													},
													{
														name: 'errors',
														path: 'external-crates/move/tooling/prettier-move/tests/errors',
														children: []
													},
													{
														name: 'expression',
														path: 'external-crates/move/tooling/prettier-move/tests/expression',
														children: []
													},
													{
														name: 'functions',
														path: 'external-crates/move/tooling/prettier-move/tests/functions',
														children: []
													},
													{
														name: 'misc',
														path: 'external-crates/move/tooling/prettier-move/tests/misc',
														children: []
													},
													{
														name: 'module-members',
														path: 'external-crates/move/tooling/prettier-move/tests/module-members',
														children: []
													},
													{
														name: 'special-features',
														path: 'external-crates/move/tooling/prettier-move/tests/special-features',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'tree-sitter',
										path: 'external-crates/move/tooling/tree-sitter',
										crateNames: ['tree-sitter-move'],
										children: [
											{
												name: 'queries',
												path: 'external-crates/move/tooling/tree-sitter/queries',
												children: []
											},
											{
												name: 'src',
												path: 'external-crates/move/tooling/tree-sitter/src',
												children: [
													{
														name: 'tree_sitter',
														path: 'external-crates/move/tooling/tree-sitter/src/tree_sitter',
														children: []
													}
												]
											},
											{
												name: 'tests',
												path: 'external-crates/move/tooling/tree-sitter/tests',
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
				name: 'kiosk',
				path: 'kiosk',
				children: []
			},
			{
				name: 'nre',
				path: 'nre',
				children: [
					{
						name: 'ansible',
						path: 'nre/ansible',
						children: [
							{
								name: 'roles',
								path: 'nre/ansible/roles',
								children: [
									{
										name: 'sui-node',
										path: 'nre/ansible/roles/sui-node',
										children: [
											{
												name: 'files',
												path: 'nre/ansible/roles/sui-node/files',
												children: []
											},
											{
												name: 'tasks',
												path: 'nre/ansible/roles/sui-node/tasks',
												children: []
											}
										]
									}
								]
							}
						]
					},
					{
						name: 'config',
						path: 'nre/config',
						children: []
					},
					{
						name: 'dashboards',
						path: 'nre/dashboards',
						children: []
					},
					{
						name: 'docker',
						path: 'nre/docker',
						children: []
					},
					{
						name: 'helm',
						path: 'nre/helm',
						children: []
					},
					{
						name: 'k8s',
						path: 'nre/k8s',
						children: []
					},
					{
						name: 'systemd',
						path: 'nre/systemd',
						children: []
					}
				]
			},
			{
				name: 'release-notes',
				path: 'release-notes',
				children: [
					{
						name: '1_62',
						path: 'release-notes/1_62',
						children: []
					},
					{
						name: '1_76',
						path: 'release-notes/1_76',
						children: []
					}
				]
			},
			{
				name: 'scripts',
				path: 'scripts',
				children: [
					{
						name: 'compatibility',
						path: 'scripts/compatibility',
						children: []
					},
					{
						name: 'nextest',
						path: 'scripts/nextest',
						children: []
					},
					{
						name: 'simtest',
						path: 'scripts/simtest',
						children: []
					}
				]
			},
			{
				name: 'sdk',
				path: 'sdk',
				children: [
					{
						name: 'bcs',
						path: 'sdk/bcs',
						children: []
					},
					{
						name: 'create-dapp',
						path: 'sdk/create-dapp',
						children: []
					},
					{
						name: 'dapp-kit',
						path: 'sdk/dapp-kit',
						children: []
					},
					{
						name: 'deepbook',
						path: 'sdk/deepbook',
						children: []
					},
					{
						name: 'deepbook-v3',
						path: 'sdk/deepbook-v3',
						children: []
					},
					{
						name: 'enoki',
						path: 'sdk/enoki',
						children: []
					},
					{
						name: 'graphql-transport',
						path: 'sdk/graphql-transport',
						children: []
					},
					{
						name: 'kiosk',
						path: 'sdk/kiosk',
						children: []
					},
					{
						name: 'ledgerjs-hw-app-sui',
						path: 'sdk/ledgerjs-hw-app-sui',
						children: []
					},
					{
						name: 'move-bytecode-template',
						path: 'sdk/move-bytecode-template',
						children: []
					},
					{
						name: 'signers',
						path: 'sdk/signers',
						children: []
					},
					{
						name: 'typescript',
						path: 'sdk/typescript',
						children: []
					},
					{
						name: 'wallet-standard',
						path: 'sdk/wallet-standard',
						children: []
					},
					{
						name: 'zksend',
						path: 'sdk/zksend',
						children: []
					}
				]
			},
			{
				name: 'sui-execution',
				path: 'sui-execution',
				crateNames: ['sui-execution'],
				children: [
					{
						name: 'cut',
						path: 'sui-execution/cut',
						crateNames: ['sui-execution-cut', 'cut'],
						children: [
							{
								name: 'src',
								path: 'sui-execution/cut/src',
								children: []
							}
						]
					},
					{
						name: 'historical-versions',
						path: 'sui-execution/historical-versions',
						children: [
							{
								name: 'v0',
								path: 'sui-execution/historical-versions/v0',
								children: [
									{
										name: 'sui-adapter',
										path: 'sui-execution/historical-versions/v0/sui-adapter',
										crateNames: ['sui-adapter-v0'],
										children: [
											{
												name: 'src',
												path: 'sui-execution/historical-versions/v0/sui-adapter/src',
												children: [
													{
														name: 'programmable_transactions',
														path: 'sui-execution/historical-versions/v0/sui-adapter/src/programmable_transactions',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'sui-move-natives',
										path: 'sui-execution/historical-versions/v0/sui-move-natives',
										crateNames: ['sui-move-natives-v0'],
										children: [
											{
												name: 'src',
												path: 'sui-execution/historical-versions/v0/sui-move-natives/src',
												children: [
													{
														name: 'crypto',
														path: 'sui-execution/historical-versions/v0/sui-move-natives/src/crypto',
														children: []
													},
													{
														name: 'object_runtime',
														path: 'sui-execution/historical-versions/v0/sui-move-natives/src/object_runtime',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'sui-verifier',
										path: 'sui-execution/historical-versions/v0/sui-verifier',
										crateNames: ['sui-verifier-v0'],
										children: [
											{
												name: 'src',
												path: 'sui-execution/historical-versions/v0/sui-verifier/src',
												children: []
											},
											{
												name: 'tests',
												path: 'sui-execution/historical-versions/v0/sui-verifier/tests',
												children: [
													{
														name: 'common',
														path: 'sui-execution/historical-versions/v0/sui-verifier/tests/common',
														children: []
													}
												]
											}
										]
									}
								]
							},
							{
								name: 'v1',
								path: 'sui-execution/historical-versions/v1',
								children: [
									{
										name: 'sui-adapter',
										path: 'sui-execution/historical-versions/v1/sui-adapter',
										crateNames: ['sui-adapter-v1'],
										children: [
											{
												name: 'src',
												path: 'sui-execution/historical-versions/v1/sui-adapter/src',
												children: [
													{
														name: 'programmable_transactions',
														path: 'sui-execution/historical-versions/v1/sui-adapter/src/programmable_transactions',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'sui-move-natives',
										path: 'sui-execution/historical-versions/v1/sui-move-natives',
										crateNames: ['sui-move-natives-v1'],
										children: [
											{
												name: 'src',
												path: 'sui-execution/historical-versions/v1/sui-move-natives/src',
												children: [
													{
														name: 'crypto',
														path: 'sui-execution/historical-versions/v1/sui-move-natives/src/crypto',
														children: []
													},
													{
														name: 'object_runtime',
														path: 'sui-execution/historical-versions/v1/sui-move-natives/src/object_runtime',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'sui-verifier',
										path: 'sui-execution/historical-versions/v1/sui-verifier',
										crateNames: ['sui-verifier-v1'],
										children: [
											{
												name: 'src',
												path: 'sui-execution/historical-versions/v1/sui-verifier/src',
												children: []
											},
											{
												name: 'tests',
												path: 'sui-execution/historical-versions/v1/sui-verifier/tests',
												children: [
													{
														name: 'common',
														path: 'sui-execution/historical-versions/v1/sui-verifier/tests/common',
														children: []
													}
												]
											}
										]
									}
								]
							},
							{
								name: 'v2',
								path: 'sui-execution/historical-versions/v2',
								children: [
									{
										name: 'sui-adapter',
										path: 'sui-execution/historical-versions/v2/sui-adapter',
										crateNames: ['sui-adapter-v2'],
										children: [
											{
												name: 'src',
												path: 'sui-execution/historical-versions/v2/sui-adapter/src',
												children: [
													{
														name: 'programmable_transactions',
														path: 'sui-execution/historical-versions/v2/sui-adapter/src/programmable_transactions',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'sui-move-natives',
										path: 'sui-execution/historical-versions/v2/sui-move-natives',
										crateNames: ['sui-move-natives-v2'],
										children: [
											{
												name: 'src',
												path: 'sui-execution/historical-versions/v2/sui-move-natives/src',
												children: [
													{
														name: 'crypto',
														path: 'sui-execution/historical-versions/v2/sui-move-natives/src/crypto',
														children: []
													},
													{
														name: 'object_runtime',
														path: 'sui-execution/historical-versions/v2/sui-move-natives/src/object_runtime',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'sui-verifier',
										path: 'sui-execution/historical-versions/v2/sui-verifier',
										crateNames: ['sui-verifier-v2'],
										children: [
											{
												name: 'src',
												path: 'sui-execution/historical-versions/v2/sui-verifier/src',
												children: []
											},
											{
												name: 'tests',
												path: 'sui-execution/historical-versions/v2/sui-verifier/tests',
												children: [
													{
														name: 'common',
														path: 'sui-execution/historical-versions/v2/sui-verifier/tests/common',
														children: []
													}
												]
											}
										]
									}
								]
							},
							{
								name: 'v3',
								path: 'sui-execution/historical-versions/v3',
								children: [
									{
										name: 'sui-adapter',
										path: 'sui-execution/historical-versions/v3/sui-adapter',
										crateNames: ['sui-adapter-v3'],
										children: [
											{
												name: 'src',
												path: 'sui-execution/historical-versions/v3/sui-adapter/src',
												children: [
													{
														name: 'data_store',
														path: 'sui-execution/historical-versions/v3/sui-adapter/src/data_store',
														children: [
															{
																name: 'legacy',
																path: 'sui-execution/historical-versions/v3/sui-adapter/src/data_store/legacy',
																children: []
															}
														]
													},
													{
														name: 'programmable_transactions',
														path: 'sui-execution/historical-versions/v3/sui-adapter/src/programmable_transactions',
														children: []
													},
													{
														name: 'static_programmable_transactions',
														path: 'sui-execution/historical-versions/v3/sui-adapter/src/static_programmable_transactions',
														children: [
															{
																name: 'execution',
																path: 'sui-execution/historical-versions/v3/sui-adapter/src/static_programmable_transactions/execution',
																children: []
															},
															{
																name: 'linkage',
																path: 'sui-execution/historical-versions/v3/sui-adapter/src/static_programmable_transactions/linkage',
																children: []
															},
															{
																name: 'loading',
																path: 'sui-execution/historical-versions/v3/sui-adapter/src/static_programmable_transactions/loading',
																children: []
															},
															{
																name: 'metering',
																path: 'sui-execution/historical-versions/v3/sui-adapter/src/static_programmable_transactions/metering',
																children: []
															},
															{
																name: 'typing',
																path: 'sui-execution/historical-versions/v3/sui-adapter/src/static_programmable_transactions/typing',
																children: [
																	{
																		name: 'invariant_checks',
																		path: 'sui-execution/historical-versions/v3/sui-adapter/src/static_programmable_transactions/typing/invariant_checks',
																		children: []
																	},
																	{
																		name: 'verify',
																		path: 'sui-execution/historical-versions/v3/sui-adapter/src/static_programmable_transactions/typing/verify',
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
										name: 'sui-move-natives',
										path: 'sui-execution/historical-versions/v3/sui-move-natives',
										crateNames: ['sui-move-natives-v3'],
										children: [
											{
												name: 'src',
												path: 'sui-execution/historical-versions/v3/sui-move-natives/src',
												children: [
													{
														name: 'crypto',
														path: 'sui-execution/historical-versions/v3/sui-move-natives/src/crypto',
														children: []
													},
													{
														name: 'object_runtime',
														path: 'sui-execution/historical-versions/v3/sui-move-natives/src/object_runtime',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'sui-verifier',
										path: 'sui-execution/historical-versions/v3/sui-verifier',
										crateNames: ['sui-verifier-v3'],
										children: [
											{
												name: 'src',
												path: 'sui-execution/historical-versions/v3/sui-verifier/src',
												children: []
											},
											{
												name: 'tests',
												path: 'sui-execution/historical-versions/v3/sui-verifier/tests',
												children: [
													{
														name: 'common',
														path: 'sui-execution/historical-versions/v3/sui-verifier/tests/common',
														children: []
													}
												]
											}
										]
									}
								]
							},
							{
								name: 'v4',
								path: 'sui-execution/historical-versions/v4',
								children: [
									{
										name: 'sui-adapter',
										path: 'sui-execution/historical-versions/v4/sui-adapter',
										crateNames: ['sui-adapter-v4'],
										children: [
											{
												name: 'src',
												path: 'sui-execution/historical-versions/v4/sui-adapter/src',
												children: [
													{
														name: 'data_store',
														path: 'sui-execution/historical-versions/v4/sui-adapter/src/data_store',
														children: []
													},
													{
														name: 'static_programmable_transactions',
														path: 'sui-execution/historical-versions/v4/sui-adapter/src/static_programmable_transactions',
														children: [
															{
																name: 'execution',
																path: 'sui-execution/historical-versions/v4/sui-adapter/src/static_programmable_transactions/execution',
																children: []
															},
															{
																name: 'linkage',
																path: 'sui-execution/historical-versions/v4/sui-adapter/src/static_programmable_transactions/linkage',
																children: []
															},
															{
																name: 'loading',
																path: 'sui-execution/historical-versions/v4/sui-adapter/src/static_programmable_transactions/loading',
																children: []
															},
															{
																name: 'metering',
																path: 'sui-execution/historical-versions/v4/sui-adapter/src/static_programmable_transactions/metering',
																children: [
																	{
																		name: 'typing',
																		path: 'sui-execution/historical-versions/v4/sui-adapter/src/static_programmable_transactions/metering/typing',
																		children: []
																	}
																]
															},
															{
																name: 'typing',
																path: 'sui-execution/historical-versions/v4/sui-adapter/src/static_programmable_transactions/typing',
																children: [
																	{
																		name: 'invariant_checks',
																		path: 'sui-execution/historical-versions/v4/sui-adapter/src/static_programmable_transactions/typing/invariant_checks',
																		children: []
																	},
																	{
																		name: 'verify',
																		path: 'sui-execution/historical-versions/v4/sui-adapter/src/static_programmable_transactions/typing/verify',
																		children: []
																	}
																]
															}
														]
													},
													{
														name: 'temporary_store',
														path: 'sui-execution/historical-versions/v4/sui-adapter/src/temporary_store',
														children: []
													},
													{
														name: 'unit_tests',
														path: 'sui-execution/historical-versions/v4/sui-adapter/src/unit_tests',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'sui-move-natives',
										path: 'sui-execution/historical-versions/v4/sui-move-natives',
										crateNames: ['sui-move-natives-v4'],
										children: [
											{
												name: 'src',
												path: 'sui-execution/historical-versions/v4/sui-move-natives/src',
												children: [
													{
														name: 'crypto',
														path: 'sui-execution/historical-versions/v4/sui-move-natives/src/crypto',
														children: []
													},
													{
														name: 'object_runtime',
														path: 'sui-execution/historical-versions/v4/sui-move-natives/src/object_runtime',
														children: []
													},
													{
														name: 'scratch',
														path: 'sui-execution/historical-versions/v4/sui-move-natives/src/scratch',
														children: []
													}
												]
											}
										]
									},
									{
										name: 'sui-verifier',
										path: 'sui-execution/historical-versions/v4/sui-verifier',
										crateNames: ['sui-verifier-v4'],
										children: [
											{
												name: 'src',
												path: 'sui-execution/historical-versions/v4/sui-verifier/src',
												children: []
											},
											{
												name: 'tests',
												path: 'sui-execution/historical-versions/v4/sui-verifier/tests',
												children: [
													{
														name: 'common',
														path: 'sui-execution/historical-versions/v4/sui-verifier/tests/common',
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
						name: 'latest',
						path: 'sui-execution/latest',
						children: [
							{
								name: 'sui-adapter',
								path: 'sui-execution/latest/sui-adapter',
								crateNames: ['sui-adapter-latest'],
								children: [
									{
										name: 'src',
										path: 'sui-execution/latest/sui-adapter/src',
										children: [
											{
												name: 'data_store',
												path: 'sui-execution/latest/sui-adapter/src/data_store',
												children: []
											},
											{
												name: 'metering',
												path: 'sui-execution/latest/sui-adapter/src/metering',
												children: []
											},
											{
												name: 'static_programmable_transactions',
												path: 'sui-execution/latest/sui-adapter/src/static_programmable_transactions',
												children: [
													{
														name: 'execution',
														path: 'sui-execution/latest/sui-adapter/src/static_programmable_transactions/execution',
														children: []
													},
													{
														name: 'linkage',
														path: 'sui-execution/latest/sui-adapter/src/static_programmable_transactions/linkage',
														children: []
													},
													{
														name: 'linking',
														path: 'sui-execution/latest/sui-adapter/src/static_programmable_transactions/linking',
														children: []
													},
													{
														name: 'loading',
														path: 'sui-execution/latest/sui-adapter/src/static_programmable_transactions/loading',
														children: [
															{
																name: 'invariant_checks',
																path: 'sui-execution/latest/sui-adapter/src/static_programmable_transactions/loading/invariant_checks',
																children: []
															}
														]
													},
													{
														name: 'metering',
														path: 'sui-execution/latest/sui-adapter/src/static_programmable_transactions/metering',
														children: [
															{
																name: 'typing',
																path: 'sui-execution/latest/sui-adapter/src/static_programmable_transactions/metering/typing',
																children: []
															}
														]
													},
													{
														name: 'typing',
														path: 'sui-execution/latest/sui-adapter/src/static_programmable_transactions/typing',
														children: [
															{
																name: 'invariant_checks',
																path: 'sui-execution/latest/sui-adapter/src/static_programmable_transactions/typing/invariant_checks',
																children: []
															},
															{
																name: 'verify',
																path: 'sui-execution/latest/sui-adapter/src/static_programmable_transactions/typing/verify',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'temporary_store',
												path: 'sui-execution/latest/sui-adapter/src/temporary_store',
												children: []
											},
											{
												name: 'unit_tests',
												path: 'sui-execution/latest/sui-adapter/src/unit_tests',
												children: []
											}
										]
									}
								]
							},
							{
								name: 'sui-move-natives',
								path: 'sui-execution/latest/sui-move-natives',
								crateNames: ['sui-move-natives-latest'],
								children: [
									{
										name: 'src',
										path: 'sui-execution/latest/sui-move-natives/src',
										children: [
											{
												name: 'crypto',
												path: 'sui-execution/latest/sui-move-natives/src/crypto',
												children: []
											},
											{
												name: 'object_runtime',
												path: 'sui-execution/latest/sui-move-natives/src/object_runtime',
												children: [
													{
														name: 'unit_tests',
														path: 'sui-execution/latest/sui-move-natives/src/object_runtime/unit_tests',
														children: [
															{
																name: 'balance_tracking',
																path: 'sui-execution/latest/sui-move-natives/src/object_runtime/unit_tests/balance_tracking',
																children: []
															}
														]
													}
												]
											},
											{
												name: 'scratch',
												path: 'sui-execution/latest/sui-move-natives/src/scratch',
												children: []
											}
										]
									}
								]
							},
							{
								name: 'sui-verifier',
								path: 'sui-execution/latest/sui-verifier',
								crateNames: ['sui-verifier-latest'],
								children: [
									{
										name: 'src',
										path: 'sui-execution/latest/sui-verifier/src',
										children: []
									},
									{
										name: 'tests',
										path: 'sui-execution/latest/sui-verifier/tests',
										children: [
											{
												name: 'common',
												path: 'sui-execution/latest/sui-verifier/tests/common',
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
						path: 'sui-execution/src',
						children: []
					}
				]
			}
		]
	}
};
