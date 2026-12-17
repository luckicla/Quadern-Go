const $ = id => document.getElementById(id);

for (let n = 1; n <= 31; n++) {
  const d = document.createElement('span');
  d.textContent = n;
  if (n < 17 && n % 7 !== 5 && n % 7 !== 6) d.className = 'ok';
  if (n === 17) d.id = 'hoy';
  $('mes').append(d);
}

function ver(agenda) {
  $('dia').hidden = agenda;
  $('agenda').hidden = !agenda;
  $('titulo').textContent = agenda ? 'Agenda' : '‹ Agenda';
  $('hoy').classList.toggle('nuevo', agenda);
  $('hecho').textContent = agenda ? 'Hores desades' : '';
}

$('guardar').onclick = () => {
  $('guardar').disabled = true;
  $('guardar').textContent = 'Desant…';
  setTimeout(() => {
    $('guardar').disabled = false;
    $('guardar').textContent = 'Emmagatzemar';
    ver(true);
    $('otra').focus({ preventScroll: true });
  }, 600);
};

$('otra').onclick = () => {
  ver(false);
  $('guardar').focus({ preventScroll: true });
};
