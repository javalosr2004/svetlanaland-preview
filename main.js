// Ages are computed from the birth date so the stair tags never go stale.
for (const el of document.querySelectorAll('[data-age]')) {
  const days = Math.floor((Date.now() - new Date(el.dataset.age + 'T12:00:00')) / 86400000);
  el.textContent = `${Math.floor(days / 7)} wks`;
}

// Use the iOS Messages separator for prefilled texts on iPhones and iPads.
if (/iPhone|iPad|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) {
  for (const link of document.querySelectorAll('.card a[href^="sms:"]')) {
    link.href = link.href.replace('?body=', '&body=');
  }
}

const form = document.querySelector('.ask');
// Concept only: the form never sends anything.
form.addEventListener('submit', (e) => {
  e.preventDefault();
  form.querySelector('.form-note').hidden = false;
});
