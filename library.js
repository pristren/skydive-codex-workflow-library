const playbooks = [
  {
    id: 'dev',
    category: 'Developers',
    title: 'Review and revise a UI',
    summary: 'Walk through a screen with Skydive, then turn one finding into a focused Codex edit.',
    keywords: 'development interface design code review revision responsive accessibility frontend',
    goal: 'Fix one obstacle in a local interface and leave a repeatable way to check the change. Try a sign-up form where a missing field is easy to overlook.',
    steps: [
      ['Define the pass condition', 'Open a local preview with dummy data. Choose one action and write down what should happen. For example, submitting an incomplete form should identify the missing field and let you correct it by keyboard.'],
      ['Walk the path with Skydive', 'Try the action at desktop and phone widths. Ask Skydive to point out where the path breaks. Record the starting state, keys or clicks, viewport width, and visible result. Pick one issue you can reproduce.'],
      ['Hand one change to Codex', 'Give Codex the reproduction steps, expected behavior, and project folder. Ask for the smallest edit that fits the existing components, plus a regression check. Keep unrelated files and dependencies out of scope.'],
      ['Replay the same path', 'Read the diff. Try the original failure again at both widths, then try the success path. Record what you saw and any checks you could not run before deciding whether to keep the edit.']
    ],
    prompt: `Skydive — In [local preview], use [dummy data] to try [one task] at [two viewport widths]. Start with the keyboard. I expect [observable outcome]. Show me one reproducible obstacle and describe the exact steps, expected result, and actual result. Stop before changing files or sending data.

After I confirm the issue, I’ll give this part to Codex:

Codex — In [project folder], address only [confirmed issue and reproduction steps]. Preserve [behavior to keep] and follow the existing component patterns. Add or describe a regression check, run the relevant available checks, and summarize the diff, results, and anything untested. Do not commit or deploy.`,
    checks: [
      'I reproduced the original issue and confirmed the fix at both widths.',
      'I completed the task by keyboard with visible focus, including recovery from an error.',
      'I checked the diff for unrelated changes and reviewed the actual test output or recorded why a check was skipped.'
    ]
  },
  {
    id: 'business',
    category: 'Small business',
    title: 'Write a sourced brief',
    summary: 'Compare options and back a recommendation with links to primary sources.',
    keywords: 'research small businesses pricing vendor decision evidence links citations comparison',
    goal: 'Give a small business owner a one-page decision brief. For example, decide which of two booking tools fits a two-person salon that needs reminders and a shared calendar.',
    steps: [
      ['Frame the decision', 'List the options, location, currency, monthly budget, and must-haves. Define a deal-breaker, such as paying for an annual plan when you need monthly billing.'],
      ['Collect evidence with Skydive', 'Start with public pricing and help pages for each option. For each claim, capture the exact page link, section, access date, and a short supporting passage. Mark anything you cannot verify as unknown.'],
      ['Compare like with like', 'Use the same staff count, booking volume, and billing period. Separate included features from paid add-ons. Show the arithmetic for any estimate and flag missing fees or conflicting terms.'],
      ['Draft for the owner', 'Lead with the decision and why it fits. Follow with a compact comparison, linked evidence, one trade-off, and the open question most likely to change the recommendation. Keep it as a draft for review.']
    ],
    prompt: `Skydive — Help me choose between [option A] and [option B] for [business, region, and team size]. Our budget is [amount, currency, and period]. We need [must-haves] at [expected volume].

Use public first-party pricing and support pages. For each material claim, record the URL, section, date checked, and a short supporting passage. Show calculations on the same billing basis. Flag gaps and conflicting information. Pause for my review of the evidence.

Then draft a one-page brief with a recommendation, linked comparison, trade-off, and one question that could change the decision. If the evidence is insufficient, say what to verify next. Do not sign up, purchase, or send anything.`,
    checks: [
      'I opened each citation and confirmed it supports the nearby claim for my region and plan.',
      'I recalculated totals using the same currency, billing period, team size, and usage assumptions.',
      'I checked that the recommendation respects my deal-breakers and makes unknown costs and trade-offs clear.'
    ]
  },
  {
    id: 'education',
    category: 'Educators',
    title: 'Build a lesson plan',
    summary: 'Turn a learning goal into a timed lesson with guided practice and an exit ticket.',
    keywords: 'teachers teaching education class students classroom activity assessment math grade',
    goal: 'Plan a lesson that makes one skill visible. For example, have students show why 1/2 and 2/4 are equivalent using equal-sized paper strips, then explain a new pair independently.',
    steps: [
      ['Set a learning target', 'Choose a grade, time limit, materials, and one thing students should be able to do alone. Open a curriculum excerpt you can share and leave student records out.'],
      ['Design the exit ticket first', 'Ask Skydive to draft one fresh problem with an answer key and a criterion for success. For fractions, try 2/3 and 4/6. Require a diagram and an explanation of why the wholes must be the same size.'],
      ['Work backward into activities', 'For a 40-minute lesson, try 5 minutes to recall prior knowledge, 10 to model, 15 for paired practice, 5 to discuss mistakes, and 5 for the exit ticket. Include setup and transitions in those blocks.'],
      ['Rehearse and adapt', 'Try the activity using the materials on hand. Plan a response to one misconception, such as comparing parts of different-sized wholes. Add a scaffold and an extension, then separate student instructions from teacher notes.']
    ],
    prompt: `Skydive — Use [approved curriculum excerpt] to help me plan a [duration] lesson for [grade or age group]. Students should independently [observable skill]. They already know [prior knowledge]. We have [materials and access needs].

Propose an exit ticket, worked answer, and success criterion first. Pause so I can check alignment. Then build a timed sequence with a model, guided practice, independent work, and transitions. Include one likely misconception, a question to uncover it, a scaffold, and an extension.

Separate student-facing instructions from my teaching notes and answer key. Flag assumptions. Use no student records and leave the plan unpublished.`,
    checks: [
      'I matched the exit ticket to the learning target and solved it independently to verify the key.',
      'I rehearsed the activity and checked that materials, setup, and transitions fit the time available.',
      'I reviewed the language and access needs of my class and removed answers and private details from student materials.'
    ]
  }
];

