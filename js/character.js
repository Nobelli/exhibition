/* ============================================================
   角色详情页逻辑：读取 ?id= 渲染内容 + 背景切换 + 遮罩拉杆
   ============================================================ */
(function () {
  var S = window.SITE || {};
  var characters = S.characters || [];

  var params = new URLSearchParams(window.location.search);
  var id = params.get('id');
  var ch = null;
  for (var i = 0; i < characters.length; i++) {
    if (characters[i].id === id) { ch = characters[i]; break; }
  }

  if (!ch) {
    document.body.innerHTML =
      '<div style="position:fixed;inset:0;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:12px;color:#fff;font-family:sans-serif">' +
      '<div style="font-size:40px">🤔</div>' +
      '<div>没有找到这个角色</div>' +
      '<a href="index.html" style="color:#a5b4fc">← 返回索引页</a></div>';
    return;
  }

  document.title = ch.name + ' · 角色展览';
  document.body.setAttribute('data-watermark', ch.name);
  document.getElementById('barName').textContent = ch.name;

  var bgLayer = document.getElementById('bgLayer');
  var maskLayer = document.getElementById('maskLayer');
  var bgSwitch = document.getElementById('bgSwitch');
  var maskSlider = document.getElementById('maskSlider');
  var maskValue = document.getElementById('maskValue');

  function bgStyle(src) {
    var grad = 'linear-gradient(135deg, #2b3a67, #1a1f2e)';
    return src ? 'url("' + src + '"), ' + grad : grad;
  }

  /* 渲染顶部 hero */
  document.getElementById('avatar').style.backgroundImage = bgStyle(ch.avatar);
  document.getElementById('heroName').textContent = ch.name;
  document.getElementById('heroSubtitle').textContent = ch.subtitle || '';

  var tagsWrap = document.getElementById('tags');
  (ch.keywords || []).forEach(function (kw) {
    var t = document.createElement('span');
    t.className = 'tag';
    t.textContent = kw;
    tagsWrap.appendChild(t);
  });

  /* 渲染内容分区 */
  var sections = document.getElementById('sections');
  (ch.sections || []).forEach(function (sec) {
    var card = document.createElement('section');
    card.className = 'section-card glass';

    var head = document.createElement('div');
    head.className = 'section-head';
    head.innerHTML =
      '<span class="icon">' + (sec.icon || '•') + '</span><span>' +
      (sec.title || '') + '</span>';
    card.appendChild(head);

    if (sec.type === 'list') {
      var rows = document.createElement('div');
      rows.className = 'list-rows';
      (sec.items || []).forEach(function (it) {
        var row = document.createElement('div');
        row.className = 'list-row';
        row.innerHTML =
          '<span class="k">' + (it.label || '') + '</span>' +
          '<span class="v">' + (it.value || '——') + '</span>';
        rows.appendChild(row);
      });
      card.appendChild(rows);
    } else if (sec.type === 'gallery') {
      var g = document.createElement('div');
      g.className = 'gallery-grid';
      (sec.items || []).forEach(function (it) {
        var item = document.createElement('div');
        item.className = 'gallery-item';
        var photo = document.createElement('img');
        photo.className = 'photo';
        photo.src = it.src;
        photo.alt = it.caption || '';
        item.appendChild(photo);
        if (it.caption) {
          var cap = document.createElement('div');
          cap.className = 'caption';
          cap.textContent = it.caption;
          item.appendChild(cap);
        }
        g.appendChild(item);
      });
      card.appendChild(g);
        } else {
      // text 类型（默认），超过 500 字自动折叠
      var content = sec.content || '';
      var p = document.createElement('div');
      p.className = 'text-block';

      if (content.length > 500) {
        var preview = document.createElement('div');
        preview.className = 'text-preview';
        preview.textContent = content.slice(0, 500) + '…';

        var full = document.createElement('div');
        full.className = 'text-full';
        full.textContent = content;
        full.style.display = 'none';   // 全文默认隐藏

        var btn = document.createElement('button');
        btn.className = 'text-toggle';
        btn.type = 'button';
        btn.textContent = '展开全文 ▼';
        btn.addEventListener('click', function () {
          var open = full.style.display !== 'none';
          full.style.display = open ? 'none' : 'block';
          preview.style.display = open ? 'block' : 'none';
          btn.textContent = open ? '展开全文 ▼' : '收起 ▲';
        });

        p.appendChild(preview);
        p.appendChild(full);
        p.appendChild(btn);
      } else {
        p.textContent = content;
      }
      card.appendChild(p);
    }
    
    sections.appendChild(card);
  });

  /* 背景切换 */
  var bgs = ch.backgrounds || [];
  function renderBgButtons() {
    bgSwitch.innerHTML = '';
    if (!bgs.length) {
      bgSwitch.style.display = 'none';
      return;
    }
    bgs.forEach(function (b, idx) {
      var btn = document.createElement('button');
      btn.className = 'bg-btn' + (idx === 0 ? ' active' : '');
      btn.textContent = b.label || ('背景 ' + (idx + 1));
      btn.addEventListener('click', function () {
        setBg(idx);
      });
      bgSwitch.appendChild(btn);
    });
  }
  function setBg(idx) {
    bgLayer.style.backgroundImage = bgStyle(bgs[idx].src);
    var btns = bgSwitch.querySelectorAll('.bg-btn');
    for (var i = 0; i < btns.length; i++) {
      btns[i].classList.toggle('active', i === idx);
    }
  }
  renderBgButtons();
  if (bgs.length) setBg(0);

  /* 遮罩拉杆：0 ~ 0.85，对应 0% ~ 85% */
  function setMask(v) {
    maskLayer.style.opacity = v;
    maskValue.textContent = Math.round(v * 100) + '%';
  }
  maskSlider.addEventListener('input', function () {
    setMask(parseFloat(maskSlider.value));
  });
  maskSlider.value = '0.35';
  setMask(0.35);

  /* 卡片透明度拉杆：数值越小，卡片越透明 */
  var cardSlider = document.getElementById('cardSlider');
  var cardValue = document.getElementById('cardValue');
  function setCardAlpha(v) {
  document.documentElement.style.setProperty('--blur', v + 'px');   // ← 控制模糊，单位 px
  cardValue.textContent = Math.round(v) + 'px';
  }
  cardSlider.addEventListener('input', function () {
    setCardAlpha(parseFloat(cardSlider.value));
  });
  cardSlider.value = '20';
  setCardAlpha(20);
})();
