// The FAQ's answers start closed. A link to one question, from elsewhere or from its own
// "#", opens its answer, and printing opens them all.

function find(hash) {
  let id = hash.slice(1);
  try {
    id = decodeURIComponent(id);
  } catch (error) {
    // Not a valid escape, so not one of ours.
  }
  const target = document.getElementById(id);
  return target && target.closest('.faq');
}

export function initFaq() {
  const reveal = (hash) => {
    const question = find(hash);
    if (question) question.open = true;
  };
  window.addEventListener('hashchange', () => reveal(window.location.hash));
  // A link to the question already in the address changes no hash.
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (link) reveal(link.hash);
  });
  reveal(window.location.hash);

  let closed = [];
  window.addEventListener('beforeprint', () => {
    closed = Array.from(document.querySelectorAll('.faq:not([open])'));
    closed.forEach((question) => { question.open = true; });
  });
  window.addEventListener('afterprint', () => {
    closed.forEach((question) => { question.open = false; });
    closed = [];
  });
}
