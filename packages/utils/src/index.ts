export const buildApiUrl = (baseUrl: string, path: string) =>
  `${baseUrl.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
