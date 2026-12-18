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
