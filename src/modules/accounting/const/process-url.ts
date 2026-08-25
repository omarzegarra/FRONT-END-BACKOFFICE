const URL_OATUH = process.env.NEXT_PUBLIC_OAUTH_BASE_URL!
const clientId = process.env.NEXT_PUBLIC_OAUTH_CLIENT_ID! 
const logoutRedirect = process.env.NEXT_PUBLIC_API_URL_REDIRECT_URI_LOGOUT!
const redirectUriLogout = encodeURIComponent(logoutRedirect);
const ruta = `?client_id=${clientId}&post_logout_redirect_uri=${redirectUriLogout}`;
export const LOGOUT_URL = URL_OATUH + "logout" +ruta;