// Production values. Used by `ng build` (GitHub Pages).
// Nothing here is secret: the browser can see all of it anyway.
export const environment = {
  production: true,
  apiUrl: 'https://api.baiganio.io/api/',
  auth: {
    issuer: 'https://auth.baiganio.io/realms/baiganio',
    clientId: 'baiganio-web',
    audience: 'bgapi-api',
    requireHttps: true,
  },
};
