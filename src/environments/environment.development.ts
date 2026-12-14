/**
 * Ambiente de desenvolvimento.
 * A API .NET roda por padrão em http://localhost:5112 (perfil "http"
 * do launchSettings.json). Como o Angular roda em outra origem
 * (http://localhost:4200), a API precisa de CORS liberado para essa
 * origem — ou use o proxy de desenvolvimento (src/proxy.conf.json)
 * trocando apiBaseUrl para '' (vazio). Veja o README, seção CORS.
 */
export const environment = {
  production: false,
  apiBaseUrl: 'http://localhost:5112',
};
