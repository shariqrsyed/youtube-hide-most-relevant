// Hides the "Most Relevant" shelf on the YouTube subscriptions page.
// Uses an efficient MutationObserver to handle YouTube's dynamic (SPA) page loads with zero delay.

const SECTION_SELECTORS = [
  'ytd-rich-section-renderer',
  'ytd-item-section-renderer',
  'ytd-shelf-renderer',
  'ytd-rich-shelf-renderer',
].join(', ');

function hideMostRelevantSection() {
  if (!location.pathname.startsWith('/feed/subscriptions')) return;

  // Only query section container elements for title headers
  document.querySelectorAll(SECTION_SELECTORS).forEach(section => {
    const titleEl = section.querySelector('#title, h2, [role="heading"]');
    if (!titleEl) return;

    const text = titleEl.textContent.trim().toLowerCase();
    if (text === 'most relevant' && section.style.display !== 'none') {
      section.style.display = 'none';
    }
  });
}

// Run immediately on any mutation that adds new nodes
function onMutation(mutations) {
  if (mutations.some(m => m.addedNodes.length > 0)) {
    hideMostRelevantSection();
  }
}

// Run once immediately in case the page is already rendered, then watch for changes.
hideMostRelevantSection();
new MutationObserver(onMutation).observe(document.body, { childList: true, subtree: true });
