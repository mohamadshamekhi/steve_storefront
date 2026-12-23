export const VISITOR_COOKIE = 'steve_visitor_id';

/**
 * The API counts an article view per `steve_visitor_id`. Renders on our own server (ISR, images) all
 * use this one fixed id, so they never add views; real visitors are counted by `/api/article-view`.
 */
export const SERVER_VISITOR_HEADERS = { Cookie: `${VISITOR_COOKIE}=storefront-server` };
