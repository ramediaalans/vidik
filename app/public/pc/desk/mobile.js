// Витрина компьютерного магазина с CD-дисками для мобильных экранов (< 1024px).
// На десктопе не запускается и не вмешивается в рабочий стол и замороженные эмуляторы.
(function () {
  var root = document.getElementById('pc-mobile-shelf');
  if (!root) return;

  var mq = window.matchMedia('(max-width: 1023px)');
  var loaded = false;

  function render() {
    if (loaded || !mq.matches) return;
    loaded = true;
    fetch('/pc/games.json')
      .then(function (r) { return r.ok ? r.json() : []; })
      .then(function (list) {
        if (!Array.isArray(list) || !list.length) return;
        var countEl = document.getElementById('pc-mobile-count');
        if (countEl) countEl.textContent = String(list.length);

        var frag = document.createDocumentFragment();
        list.forEach(function (g) {
          if (!g || !g.id || g.status !== 'playable') return;
          var card = document.createElement('article');
          card.className = 'cd-card';

          var isRu = /русск/i.test((g.mode || '') + ' ' + (g.note || '') + ' ' + (g.title || ''));
          var label = g.label || g.title;

          var stage = document.createElement('div');
          stage.className = 'cd-stage';

          var disc = document.createElement('span');
          disc.className = 'cd-disc';
          disc.setAttribute('aria-hidden', 'true');

          var box = document.createElement('div');
          box.className = 'cd-box';

          var spine = document.createElement('span');
          spine.className = 'cd-spine';
          spine.setAttribute('aria-hidden', 'true');

          var img = document.createElement('img');
          img.src = '/pc/covers/' + encodeURIComponent(g.id) + '.webp';
          img.alt = 'Диск с игрой ' + label;
          img.loading = 'lazy';
          img.decoding = 'async';

          var glare = document.createElement('span');
          glare.className = 'cd-glare';
          glare.setAttribute('aria-hidden', 'true');

          var badge = document.createElement('span');
          badge.className = 'cd-badge';
          badge.textContent = isRu ? 'CD · РУС' : 'PC CD';

          box.appendChild(spine);
          box.appendChild(img);
          box.appendChild(glare);
          box.appendChild(badge);

          stage.appendChild(disc);
          stage.appendChild(box);

          var meta = document.createElement('div');
          meta.className = 'cd-meta';

          var name = document.createElement('div');
          name.className = 'cd-title';
          name.textContent = label;

          var sub = document.createElement('div');
          sub.className = 'cd-sub';
          sub.textContent = g.year ? String(g.year) : '90-е';

          meta.appendChild(name);
          meta.appendChild(sub);

          card.appendChild(stage);
          card.appendChild(meta);
          frag.appendChild(card);
        });
        root.textContent = '';
        root.appendChild(frag);
      })
      .catch(function () {});
  }

  // Кнопка «Отправить ссылку себе для ПК / Скопировать»
  var shareBtn = document.getElementById('pc-mobile-share');
  var statusEl = document.getElementById('pc-mobile-status');
  if (shareBtn) {
    var setStatus = function (msg) {
      if (!statusEl) return;
      statusEl.textContent = msg;
      statusEl.hidden = false;
      window.clearTimeout(setStatus._t);
      setStatus._t = window.setTimeout(function () { statusEl.hidden = true; }, 3200);
    };
    shareBtn.addEventListener('click', function () {
      var shareUrl = window.location.origin + '/pc/';
      var shareData = {
        title: 'Компьютерный клуб ВИДИК — 18 ПК-игр 90-х в браузере',
        text: 'Открой с компьютера: Heroes III, Fallout, Max Payne, StarCraft, CS 1.6 и ещё 13 игр прямо в браузере',
        url: shareUrl
      };
      if (navigator.share) {
        navigator.share(shareData).catch(function () {});
        return;
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(function () {
          setStatus('Ссылка скопирована — отправь себе в Telegram или открой на компьютере');
        }).catch(function () {
          setStatus('Открой на ПК: ' + shareUrl);
        });
      } else {
        setStatus('Открой на ПК: ' + shareUrl);
      }
    });
  }

  render();
  if (mq.addEventListener) mq.addEventListener('change', render);
})();
