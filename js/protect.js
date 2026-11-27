/* ============================================================
   防护脚本（防下载 / 防截图的“威慑”措施）
   ------------------------------------------------------------
   重要说明：纯静态网页无法真正阻止系统级截图或 DevTools 抓取。
   本脚本能做的是提高门槛：
   1. 禁用右键菜单、图片拖拽、另存/打印快捷键
   2. 图片改用 CSS 背景渲染，减少“图片另存为”
   3. 全站铺一层动态水印
   4. 页面切到后台 / 失去焦点时，用遮挡层盖住内容，
      这样后台截图只能截到遮挡层而不是角色内容
   ============================================================ */
(function () {
  var CONFIG = {
    hideOnBlur: true,        // 切后台/失焦时隐藏内容（默认开，可改为 false 关闭）
    blockShortcuts: true,    // 拦截另存/打印/开发者工具快捷键
    watermark: false,         // 是否铺水印
    watermarkText: "请勿截图" // 水印文字（会拼上角色名/站点名）
  };

  function protect() {
    if (document.body.classList.contains('protected')) return;
    document.body.classList.add('protected');
  }
  protect();

  /* 1. 禁用右键菜单 */
  document.addEventListener('contextmenu', function (e) {
    e.preventDefault();
    return false;
  });

  /* 2. 禁止拖拽图片 */
  document.addEventListener('dragstart', function (e) {
    if (e.target && e.target.tagName === 'IMG') e.preventDefault();
  });

  /* 3. 拦截快捷键：F12 / Ctrl+Shift+I/C/J / Ctrl+S / Ctrl+P / Ctrl+U */
  if (CONFIG.blockShortcuts) {
    document.addEventListener('keydown', function (e) {
      var k = (e.key || '').toLowerCase();
      var ctrl = e.ctrlKey || e.metaKey;
      var shift = e.shiftKey;
      if (k === 'f12') { e.preventDefault(); return; }
      if (ctrl && shift && (k === 'i' || k === 'c' || k === 'j')) { e.preventDefault(); return; }
      if (ctrl && (k === 's' || k === 'p' || k === 'u')) { e.preventDefault(); return; }
    });
  }

  /* 4. 切后台 / 失焦时隐藏内容（防后台截图） */
  if (CONFIG.hideOnBlur) {
    var setHidden = function () {
      document.body.classList.toggle('is-hidden', document.hidden);
    };
    document.addEventListener('visibilitychange', setHidden);
    window.addEventListener('blur', function () {
      document.body.classList.add('is-hidden');
    });
    window.addEventListener('pagehide', function () {   // ← 新增
      document.body.classList.add('is-hidden');
    });
    window.addEventListener('focus', function () {
      if (!document.hidden) document.body.classList.remove('is-hidden');
    });
    setHidden();
  }

  /* 5. 动态水印 */
  if (CONFIG.watermark) {
    var layer = document.createElement('div');
    layer.className = 'watermark';
    layer.setAttribute('aria-hidden', 'true');
    document.body.appendChild(layer);

    var siteName = document.body.getAttribute('data-site') || '角色展览';
    var charName = document.body.getAttribute('data-watermark') || '';
    var text = (charName ? charName + ' · ' : '') + siteName + ' · ' + CONFIG.watermarkText;

    var cols = 4, rows = 6;
    for (var r = 0; r < rows; r++) {
      for (var c = 0; c < cols; c++) {
        var s = document.createElement('span');
        s.textContent = text;
        s.style.left = (c * 25 + (r % 2) * 8) + '%';
        s.style.top = (r * 18) + '%';
        layer.appendChild(s);
      }
    }
  }
})();
