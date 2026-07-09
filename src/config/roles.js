export const ADMIN_EMAIL = 'dktoredev@gmail.com';

export const checkIsAdmin = (user) => user?.email === ADMIN_EMAIL;
