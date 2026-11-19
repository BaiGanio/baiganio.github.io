// Settings for BGAPI (TeamKepler/BGAPI). Run it locally on https://localhost:44364.
// idsUrl: the old IdentityServer is gone. BGAPI now uses Keycloak. Empty = skip the client token step.
export const apiConfig = {
  apiUrl: 'https://localhost:44364/api/',
  idsUrl: '',
  identityServerClientCredentials: {
    client_id: 'baiganio-client',
    client_secret: 'undefined',
    scope: 'scope.bgapi',
    grant_type: 'client_credentials',
  },
  identityServerUserCredentials: {
    client_id: 'baiganio-user',
    client_secret: 'undefined',
    scope: 'scope.bgapi',
    grant_type: 'password',
  },
};
