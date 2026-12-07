(() => {
  const form = document.getElementById('contactForm');
  const status = document.getElementById('formStatus');
  const button = form.querySelector('button[type="submit"]');
  const topics = form.querySelectorAll('[data-message-tip]');
  const tip = document.getElementById('messageTip');
  const defaultTip = tip.textContent;

  const selectTopic = (selected) => {
    topics.forEach((topic) => topic.setAttribute('aria-pressed', topic === selected));
    tip.textContent = selected?.dataset.messageTip || defaultTip;
  };

  topics.forEach((topic) => topic.addEventListener('click', () => {
    selectTopic(topic.getAttribute('aria-pressed') === 'true' ? null : topic);
  }));

  // same rules as server/routes.js (the server is the one that counts)
  const rules = {
    name: (v) => (v.length >= 2 ? '' : 'Please enter your name.'),
    email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : 'Please enter a valid email.'),
    message: (v) => (v.length >= 10 ? '' : 'Message must be at least 10 characters.'),
  };

  const check = (field) => {
    const error = rules[field.name](field.value.trim());
    field.setAttribute('aria-invalid', !!error);
    document.getElementById(`e-${field.name}`).textContent = error;
    return !error;
  };

  const say = (text, type = '') => {
    status.textContent = text;
    status.className = `form__status ${type}`;
  };

  // re-check a field as the user fixes it
  form.addEventListener('input', (e) => {
    if (e.target.getAttribute('aria-invalid') === 'true') check(e.target);
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fields = Object.keys(rules).map((name) => form.elements.namedItem(name));
    const bad = fields.filter((f) => !check(f));
    say('');
    if (bad.length) return bad[0].focus();

    button.disabled = true;
    button.textContent = 'Sending…';
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error);
      form.reset();
      selectTopic(null);
      fields.forEach((f) => f.removeAttribute('aria-invalid'));
      say("Thanks! Your message is in. We'll reply within a day.", 'is-ok');
    } catch (err) {
      // fetch throws TypeError when offline; its text isn't meant for users
      say((!(err instanceof TypeError) && err.message) || "Couldn't send. Check your connection and try again.", 'is-error');
    } finally {
      button.disabled = false;
      button.textContent = 'Send message';
    }
  });
})();
