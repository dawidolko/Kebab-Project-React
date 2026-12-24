/* Opens the shared accessibility panel, which lives outside the application. */
export function openAccessibility() {
  const toggle = document.querySelector('.a11yp__toggle');
  if (!toggle) return;
  /* The panel closes on a press outside it, so it opens after the present press has ended. */
  window.setTimeout(() => {
    if (toggle.getAttribute('aria-expanded') !== 'true') toggle.click();
  });
}

/** Where the round button of the panel is hidden, closing it returns focus to the header. */
export function returnFocusFromPanel() {
  const giveBack = (event) => {
    const closes = event.type === 'keydown' ? event.key === 'Escape' : event.target.closest?.('.a11yp__close');
    const toggle = document.querySelector('.a11yp__toggle');
    if (!closes || toggle?.getAttribute('aria-expanded') !== 'true') return;
    if (getComputedStyle(toggle).display !== 'none') return;
    window.setTimeout(() => {
      [...document.querySelectorAll('[data-open-accessibility]')].find((button) => button.offsetParent)?.focus();
    });
  };
  document.addEventListener('keydown', giveBack, true);
  document.addEventListener('click', giveBack, true);
  return () => {
    document.removeEventListener('keydown', giveBack, true);
    document.removeEventListener('click', giveBack, true);
  };
}
