/**
 * Generic data transformation utilities for build scripts.
 * Provides reusable functions for mapping, filtering, and transforming
 * nested data structures.
 */

// ─────────────────────────────────────────────────────────────────────────────
// Map building utilities
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Builds a Map from an array using a key selector and value mapper.
 */
export function buildMap<K, V, T>(
	items: T[],
	keyFn: (item: T) => K,
	valueFn: (item: T) => V
): Map<K, V> {
	return new Map(items.map((item) => [keyFn(item), valueFn(item)]));
}

/**
 * Builds a Map from an array, grouping values by key.
 * Multiple items with the same key are collected into an array.
 */
export function groupBy<K, T>(items: T[], keyFn: (item: T) => K): Map<K, T[]> {
	const map = new Map<K, T[]>();
	for (const item of items) {
		const key = keyFn(item);
		const list = map.get(key) ?? [];
		list.push(item);
		map.set(key, list);
	}
	return map;
}

/**
 * Builds a Map from nested object entries, filtering and mapping values.
 */
export function mapFromEntries<K, V, T>(
	obj: Record<string, T>,
	keyFn: (key: string, value: T) => K | null,
	valueFn: (key: string, value: T) => V
): Map<K, V> {
	const map = new Map<K, V>();
	for (const [key, value] of Object.entries(obj)) {
		const mapKey = keyFn(key, value);
		if (mapKey !== null) {
			map.set(mapKey, valueFn(key, value));
		}
	}
	return map;
}

// ─────────────────────────────────────────────────────────────────────────────
// Array transformation utilities
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Filters and maps in a single pass (flatMap variant that also filters).
 */
export function filterMap<T, U>(
	items: T[],
	predicate: (item: T) => boolean,
	mapper: (item: T) => U
): U[] {
	return items.filter(predicate).map(mapper);
}

/**
 * Partitions an array into two groups based on a predicate.
 */
export function partition<T>(items: T[], predicate: (item: T) => boolean): [T[], T[]] {
	const yes: T[] = [];
	const no: T[] = [];
	for (const item of items) {
		if (predicate(item)) yes.push(item);
		else no.push(item);
	}
	return [yes, no];
}

/**
 * Partitions an array into multiple groups based on a key function.
 */
export function partitionBy<K, T>(items: T[], keyFn: (item: T) => K): Map<K, T[]> {
	return groupBy(items, keyFn);
}

/**
 * Maps items to arrays and flattens the result (with filtering).
 */
export function flatMapFilter<T, U>(
	items: T[],
	mapper: (item: T) => U[],
	filter?: (item: U) => boolean
): U[] {
	const result = items.flatMap(mapper);
	return filter ? result.filter(filter) : result;
}

// ─────────────────────────────────────────────────────────────────────────────
// Object transformation utilities
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Maps object values while preserving keys.
 */
export function mapValues<T, U>(
	obj: Record<string, T>,
	fn: (value: T, key: string) => U
): Record<string, U> {
	const result: Record<string, U> = {};
	for (const [key, value] of Object.entries(obj)) {
		result[key] = fn(value, key);
	}
	return result;
}

/**
 * Filters object entries by key and/or value.
 */
export function filterEntries<T>(
	obj: Record<string, T>,
	predicate: (key: string, value: T) => boolean
): Record<string, T> {
	const result: Record<string, T> = {};
	for (const [key, value] of Object.entries(obj)) {
		if (predicate(key, value)) {
			result[key] = value;
		}
	}
	return result;
}

/**
 * Pick specific keys from an object.
 */
export function pick<T extends Record<string, unknown>, K extends keyof T>(
	obj: T,
	...keys: K[]
): Pick<T, K> {
	const result = {} as Pick<T, K>;
	for (const key of keys) {
		if (key in obj) result[key] = obj[key];
	}
	return result;
}

/**
 * Omit specific keys from an object.
 */
export function omit<T extends Record<string, unknown>, K extends keyof T>(
	obj: T,
	...keys: K[]
): Omit<T, K> {
	const result = { ...obj };
	for (const key of keys) {
		delete result[key];
	}
	return result;
}