const $ = selector => document.querySelector(selector);
const icon = name => `<svg class="icon" aria-hidden="true"><use href="#${name}"/></svg>`;
const cards = $('#cards');
const reader = $('#reader');
const content = $('#content');
const query = $('#query');
const categories = document.querySelectorAll('[data-category]');
const checked = new Set();
let category = 'all';
let opener;
let copyTimer;

const entries = playbooks.map(book => {
  const card = document.createElement('article');
  card.className = book.id;
  card.innerHTML = `
    <div class="cover" aria-hidden="true">${artwork[book.id]}</div>
    <div class="card-body">
      <div class="audience">${book.category}</div>
      <h2>${book.title}</h2>
      <p>${book.summary}</p>
      <button aria-label="Open playbook — ${book.title}" aria-haspopup="dialog">Open playbook ${icon('arrow')}</button>
    </div>`;
  const trigger = card.querySelector('button');
  trigger.addEventListener('click', () => openReader(trigger, book));
  cards.append(card);
  const words = tokenize(Object.values(book).flat(2).join(' '));
  return { card, id: book.id, words };
});

function tokenize(text) {
  return text.toLowerCase().match(/[a-z0-9]+/g) || [];
}

function filter() {
  const terms = tokenize(query.value);
  let visible = 0;
  for (const { card, id, words } of entries) {
    card.hidden = (category !== 'all' && category !== id) || !terms.every(term => words.some(word => word.startsWith(term)));
    if (!card.hidden) visible++;
  }
  $('#count').textContent = `${visible} playbook${visible === 1 ? '' : 's'} found`;
  $('#empty').hidden = visible !== 0;
  $('#clear').hidden = !query.value;
  $('kbd').hidden = !!query.value;
}

function selectCategory(id) {
  category = id;
  categories.forEach(button => button.setAttribute('aria-pressed', button.dataset.category === id));
  filter();
}

categories.forEach(button => button.addEventListener('click', () => selectCategory(button.dataset.category)));
query.addEventListener('input', filter);
$('#clear').addEventListener('click', () => {
  query.value = '';
  filter();
  query.focus();
});
$('#reset').addEventListener('click', () => {
  query.value = '';
  selectCategory('all');
  categories[0].focus();
});
if (/Mac|iPhone|iPad/.test(navigator.platform)) $('kbd').textContent = '⌘ K';
document.addEventListener('keydown', event => {
  if (reader.open || event.shiftKey || event.altKey || event.isComposing) return;
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    query.focus();
  }
});
filter();

