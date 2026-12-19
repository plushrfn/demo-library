const connectForm = document.getElementById('connect-form');
const selectionError = document.getElementById('selection-error');

const demoForm = document.querySelector('form[data-pdv-form]');
if (demoForm) {
  const result = demoForm.querySelector('output');
  demoForm.addEventListener('submit', (event) => {
    event.preventDefault();
    result.hidden = false;
  });
  demoForm.addEventListener('input', () => {
    result.hidden = true;
  });
}

if (connectForm && selectionError) {
  connectForm.addEventListener('submit', (event) => {
    if (!connectForm.querySelector('input[name="scope"]:checked')) {
      event.preventDefault();
      selectionError.textContent = 'Выберите хотя бы одно поле для запроса.';
      selectionError.classList.remove('hidden');
    }
  });
  connectForm.addEventListener('change', () => {
    selectionError.classList.add('hidden');
    selectionError.textContent = '';
  });
}

const storageKey = 'library:choice';
const summary = document.getElementById('choice');
if (summary) {
  try {
    const saved = sessionStorage.getItem(storageKey);
    if (saved) {
      summary.querySelector('strong').textContent = saved;
      summary.hidden = false;
    }
  } catch { /* Storage is optional in private browsing. */ }
}

const search = document.getElementById('search');
if (search) {
  const books = [...document.querySelectorAll('.book')];
  const normalize = text => text.toLowerCase().replaceAll('ё', 'е').trim();
  search.addEventListener('input', () => {
    const query = normalize(search.value);
    for (const book of books) {
      const title = book.querySelector('h2').textContent;
      const author = book.querySelector('p').textContent;
      book.hidden = !normalize(title + ' ' + author).includes(query);
    }
    document.getElementById('empty').hidden = books.some(book => !book.hidden);
  });
}

for (const link of document.querySelectorAll('[data-choice]')) {
  link.addEventListener('click', () => {
    const choice = 'Книга «' + link.dataset.choice + '»';
    try {
      sessionStorage.setItem(storageKey, choice);
    } catch { /* Allow navigation when storage is disabled. */ }
  });
}
