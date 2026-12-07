export const base = `${import.meta.env.BASE_URL.replace(/\/$/, '')}/`;
export const url = (path = '') => `${base}${path.replace(/^\//, '')}`;
export const canonical = (path = '') => new URL(url(path), 'https://tooba-farooq627.github.io').href;
export const auctionLink = (view = 'catalog', stage?: string) =>
  `${url('work/auctionnow/')}?view=${view}${stage ? `&stage=${stage}` : ''}#architecture`;
