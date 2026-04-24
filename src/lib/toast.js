'use client';

/**
 * showToast(message, type)
 * Matches the original main.js toast behaviour.
 * type: 'success' | 'default'
 */
export function showToast(message, type = 'default') {
  if (typeof document === 'undefined') return;
  const toast = document.createElement('div');
  toast.className = `toast ${type === 'success' ? 'success' : 'default'} enter`;
  toast.textContent = message;
  document.body.appendChild(toast);
  requestAnimationFrame(() => {
    toast.classList.remove('enter');
    toast.classList.add('show');
  });
  setTimeout(() => {
    toast.classList.remove('show');
    toast.classList.add('enter');
    setTimeout(() => toast.remove(), 320);
  }, 3500);
}
