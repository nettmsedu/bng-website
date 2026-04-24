'use client';

const TOKEN_KEY = 'bng_token';
const MEMBER_KEY = 'bng_member';

export const Auth = {
  isLoggedIn() {
    if (typeof window === 'undefined') return false;
    return !!window.localStorage.getItem(TOKEN_KEY);
  },
  login(token, member) {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(TOKEN_KEY, token || 'demo_token');
    if (member) window.localStorage.setItem(MEMBER_KEY, JSON.stringify(member));
  },
  logout(redirect = '/') {
    if (typeof window === 'undefined') return;
    window.localStorage.removeItem(TOKEN_KEY);
    window.localStorage.removeItem(MEMBER_KEY);
    window.location.href = redirect;
  },
  getToken() {
    if (typeof window === 'undefined') return null;
    return window.localStorage.getItem(TOKEN_KEY);
  },
  getMember() {
    if (typeof window === 'undefined') return null;
    try {
      return JSON.parse(window.localStorage.getItem(MEMBER_KEY));
    } catch {
      return null;
    }
  },
};

export default Auth;
