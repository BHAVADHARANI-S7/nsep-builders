// Resolves files from /public so images work on any host, including sub-folders.
export const asset = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
