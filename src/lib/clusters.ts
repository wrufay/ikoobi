import type { ClusterId } from '../types'

/**
 * The lists books are sorted into, in display order. The ids are colour names left over from
 * the original design. They are kept so libraries that are already saved keep working.
 */
export const CLUSTERS: ClusterId[] = ['silver', 'prussian', 'charcoal', 'honeydew', 'spruce']

/** Where a new book lands when no list is open. */
export const DEFAULT_CLUSTER: ClusterId = 'silver'
