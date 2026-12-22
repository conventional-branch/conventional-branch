// A link to one question, from elsewhere or from its own "#", opens the answer.
export function initFaq() {
  const reveal = () => {
    const target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
    const question = target && target.closest('.faq');
    if (question) question.open = true;
  };
  window.addEventListener('hashchange', reveal);
  reveal();
}
