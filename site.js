// Сегодняшний день в графике (по Москве) и поиск по прайсу. Данные никуда не отправляются.
(function () {
  var day = new Intl.DateTimeFormat('en-US', { weekday: 'short', timeZone: 'Europe/Moscow' }).format(new Date());
  var row = document.querySelector('[data-day="' + day + '"]');
  if (row) { row.className += ' today'; row.cells[0].textContent += ', сегодня'; }

  var input = document.querySelector('.search');
  if (!input) return;
  var norm = function (s) { return s.toLowerCase().replace(/ё/g, 'е'); };
  input.addEventListener('input', function () {
    var words = norm(input.value).split(/\s+/).filter(Boolean), any = false;
    document.querySelectorAll('.psec').forEach(function (sec) {
      var shown = 0;
      sec.querySelectorAll('li').forEach(function (li) {
        var text = norm(li.textContent);
        li.hidden = !words.every(function (w) { return text.indexOf(w) > -1; });
        if (!li.hidden) shown++;
      });
      sec.hidden = !shown; any = any || shown > 0;
    });
    document.querySelector('.none').hidden = any;
  });
})();
