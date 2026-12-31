// The live part of the demo. Without it, or without the backend, the saved examples still work.
(() => {
  const local = ['localhost', '127.0.0.1'].includes(location.hostname);
  const api = local ? 'http://127.0.0.1:8010' : document.body.dataset.api;

  const state = document.getElementById('state');
  const form = document.getElementById('ask');
  const box = document.getElementById('question');
  const button = form.querySelector('button');
  const count = document.getElementById('count');
  const reply = document.getElementById('reply');

  const starter = document.getElementById('starter');

  const WAKE_LIMIT = 150_000; // ms, the free server needs about a minute
  const OFF = 'The live demo is not available right now. The saved examples below still work.';

  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  };
  const pause = ms => new Promise(done => setTimeout(done, ms));

  function show(name, text) {
    state.dataset.state = name;
    state.textContent = text;
    box.disabled = button.disabled = name !== 'ready';
    if (name === 'off' && api) {
      const again = el('button', '', 'Try again');
      again.type = 'button';
      again.addEventListener('click', wake);
      state.append(again);
    }
  }

  async function wake() {
    if (!api) return show('off', OFF);
    show('waking', 'Starting the live demo, about a minute.');
    const start = Date.now();
    while (Date.now() - start < WAKE_LIMIT) {
      try {
        const answer = await fetch(`${api}/health`, { cache: 'no-store', signal: AbortSignal.timeout(75_000) });
        if (answer.ok && (await answer.json()).status === 'ready') return show('ready', 'The live demo is ready.');
      } catch { /* still starting */ }
      await pause(4000);
    }
    show('off', OFF);
  }

  function withReferences(text, lang) {
    const line = el('p', 'answer');
    line.lang = lang;
    for (const part of text.split(/(\[\d+\])/)) {
      line.append(/^\[\d+\]$/.test(part) ? el('span', 'ref', part) : part);
    }
    return line;
  }

  function source(item) {
    const box = el('details');
    const title = el('summary');
    title.append(el('b', '', `[${item.number}]`), `${item.title} › ${item.heading}`);
    title.append(el('i', '', item.lang === 'fr' ? 'page in French' : 'page in English'));
    const text = el('p', '', item.text);
    text.lang = item.lang;
    box.append(title, text);
    return box;
  }

  const NOTES = {
    daily_limit: 'The live demo has reached its limit of 100 questions for today. It opens again at midnight UTC.',
    unavailable: 'The AI model is not answering right now.',
  };
  const PROBLEMS = {
    visitor_limit: 'You have reached the limit for one visitor: 5 questions a minute and 20 a day. Please try again later.',
    invalid_question: 'Please write a question of 1 to 300 characters.',
    too_long: 'Please write a question of 1 to 300 characters.',
  };

  function showReply(question, body) {
    const parts = [el('p', 'asked', question)];
    if (NOTES[body.status]) parts.push(el('p', 'small', NOTES[body.status]));
    parts.push(withReferences(body.answer, body.lang));
    const used = body.status === 'answered' ? body.sources.filter(s => s.cited) : NOTES[body.status] ? body.sources : [];
    if (used.length) {
      const list = el('div', 'sources');
      list.append(...used.map(source));
      parts.push(list);
    }
    if (body.status === 'answered') parts.push(el('p', 'small', 'Written by an AI model. It can be wrong: open the source to check.'));
    reply.replaceChildren(...parts);
  }

  box.addEventListener('input', () => { count.textContent = `${box.value.length} / 300`; });
  box.addEventListener('keydown', event => {
    if (event.key === 'Enter' && !event.shiftKey && !event.isComposing) {
      event.preventDefault();
      form.requestSubmit();
    }
  });

  form.addEventListener('submit', async event => {
    event.preventDefault();
    const question = box.value.trim();
    if (!question || button.disabled) return;
    box.disabled = button.disabled = true;
    const example = starter.querySelector('article');
    if (example) {
      example.className = 'panel';
      document.getElementById('example-list').prepend(example);
      starter.replaceChildren();
    }
    reply.replaceChildren(el('p', 'small', 'Searching the help pages…'));
    try {
      const answer = await fetch(`${api}/ask`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question }),
        signal: AbortSignal.timeout(75_000),
      });
      const body = await answer.json();
      if (answer.ok) showReply(question, body);
      else if (PROBLEMS[body.error]) reply.replaceChildren(el('p', 'small', PROBLEMS[body.error]));
      else throw new Error('unavailable');
      box.disabled = button.disabled = false;
    } catch {
      reply.replaceChildren();
      show('off', OFF);
    }
  });

  wake();
})();