function openReader(trigger, book) {
  opener = trigger;
  const label = $('#section-label');
  label.className = book ? 'audience ' + book.id : '';
  label.textContent = book ? book.category : 'Skydive + Codex';
  $('#jump').hidden = !book;
  if (book) {
    content.innerHTML = `
      <h2 id="reader-title" tabindex="-1">${book.title}</h2>
      <h3>Goal</h3><p class="goal">${book.goal}</p>
      <h3 id="steps-title" tabindex="-1">Steps</h3>
      <ol class="steps">${book.steps.map(([title, body]) => `<li><strong>${title}</strong>${body}</li>`).join('')}</ol>
      <section class="starter" aria-labelledby="prompt-title">
        <div><h3 id="prompt-title" tabindex="-1">Starter prompt</h3>
        <button class="solid" id="copy-prompt">${icon('copy')}Copy prompt</button></div>
        <span role="status" id="copy-status" class="sr"></span>
        <p id="prompt" tabindex="0"></p>
      </section>
      <div class="checks-header">
        <h3 id="checks-title" tabindex="-1" aria-describedby="checks-note">Human verification</h3>
        <button type="button" id="reset-checks" aria-controls="checklist">${icon('undo')}Reset checks</button>
      </div>
      <p id="checks-note">Checks stay marked when you reopen this playbook. Reset clears only this list. Reloading the page clears all lists.</p>
      <span id="checks-status" class="sr" role="status"></span>
      <div class="checks" id="checklist" role="group" aria-labelledby="checks-title">${book.checks.map((item, index) => {
        const key = book.id + index;
        return `<label><input type="checkbox" value="${key}" ${checked.has(key) ? 'checked' : ''}>${item}</label>`;
      }).join('')}</div>`;
    if (book.id === 'dev') $('.steps').after($('#search-example').content.cloneNode(true));
    $('#prompt').textContent = book.prompt;
    $('#copy-prompt').addEventListener('click', copyPrompt);
    const checklist = $('#checklist');
    const reset = $('#reset-checks');
    const status = $('#checks-status');
    function updateReset() {
      reset.setAttribute('aria-disabled', !checklist.querySelector(':checked'));
    }
    updateReset();
    checklist.addEventListener('change', ({ target }) => {
      if (target.checked) checked.add(target.value);
      else checked.delete(target.value);
      status.textContent = '';
      updateReset();
    });
    reset.addEventListener('click', () => {
      if (reset.getAttribute('aria-disabled') === 'true') return;
      for (const input of checklist.querySelectorAll('input')) {
        input.checked = false;
        checked.delete(input.value);
      }
      updateReset();
      status.textContent = 'Checks reset for ' + book.title + '.';
    });
  } else {
    content.replaceChildren($('#instructions').content.cloneNode(true));
  }
  reader.showModal();
  reader.scrollTop = 0;
}

async function copyPrompt(event) {
  const button = event.currentTarget;
  const prompt = $('#prompt');
  const status = $('#copy-status');
  clearTimeout(copyTimer);
  button.innerHTML = icon('copy') + 'Copy prompt';
  status.textContent = '';
  try {
    await navigator.clipboard.writeText(prompt.textContent);
  } catch {
    if (!reader.open || !button.isConnected) return;
    // Some browsers restrict Clipboard API access on local file URLs.
    prompt.focus({ preventScroll: true });
    const selection = window.getSelection();
    selection.selectAllChildren(prompt);
    let copied = false;
    try { copied = document.execCommand('copy'); } catch { /* Keep manual selection. */ }
    if (!copied) {
      status.className = 'manual';
      status.textContent = 'Prompt selected. Use ⌘C or Ctrl+C, or choose Copy from the selection menu.';
      return;
    }
    selection.removeAllRanges();
    button.focus({ preventScroll: true });
  }
  if (!reader.open || !button.isConnected) return;
  button.innerHTML = icon('tick') + 'Copied';
  status.className = 'sr';
  status.textContent = 'Prompt copied to the clipboard.';
  copyTimer = setTimeout(() => {
    button.innerHTML = icon('copy') + 'Copy prompt';
    status.textContent = '';
  }, 2200);
}

$('#jump').addEventListener('click', event => {
  if (!event.target.dataset.jump) return;
  const heading = document.getElementById(event.target.dataset.jump);
  heading.focus({ preventScroll: true });
  heading.scrollIntoView({ block: 'start' });
});
$('#help').addEventListener('click', event => openReader(event.currentTarget));
$('#close').addEventListener('click', () => reader.close());
reader.addEventListener('close', () => opener.focus({ preventScroll: true }));
reader.addEventListener('click', event => {
  if (event.target !== reader) return;
  const box = reader.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right ||
      event.clientY < box.top || event.clientY > box.bottom) reader.close();
});
