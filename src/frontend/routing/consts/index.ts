const AUTH_ROUTES = {
  SIGN_IN: () => '/auth/sign-in',
  SIGN_UP: () => '/auth/sign-up',
};

const ERROR_ROUTES = {
  UNAUTHORIZED: () => '/401',
  FORBIDDEN: () => '/403',
  NOT_FOUND: () => '/404',
  MAINTENANCE: () => '/503',
  GENERAL: () => '/500',
};

export const ROUTES = {
  HOME: () => '/',
  AUTH: AUTH_ROUTES,
  ERROR: ERROR_ROUTES,
};

export const ROUTE_TITLES: Record<string, string> = {
  [ROUTES.HOME()]: 'Home',
  [ROUTES.AUTH.SIGN_IN()]: 'Sign In',
  [ROUTES.AUTH.SIGN_UP()]: 'Sign Up',
  [ROUTES.ERROR.UNAUTHORIZED()]: 'Unauthorized',
  [ROUTES.ERROR.FORBIDDEN()]: 'Forbidden',
  [ROUTES.ERROR.NOT_FOUND()]: 'Not Found',
  [ROUTES.ERROR.MAINTENANCE()]: 'Maintenance',
  [ROUTES.ERROR.GENERAL()]: 'General',
};
