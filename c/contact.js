function prepareLetter(form, answers = [], method = 'Звонок') {
  const data = new FormData(form);
  const lines = ['Здравствуйте! Прошу связаться со мной.', ...answers,
    'Способ связи — ' + method, data.get('name'), data.get('phone'), data.get('email'), data.get('msg')];
  const letter = lines.filter(Boolean).join('\n');
  let next = form.querySelector('.mail-step');
  if (!next) {
    next = document.createElement('div');
    next.className = 'mail-step';
    next.tabIndex = -1;
    next.innerHTML = '<strong>Черновик готов.</strong> Откройте почту и отправьте письмо. Если почта не настроена, скопируйте текст и отправьте его на sonel.buh@gmail.com.<textarea readonly aria-label="Текст письма"></textarea><a>Открыть почту</a>';
    form.append(next);
    form.addEventListener('input', () => next.hidden = true);
    form.querySelectorAll('.chips button').forEach(b => b.addEventListener('click', () => next.hidden = true));
  }
  next.hidden = false;
  next.querySelector('textarea').value = letter;
  next.querySelector('a').href = 'mailto:sonel.buh@gmail.com?subject=' + encodeURIComponent('Заявка на бухгалтерское обслуживание') + '&body=' + encodeURIComponent(letter);
  next.focus();
  next.scrollIntoView({block:'nearest'});
}
document.addEventListener('keydown', e => {
  const dialog = document.querySelector('#qz.open');
  if (!dialog || e.key !== 'Tab') return;
  const items = [...dialog.querySelectorAll('button,input:not([tabindex="-1"]),a,textarea')].filter(el=>el.getClientRects().length);
  const first = items[0], last = items.at(-1);
  if (e.shiftKey && document.activeElement === first) {e.preventDefault();last.focus()}
  else if (!e.shiftKey && document.activeElement === last) {e.preventDefault();first.focus()}
});
