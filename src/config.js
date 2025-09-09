import urljoin from 'url-join';

// Load local dev env, or default to '/' for production and let host headers
// take care of it. We want '/' rather than blank as a default, or our requests
// will be relative and not absolute, and we'd make requests
// to http://.../blueprints/v1/blueprint etc., rather than http://.../v1/blueprint
const CONTRACT_ANALYZE_HOST = (process.env.NODE_ENV || '').startsWith(
  'development'
)
  ? 'http://localhost:8000'
  : '/';
const ACCOUNT_VERSION = 'v1';
const PLATFORM_VERSION = 'v1';

export default {
  ACCOUNT_GET: accountId =>
    urljoin(CONTRACT_ANALYZE_HOST, ACCOUNT_VERSION, 'accounts', accountId),
  REACT_APP_NODE_PATH: 'src/',
  NODE_PATH: 'src/',
  IS_PRODUCTION: process.env.NODE_ENV === 'production',
  COOKIES_DOMAIN: process.env.COOKIES_DOMAIN,
  DEFAULT_TIMEOUT: 10 * 1000,
  FETCH_POST_TIMEOUT_MS: 5 * 60 * 1000,
  FETCH_GET_TIMEOUT_MS: 10 * 1000,
  FETCH_GET_LONG_TIMEOUT_MS: 60 * 1000,
  LOGIN_ENDPOINT: urljoin(CONTRACT_ANALYZE_HOST, PLATFORM_VERSION, 'login-url'),
};
