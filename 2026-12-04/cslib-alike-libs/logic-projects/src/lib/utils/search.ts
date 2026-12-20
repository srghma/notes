/**
 * Generic search and filtering utilities.
 * Provides reusable fuzzy search and filter chain building.
 */
import Fuse from 'fuse.js';

// ─────────────────────────────────────────────────────────────────────────────
// Fuzzy search
// ─────────────────────────────────────────────────────────────────────────────

export interface SearchableItem {
	id: string;
}

export interface FuzzySearchConfig<T extends SearchableItem> {
	items: T[];
	keys: Array<{ name: string; weight?: number } | string>;
	threshold?: number;
}

/**
 * Creates a fuzzy search instance for a collection of items.
 */
export function createFuzzySearch<T extends SearchableItem>(config: FuzzySearchConfig<T>) {
	const fuse = new Fuse(config.items, {
		keys: config.keys,
		threshold: config.threshold ?? 0.3,
		includeScore: true,
		ignoreLocation: true
	});

	return {
		/** Search and return matching item IDs */
		searchIds(query: string): Set<string> {
			if (!query.trim()) return new Set(config.items.map((i) => i.id));
			const results = fuse.search(query.trim());
			return new Set(results.map((r) => r.item.id));
		},

		/** Search and return matching items */
		search(query: string): T[] {
			if (!query.trim()) return config.items;
			const results = fuse.search(query.trim());
			return results.map((r) => r.item);
		},

		/** Filter items by search query, returning only matches */
		filter(query: string): T[] {
			const ids = this.searchIds(query);
			return config.items.filter((item) => ids.has(item.id));
		}
	};
}

// ─────────────────────────────────────────────────────────────────────────────
// Filter chain building
// ─────────────────────────────────────────────────────────────────────────────

export type FilterFn<T> = (item: T) => boolean;

/**
 * Combines multiple filter functions with AND logic.
 * Filters are applied in order; an item passes only if all filters pass.
 */
export function andFilters<T>(...filters: FilterFn<T>[]): FilterFn<T> {
	return (item) => filters.every((f) => f(item));
}

/**
 * Combines multiple filter functions with OR logic.
 * Filters are applied in order; an item passes if any filter passes.
 */
export function orFilters<T>(...filters: FilterFn<T>[]): FilterFn<T> {
	return (item) => filters.some((f) => f(item));
}

/**
 * Creates a conditional filter that only applies when the condition is true.
 */
export function when<T>(condition: boolean, filter: FilterFn<T>): FilterFn<T> {
	return condition ? filter : () => true;
}

/**
 * Applies a series of filters to an array.
 */
export function applyFilters<T>(items: T[], ...filters: FilterFn<T>[]): T[] {
	return items.filter(andFilters(...filters));
}

// ─────────────────────────────────────────────────────────────────────────────
// Common filter builders
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Creates a filter for exact string matching on a field.
 */
export function matchField<T>(field: keyof T, value: T[keyof T]): FilterFn<T> {
	return (item) => item[field] === value;
}

/**
 * Creates a filter for "not equal" matching on a field.
 */
export function notMatchField<T>(field: keyof T, value: T[keyof T]): FilterFn<T> {
	return (item) => item[field] !== value;
}

/**
 * Creates a filter for checking if a field value is in a set.
 */
export function inSet<T, K extends keyof T>(field: K, values: Set<T[K]> | T[K][]): FilterFn<T> {
	const set = values instanceof Set ? values : new Set(values);
	return (item) => set.has(item[field]);
}

/**
 * Creates a filter for checking if a field value is NOT in a set.
 */
export function notInSet<T, K extends keyof T>(field: K, values: Set<T[K]> | T[K][]): FilterFn<T> {
	const set = values instanceof Set ? values : new Set(values);
	return (item) => !set.has(item[field]);
}

/**
 * Creates a filter for checking a numeric range on a field.
 */
export function inRange<T, K extends keyof T>(field: K, min: number, max: number): FilterFn<T> {
	return (item) => {
		const val = item[field];
		return typeof val === 'number' && val >= min && val <= max;
	};
}

/**
 * Creates a filter for checking if an array field contains a value.
 */
export function arrayContains<T, K extends keyof T>(
	field: K,
	value: T[K] extends (infer U)[] ? U : never
): FilterFn<T> {
	return (item) => {
		const arr = item[field];
		return Array.isArray(arr) && arr.includes(value);
	};
}

/**
 * Creates a filter for checking if an array field is non-empty.
 */
export function isNonEmpty<T, K extends keyof T>(field: K): FilterFn<T> {
	return (item) => {
		const arr = item[field];
		return Array.isArray(arr) && arr.length > 0;
	};
}

// ─────────────────────────────────────────────────────────────────────────────
// Search index building
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Builds a flattened text string from an item for search indexing.
 * Useful for creating searchable text from nested structures.
 */
export function buildSearchText(
	item: unknown,
	extractors: Array<(item: never) => string | string[]>
): string {
	const parts: string[] = [];
	for (const extract of extractors) {
		const result = extract(item as never);
		if (Array.isArray(result)) parts.push(...result);
		else if (result) parts.push(result);
	}
	return parts.join(' ');
}

/**
 * Creates a searchable flat item from a nested structure.
 */
export function flattenForSearch<T extends { id: string }>(
	item: T,
	extractors: Array<(item: T) => string | string[]>
): T & { _searchText: string } {
	return {
		...item,
		_searchText: buildSearchText(item, extractors as Array<(item: never) => string | string[]>)
	};
}
