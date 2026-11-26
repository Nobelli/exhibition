/* ============================================================
   索引页逻辑：渲染角色卡片 + 搜索过滤
   ============================================================ */
(function () {
  var S = window.SITE || {};
  var characters = S.characters || [];
  var grid = document.getElementById('cardGrid');
  var input = document.getElementById('searchInput');
  var count = document.getElementById('searchCount');
  var empty = document.getElementById('emptyHint');

  function bgStyle(src) {
    var grad = 'linear-gradient(135deg, #2b3a67, #1a1f2e)';
    return src ? 'url("' + src + '"), ' + grad : grad;
  }

  function render(list) {
    grid.innerHTML = '';
    if (!list.length) {
      empty.hidden = false;
      count.textContent = '0 / ' + characters.length;
      return;
    }
    empty.hidden = true;
    count.textContent = list.length + ' / ' + characters.length;

    list.forEach(function (ch) {
      var card = document.createElement('div');
      card.className = 'char-card glass';
      card.setAttribute('role', 'button');
      card.tabIndex = 0;

      var thumb = document.createElement('div');
      thumb.className = 'thumb';
      thumb.style.backgroundImage = bgStyle(ch.cover);

      var info = document.createElement('div');
      info.className = 'info';

      var name = document.createElement('div');
      name.className = 'name';
      name.textContent = ch.name;

      var sub = document.createElement('div');
      sub.className = 'subtitle';
      sub.textContent = ch.subtitle || '';

      info.appendChild(name);
      info.appendChild(sub);
      card.appendChild(thumb);
      card.appendChild(info);

      var go = function () {
        window.location.href = 'character.html?id=' + encodeURIComponent(ch.id);
      };
      card.addEventListener('click', go);
      card.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); }
      });

      grid.appendChild(card);
    });
  }

  function search() {
    var q = (input.value || '').trim().toLowerCase();
    if (!q) { render(characters); return; }
    var result = characters.filter(function (ch) {
      var hay = [ch.name, ch.subtitle, (ch.keywords || []).join(' ')].join(' ').toLowerCase();
      return q.split(/\s+/).every(function (word) {
        return hay.indexOf(word) !== -1;
      });
    });
    render(result);
  }

  input.addEventListener('input', search);
  render(characters);
})();