// ─────────────────────────────────────────────────────────────────────────────
// Nested data extraction utilities
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Extracts all values from a nested Record structure.
 */
export function extractRecordValues<T>(record: Record<string, T>): T[] {
	return Object.values(record);
}

/**
 * Flattens a nested array structure (one level).
 */
export function flattenOneLevel<T>(arrays: T[][]): T[] {
	return arrays.flat();
}

/**
 * Gets a nested value safely with a default.
 */
export function getNested<T>(obj: unknown, path: string[], defaultValue: T): T {
	let current: unknown = obj;
	for (const key of path) {
		if (current === null || current === undefined || typeof current !== 'object') {
			return defaultValue;
		}
		current = (current as Record<string, unknown>)[key];
	}
	return (current as T) ?? defaultValue;
}

/**
 * Sets a nested value safely, creating intermediate objects as needed.
 */
export function setNested<T>(obj: Record<string, unknown>, path: string[], value: T): void {
	let current = obj;
	for (let i = 0; i < path.length - 1; i++) {
		const key = path[i];
		if (!(key in current) || typeof current[key] !== 'object' || current[key] === null) {
			current[key] = {};
		}
		current = current[key] as Record<string, unknown>;
	}
	current[path[path.length - 1]] = value;
}

// ─────────────────────────────────────────────────────────────────────────────
// Deduplication utilities
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Deduplicates an array by a key function, keeping the first occurrence.
 */
export function deduplicateBy<T, K>(items: T[], keyFn: (item: T) => K): T[] {
	const seen = new Set<K>();
	const result: T[] = [];
	for (const item of items) {
		const key = keyFn(item);
		if (!seen.has(key)) {
			seen.add(key);
			result.push(item);
		}
	}
	return result;
}

/**
 * Deduplicates an array by a key function, keeping the last occurrence.
 */
export function deduplicateByLast<T, K>(items: T[], keyFn: (item: T) => K): T[] {
	const map = new Map<K, T>();
	for (const item of items) {
		map.set(keyFn(item), item);
	}
	return [...map.values()];
}

// ─────────────────────────────────────────────────────────────────────────────
// Sorting utilities
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Sorts an array by multiple keys in order of priority.
 */
export function sortBy<T>(items: T[], ...keyFns: Array<(item: T) => string | number>): T[] {
	return [...items].sort((a, b) => {
		for (const keyFn of keyFns) {
			const va = keyFn(a);
			const vb = keyFn(b);
			if (va < vb) return -1;
			if (va > vb) return 1;
		}
		return 0;
	});
}

/**
 * Sorts an array by a key function, with option for descending order.
 */
export function sortByKey<T, K extends string | number>(
	items: T[],
	keyFn: (item: T) => K,
	descending = false
): T[] {
	return [...items].sort((a, b) => {
		const va = keyFn(a);
		const vb = keyFn(b);
		if (va < vb) return descending ? 1 : -1;
		if (va > vb) return descending ? -1 : 1;
		return 0;
	});
}

// ─────────────────────────────────────────────────────────────────────────────
// Chunk and batch utilities
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Splits an array into chunks of the specified size.
 */
export function chunk<T>(items: T[], size: number): T[][] {
	const result: T[][] = [];
	for (let i = 0; i < items.length; i += size) {
		result.push(items.slice(i, i + size));
	}
	return result;
}

/**
 * Groups consecutive items by a key function.
 * Similar to partitionBy but only groups adjacent items with the same key.
 */
export function groupConsecutive<T, K>(
	items: T[],
	keyFn: (item: T) => K
): Array<{ key: K; items: T[] }> {
	if (items.length === 0) return [];

	const result: Array<{ key: K; items: T[] }> = [];
	let currentKey = keyFn(items[0]);
	let currentItems: T[] = [items[0]];

	for (let i = 1; i < items.length; i++) {
		const key = keyFn(items[i]);
		if (key === currentKey) {
			currentItems.push(items[i]);
		} else {
			result.push({ key: currentKey, items: currentItems });
			currentKey = key;
			currentItems = [items[i]];
		}
	}
	result.push({ key: currentKey, items: currentItems });
	return result;
}
