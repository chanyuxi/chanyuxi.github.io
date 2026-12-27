// These are static segments under /post, so a post using one of them would
// be unreachable. The server suffixes them instead of rejecting the save.
export const RESERVED_POST_SLUGS = new Set(['editor', 'entrance', 'mine'])

// Abuse ceiling: any verified user can keep this many posts before the
// create endpoint starts rejecting new ones.
export const MAX_POSTS_PER_USER = 100
