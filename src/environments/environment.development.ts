// Local values. Used by `ng serve`.
// Dev realm users and passwords: docs/interview-prep/DEV_REALM.md
export const environment = {
  production: false,
  apiUrl: 'https://localhost:44364/api/',
  auth: {
    issuer: 'http://localhost:8080/realms/baiganio-dev',
    clientId: 'baiganio-web',
    audience: 'bgapi-api',
    requireHttps: false, // dev Keycloak runs on plain http
  },
};
