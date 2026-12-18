/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

(function () {
  'use strict';

  var PRODUCTS = [
    { img: './assets/garment-01.png', fab: './assets/smock-fabric.jpg', det: './assets/smock-detail.jpg', back: './assets/smock-back.jpg', w: 587, h: 704, hookX: 291, t1: 'SMOCK',     t2: 'Dress',    d1: 'Brushed sage-ochre linen with hand',   d2: 'embroidered meadow flowers.',         mat: 'ORGANIC LINEN',  col: 'SAGE OCHRE',      sizes: ['2Y', '4Y', '6Y'], cat: 'dresses', edition: 'Atelier Automne' },
    { img: './assets/garment-02.png', fab: './assets/fabric-02.jpg',    det: './assets/detail-02.jpg',    w: 460, h: 718, hookX: 223, t1: 'MUSLIN',    t2: 'Dress',    d1: 'Airy double-gauze cotton with flutter', d2: 'sleeves for warm afternoons.',        mat: 'COTTON MUSLIN',  col: 'WARM IVORY',      sizes: ['2Y', '4Y', '6Y'], cat: 'dresses', edition: 'Atelier Automne' },
    { img: './assets/garment-03.png', fab: './assets/fabric-03.jpg',    det: './assets/detail-03.jpg',    w: 597, h: 649, hookX: 294, t1: 'POINTELLE', t2: 'Cardigan', d1: 'Fine openwork knit with olive-wood',    d2: 'buttons. Soft for easy layering.',    mat: 'COTTON KNIT',    col: 'TERRACOTTA ROSE', sizes: ['1Y', '2Y', '4Y'], cat: 'layers',  edition: 'Atelier Automne' },
    { img: './assets/garment-04.png', fab: './assets/fabric-04.jpg',    det: './assets/detail-04.jpg',    w: 472, h: 730, hookX: 232, t1: 'CHAMBRAY',  t2: 'Pinafore', d1: 'Washed indigo-chambray denim with',     d2: 'brass clasps and a full skirt.',      mat: 'SOFT CHAMBRAY',  col: 'FADED INDIGO',    sizes: ['2Y', '4Y', '6Y'], cat: 'dresses', edition: 'Atelier Automne' },
    { img: './assets/garment-05.png', fab: './assets/fabric-05.jpg',    det: './assets/detail-05.jpg',    w: 679, h: 678, hookX: 331, t1: 'RUFFLE',    t2: 'Blouse',   d1: 'Crinkled organic cotton with pleated',  d2: 'collar and gentle puff sleeves.',     mat: 'CRINKLE COTTON', col: 'OATMEAL',         sizes: ['2Y', '4Y', '6Y'], cat: 'layers',  edition: 'Atelier Automne' },
    { img: './assets/garment-06.png', fab: './assets/fabric-06.jpg',    det: './assets/detail-06.jpg',    w: 558, h: 679, hookX: 284, t1: 'BRODERIE',  t2: 'Smock',    d1: 'Cream eyelet broderie anglaise with',   d2: 'scalloped shoulder frills.',          mat: 'EYELET COTTON',  col: 'CREAM IVORY',     sizes: ['2Y', '4Y', '6Y'], cat: 'layers',  edition: 'Atelier Automne' },
    { img: './assets/garment-07.png', fab: './assets/fabric-07.jpg',    det: './assets/detail-07.jpg',    w: 455, h: 738, hookX: 224, t1: 'LINEN',     t2: 'Pinafore', d1: 'Stonewashed French linen with button',  d2: 'straps and two deep pockets.',        mat: 'FRENCH LINEN',   col: 'CLAY BLUSH',      sizes: ['2Y', '4Y', '6Y'], cat: 'dresses', edition: 'Atelier Automne' },
    { img: './assets/garment-08.png', fab: './assets/fabric-08.jpg',    det: './assets/detail-08.jpg',    w: 638, h: 679, hookX: 313, t1: 'OPEN-KNIT', t2: 'Jumper',   d1: 'Breathable moss-sage cotton sweater',   d2: 'with a soft ribbed round neck.',      mat: 'COTTON KNIT',    col: 'MOSS SAGE',       sizes: ['1Y', '2Y', '4Y'], cat: 'layers',  edition: 'Atelier Automne' },
    { img: './assets/garment-09.png', fab: './assets/fabric-09.jpg',    det: './assets/detail-09.jpg',    w: 603, h: 743, hookX: 283, t1: 'PINTUCK',   t2: 'Dress',    d1: 'Crisp porcelain organic cotton with',   d2: 'fine pintucks and frill cuffs.',      mat: 'ORGANIC POPLIN', col: 'PORCELAIN WHITE', sizes: ['2Y', '4Y', '6Y'], cat: 'dresses', edition: 'Atelier Automne' },
    { img: './assets/garment-10.png', fab: './assets/fabric-10.jpg',    det: './assets/detail-10.jpg',    w: 463, h: 741, hookX: 225, t1: 'TWILL',     t2: 'Pinafore', d1: 'Brushed sand cotton twill with frill',  d2: 'straps for tiny treasures.',          mat: 'COTTON TWILL',   col: 'TAUPE SAND',      sizes: ['2Y', '4Y', '6Y'], cat: 'dresses', edition: 'Atelier Automne' },
    { img: './assets/garment-11.png', fab: './assets/fabric-11.jpg',    det: './assets/detail-11.jpg',    w: 529, h: 736, hookX: 258, t1: 'GINGHAM',   t2: 'Dress',    d1: 'Hand-smocked micro gingham with puff',  d2: 'sleeves made for sunny days.',        mat: 'WOVEN GINGHAM',  col: 'BLUSH / CREAM',   sizes: ['2Y', '4Y', '6Y'], cat: 'dresses', edition: 'Atelier Automne' },
    { img: './assets/garment-12.png', fab: './assets/fabric-12.jpg',    det: './assets/detail-12.jpg',    w: 483, h: 679, hookX: 233, t1: 'QUILTED',   t2: 'Vest',     d1: 'Lightly padded diamond quilt with',     d2: 'wooden buttons. Warm, never bulky.',  mat: 'QUILTED COTTON', col: 'HONEY WHEAT',     sizes: ['1Y', '2Y', '4Y'], cat: 'layers',  edition: 'Atelier Automne' }
  ];

  var HOOK_X = [352, 440, 505, 565, 620, 670, 716, 758, 796, 831, 863, 893];
  var SCALE_PTS = [
    [352, 0.94],
    [435, 0.905],
    [545, 0.83],
    [670, 0.70],
    [778, 0.57],
    [878, 0.445],
    [958, 0.33],
    [1045, 0.19]
  ];

  var TABS = [
    { name: 'ON HANGER', caption: 'Hung on a warm oak hanger.' },
    { name: 'FABRIC', caption: 'Natural fibres, pre-washed for softness.' },
    { name: 'DETAIL', caption: 'Small stitches, finished to last.' }
  ];

  var reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasHover = window.matchMedia('(hover: hover), (any-hover: hover), (pointer: fine)').matches || !('ontouchstart' in window);

  function railY(x) {
    return 5 + 0.641 * (x - 330);
  }

  function slotHookX(slot) {
    if (slot < 0) return 352 + slot * 120;
    if (slot >= 11) return HOOK_X[11] + (slot - 11) * 30;
    var i = Math.floor(slot);
    var f = slot - i;
    return HOOK_X[i] + (HOOK_X[i + 1] - HOOK_X[i]) * f;
  }

  function scaleAtX(x) {
    if (x <= SCALE_PTS[0][0]) return SCALE_PTS[0][1];
    for (var i = 0; i < SCALE_PTS.length - 1; i++) {
      var a = SCALE_PTS[i];
      var b = SCALE_PTS[i + 1];
      if (x <= b[0]) {
        var t = (x - a[0]) / (b[0] - a[0]);
        return a[1] + (b[1] - a[1]) * t;
      }
    }
    return SCALE_PTS[SCALE_PTS.length - 1][1];
  }

  function pad2(n) {
    return n < 10 ? '0' + n : String(n);
  }

  // DOM refs
  var stageEl = document.getElementById('stage');
  var frameEl = document.getElementById('frame');
  var garmentsEl = document.getElementById('garments');
  var shadowEl = document.getElementById('shadow');
  var railSvgEl = document.getElementById('rail-svg');

  var navEl = document.getElementById('nav');
  var uiEl = document.getElementById('ui');
  var mobileSheetEl = document.getElementById('mobile-sheet');

  var leftIndexEl = document.getElementById('left-index');
  var idxNumEl = document.getElementById('idx-num');
  var idxTrackEl = document.getElementById('idx-track');
  var idxFillEl = document.getElementById('idx-fill');
  var infoEl = document.getElementById('info');
  var pagerEl = document.getElementById('pager');
  var detailPanelEl = document.getElementById('detail-panel');
  var footerEl = document.getElementById('footer');
  var hintEl = document.getElementById('hint');
  var ruleEl = document.getElementById('rule');
  var viewDetailsBtn = document.getElementById('view-details');
  var savePieceBtn = document.getElementById('save-piece');
  var saveLabelEl = document.getElementById('save-label');
  var prevBtn = document.getElementById('prev-btn');
  var nextBtn = document.getElementById('next-btn');
  var backBtn = document.getElementById('back-btn');

  var counterLineEl = document.getElementById('counter-line');
  var editionTagEl = document.getElementById('edition-tag');
  var title1El = document.getElementById('title-1');
  var title2El = document.getElementById('title-2');
  var desc1El = document.getElementById('desc-1');
  var desc2El = document.getElementById('desc-2');
  var specMatEl = document.getElementById('spec-mat');
  var specColEl = document.getElementById('spec-col');
  var sizePillsEl = document.getElementById('size-pills');
  var pagerCounterEl = document.getElementById('pager-counter');

  var tabTitleEl = document.getElementById('tab-title');
  var tabCountEl = document.getElementById('tab-count');
  var tabBtns = Array.prototype.slice.call(document.querySelectorAll('.panel-tab'));
  var panelBoxEl = document.getElementById('panel-box');
  var zoomHintEl = document.getElementById('zoom-hint');
  var photoLayers = Array.prototype.slice.call(document.querySelectorAll('.photo-layer'));
  var panelCaptionEl = document.getElementById('panel-caption');
  var panelThumbEl = document.getElementById('panel-thumb');

  var collectionOverlayEl = document.getElementById('collection-overlay');
  var atelierOverlayEl = document.getElementById('atelier-overlay');
  var searchInputEl = document.getElementById('search-input');
  var lookbookGridEl = document.getElementById('lookbook-grid');
  var savedCountEl = document.getElementById('saved-count');
  var filterBtns = Array.prototype.slice.call(document.querySelectorAll('.filter-btn'));

  var swapLines = Array.prototype.slice.call(document.querySelectorAll('#info .reveal-line'));

  // State
  var cur = 0;
  var activeTab = 0;
  var isDetail = false;
  var isMobile = false;
  var frameScale = 1;
  var hoveredSlot = -1;
  var lastStepTime = 0;
  var wheelAccum = 0;
  var swapTimer = null;
  var detailAnimTimer = null;
  var followTimers = [];
  var exitingSet = {};
  var wrapTimers = {};
  var lastTouchEnd = 0;
  var isZoomed = false;
  var activeFilter = 'all';
  var selectedSizes = {};
  var savedPieces = {};

  try {
    var storedSaved = JSON.parse(localStorage.getItem('hina_saved') || '{}');
    if (storedSaved && typeof storedSaved === 'object') savedPieces = storedSaved;
  } catch (_) {}

  // Build garment elements using local individual transparent PNGs
  var garmentEls = PRODUCTS.map(function (p) {
    var el = document.createElement('div');
    el.className = 'garment';
    el.style.width = p.w + 'px';
    el.style.height = p.h + 'px';
    el.style.backgroundImage = 'url("' + p.img + '")';
    el.style.transformOrigin = p.hookX + 'px 0px';
    garmentsEl.appendChild(el);
    return el;
  });

  function slotOf(index) {
    return (index - cur + 12) % 12;
  }

  function computePiecePlacement(index, slot, opts) {
    var p = PRODUCTS[index];
    var detail = opts.detail;
    var hover = opts.hover;
    var X = slotHookX(slot);
    var S;

    if (detail && slot > 0) {
      X = 352 + (X - 352) * 0.36;
      S = scaleAtX(X);
    } else if (slot <= 0) {
      S = 0.93;
    } else {
      S = scaleAtX(X);
    }

    var dx = 0;
    var dy = 0;
    var rot = 0;
    var effScale = S;

    if (!detail && hover >= 1) {
      if (slot === hover) {
        dx = 42 * S;
        dy = 5;
        rot = -6.5;
        effScale = S * 1.04;
      } else if (slot > hover) {
        dx = 18 * S;
      }
    }

    var tx = X - p.hookX + dx;
    var ty = railY(X) - 9 * S + dy;
    var opacity = slot < 0 ? 0 : (detail && slot > 6 ? 0 : (detail && slot > 0 ? 0.58 : 1));
    var filter = (detail && slot > 0 && slot <= 6)
      ? 'blur(6px) saturate(.6) brightness(1.03)'
      : (!detail && hover >= 1 && slot === hover ? 'drop-shadow(-8px 14px 18px rgba(35, 31, 29, 0.14))' : 'none');
    var zIndex = slot < 0 ? 105 : (100 - Math.round(slot));

    return {
      X: X,
      S: effScale,
      baseS: S,
      tx: tx,
      ty: ty,
      rot: rot,
      opacity: opacity,
      filter: filter,
      zIndex: zIndex
    };
  }

  function applyPieceStyle(index, slot, opts) {
    var el = garmentEls[index];
    var m = computePiecePlacement(index, slot, opts);
    el.style.transform = 'translate(' + m.tx.toFixed(2) + 'px, ' + m.ty.toFixed(2) + 'px) rotate(' + m.rot + 'deg) scale(' + m.S.toFixed(4) + ')';
    el.style.opacity = String(m.opacity);
    el.style.filter = m.filter;
    el.style.zIndex = String(m.zIndex);
  }

  function layout() {
    for (var i = 0; i < 12; i++) {
      if (exitingSet[i]) continue;
      var s = slotOf(i);
      applyPieceStyle(i, s, { detail: isDetail, hover: hoveredSlot });
    }
    var front = PRODUCTS[cur];
    shadowEl.style.top = (railY(352) + front.h * 0.93 - 26).toFixed(1) + 'px';
  }

  function updateScaling() {
    var vw = window.innerWidth;
    var vh = window.innerHeight;
    var ns = Math.max(0.62, Math.min(1, vw / 1440));
    document.documentElement.style.setProperty('--ns', String(ns));

    var mobileNow = vw <= 820;
    if (mobileNow !== isMobile) {
      isMobile = mobileNow;
      if (isMobile) {
        mobileSheetEl.appendChild(infoEl);
        mobileSheetEl.appendChild(pagerEl);
        mobileSheetEl.appendChild(detailPanelEl);
      } else {
        uiEl.insertBefore(infoEl, footerEl);
        uiEl.insertBefore(pagerEl, footerEl);
        uiEl.insertBefore(detailPanelEl, footerEl);
      }
    }

    if (!isMobile) {
      frameScale = Math.min(Math.max(vw / 1440, vh / 900), vh / 870, vw / 1380);
      var tx = -720 * frameScale;
      var ty = -450 * frameScale;
      frameEl.style.transform = 'translate(' + tx + 'px, ' + ty + 'px) scale(' + frameScale + ')';
    } else {
      var stageH = stageEl.clientHeight || Math.max(430, vh * 0.64);
      frameScale = stageH / 780;
      var mtx = Math.min(0, Math.max(vw - 1100 * frameScale, (vw - 760 * frameScale) / 2 - 40 * frameScale));
      var mty = -stageH / 2 - 20 * frameScale;
      frameEl.style.transform = 'translate(' + mtx + 'px, ' + mty + 'px) scale(' + frameScale + ')';
    }

    if (isDetail) {
      updateDetailPhotos();
    }
  }

  function renderSizes(index) {
    var p = PRODUCTS[index];
    var chosen = selectedSizes[index] || p.sizes[1] || p.sizes[0];
    sizePillsEl.innerHTML = '';
    p.sizes.forEach(function (sz) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'size-opt' + (sz === chosen ? ' active' : '');
      btn.textContent = sz;
      btn.setAttribute('aria-pressed', sz === chosen ? 'true' : 'false');
      btn.addEventListener('click', function () {
        selectedSizes[index] = sz;
        renderSizes(index);
      });
      sizePillsEl.appendChild(btn);
    });
  }

  function updateKeepButton(index) {
    var isSaved = !!savedPieces[index];
    savePieceBtn.classList.toggle('saved', isSaved);
    savePieceBtn.setAttribute('aria-pressed', isSaved ? 'true' : 'false');
    saveLabelEl.textContent = isSaved ? 'KEPT' : 'KEEP';
    var total = Object.keys(savedPieces).filter(function (k) { return savedPieces[k]; }).length;
    savedCountEl.textContent = String(total);
  }

  function setStaticText(index) {
    var p = PRODUCTS[index];
    var num = pad2(index + 1);
    var label = num + ' / 12';
    counterLineEl.textContent = label;
    editionTagEl.textContent = p.edition;
    title1El.textContent = p.t1;
    title2El.textContent = p.t2;
    desc1El.textContent = p.d1;
    desc2El.textContent = p.d2;
    specMatEl.textContent = p.mat;
    specColEl.textContent = p.col;
    renderSizes(index);
    updateKeepButton(index);
    pagerCounterEl.textContent = label;
    idxNumEl.textContent = num;
    idxFillEl.style.transform = 'translateX(-50%) scaleY(' + ((index + 1) / 12).toFixed(5) + ')';
    idxTrackEl.setAttribute('aria-valuenow', String(index + 1));
    document.body.setAttribute('data-cur', String(index));
  }

  function swapText(index) {
    if (swapTimer) {
      clearTimeout(swapTimer);
      swapTimer = null;
    }
    if (reducedMotion) {
      setStaticText(index);
      return;
    }
    for (var i = 0; i < swapLines.length; i++) {
      swapLines[i].classList.add('swapping');
    }
    pagerCounterEl.classList.add('swapping');

    swapTimer = setTimeout(function () {
      setStaticText(index);
      for (var i = 0; i < swapLines.length; i++) {
        swapLines[i].classList.remove('swapping');
      }
      pagerCounterEl.classList.remove('swapping');
      swapTimer = null;
    }, 140);
  }

  function clearFollowTimers() {
    for (var i = 0; i < followTimers.length; i++) {
      clearTimeout(followTimers[i]);
    }
    followTimers = [];
  }

  function step(dir, bypassThrottle) {
    var now = Date.now();
    if (!bypassThrottle && now - lastStepTime < 95) return false;
    lastStepTime = now;
    hoveredSlot = -1;
    stageEl.style.cursor = '';

    if (dir > 0) {
      var leaving = cur;
      cur = (cur + 1) % 12;

      if (wrapTimers[leaving]) {
        clearTimeout(wrapTimers[leaving]);
        delete wrapTimers[leaving];
      }
      exitingSet[leaving] = true;
      applyPieceStyle(leaving, -1.3, { detail: isDetail, hover: -1 });
      layout();
      swapText(cur);
      if (isDetail) updateDetailPhotos();

      wrapTimers[leaving] = setTimeout(function () {
        delete wrapTimers[leaving];
        delete exitingSet[leaving];
        var el = garmentEls[leaving];
        var targetSlot = slotOf(leaving);
        el.style.transition = 'none';
        applyPieceStyle(leaving, targetSlot, { detail: isDetail, hover: -1 });
        el.style.opacity = '0';
        void el.offsetHeight;
        el.style.transition = '';
        requestAnimationFrame(function () {
          if (!exitingSet[leaving]) {
            applyPieceStyle(leaving, slotOf(leaving), { detail: isDetail, hover: hoveredSlot });
          }
        });
      }, 360);
    } else {
      var arriving = (cur - 1 + 12) % 12;
      if (wrapTimers[arriving]) {
        clearTimeout(wrapTimers[arriving]);
        delete wrapTimers[arriving];
      }
      delete exitingSet[arriving];
      cur = arriving;

      var el = garmentEls[arriving];
      el.style.transition = 'none';
      applyPieceStyle(arriving, -1.3, { detail: isDetail, hover: -1 });
      el.style.opacity = '0';
      el.style.zIndex = '105';
      void el.offsetHeight;
      el.style.transition = '';

      requestAnimationFrame(function () {
        layout();
      });
      swapText(cur);
      if (isDetail) updateDetailPhotos();
    }
    return true;
  }

  function hitTest(clientX, clientY) {
    var rect = frameEl.getBoundingClientRect();
    var fx = (clientX - rect.left) / frameScale;
    var fy = (clientY - rect.top) / frameScale;

    var fIdx = cur;
    var fp = PRODUCTS[fIdx];
    var fX = slotHookX(0);
    var fS = 0.93;
    var fLeft = fX - fp.hookX * fS;
    var fRight = fX + (fp.w - fp.hookX) * fS;
    var fTop = railY(fX) - 9 * fS;
    var fBottom = fTop + fp.h * fS;

    if (fx >= fLeft + 30 && fx <= fRight - 20 && fy >= fTop + 60 && fy <= fBottom) {
      return { type: 'front', slot: 0 };
    }

    if (isDetail) return null;

    for (var slot = 1; slot <= 11; slot++) {
      var idx = (cur + slot) % 12;
      var p = PRODUCTS[idx];
      var X = slotHookX(slot);
      var S = scaleAtX(X);
      var right = X + (p.w - p.hookX) * S;
      if (right - 6 >= fx) {
        var top = railY(X) - 9 * S;
        var bottom = top + p.h * S;
        if (fy >= top + 40 && fy <= bottom - 10 && fx > fRight - 20) {
          return { type: 'rail', slot: slot };
        }
        return null;
      }
    }
    return null;
  }

  function updateDetailPhotos() {
    var boxW = panelBoxEl.clientWidth || 270;
    var boxH = panelBoxEl.clientHeight || 470;
    var p = PRODUCTS[cur];

    // Tab 0: ON HANGER
    var crop0 = photoLayers[0].firstElementChild;
    if (cur === 0 && p.back) {
      crop0.style.width = boxW + 'px';
      crop0.style.height = boxH + 'px';
      crop0.style.left = '0px';
      crop0.style.top = '0px';
      crop0.style.backgroundImage = 'url("' + p.back + '")';
      crop0.style.backgroundSize = 'cover';
      panelBoxEl.style.backgroundColor = '#EFE7DA';
    } else {
      var spS = Math.min((boxW * 0.88) / p.w, (boxH * 0.86) / p.h);
      var rw = p.w * spS;
      var rh = p.h * spS;
      crop0.style.width = rw.toFixed(2) + 'px';
      crop0.style.height = rh.toFixed(2) + 'px';
      crop0.style.left = ((boxW - rw) / 2).toFixed(2) + 'px';
      crop0.style.top = ((boxH - rh) / 2).toFixed(2) + 'px';
      crop0.style.backgroundImage = 'url("' + p.img + '")';
      crop0.style.backgroundSize = '100% 100%';
      panelBoxEl.style.backgroundColor = '#EFE7DA';
    }

    // Tab 1: FABRIC & Tab 2: DETAIL
    function applyCover(cropEl, url) {
      cropEl.style.width = boxW + 'px';
      cropEl.style.height = boxH + 'px';
      cropEl.style.left = '0px';
      cropEl.style.top = '0px';
      cropEl.style.backgroundImage = 'url("' + url + '")';
      cropEl.style.backgroundSize = 'cover';
    }

    applyCover(photoLayers[1].firstElementChild, p.fab);
    applyCover(photoLayers[2].firstElementChild, p.det);
  }

  function resetZoom() {
    isZoomed = false;
    panelBoxEl.classList.remove('zoomed');
    zoomHintEl.textContent = 'LOUPE';
    photoLayers.forEach(function (layer) {
      var crop = layer.firstElementChild;
      crop.style.transformOrigin = 'center center';
      crop.style.transform = '';
    });
  }

  function setTab(t) {
    activeTab = t;
    resetZoom();
    document.body.setAttribute('data-tab', String(t));
    tabTitleEl.textContent = TABS[t].name;
    tabCountEl.textContent = pad2(t + 1) + ' / 03';
    panelCaptionEl.textContent = TABS[t].caption;
    panelThumbEl.style.transform = 'translateY(' + (t * 200) + 'px)';
    for (var i = 0; i < tabBtns.length; i++) {
      tabBtns[i].setAttribute('aria-selected', i === t ? 'true' : 'false');
    }
    for (var j = 0; j < photoLayers.length; j++) {
      photoLayers[j].classList.toggle('active', j === t);
    }
  }

  function triggerDetailTransitions() {
    if (detailAnimTimer) clearTimeout(detailAnimTimer);
    garmentsEl.classList.add('detail-anim');
    detailAnimTimer = setTimeout(function () {
      garmentsEl.classList.remove('detail-anim');
      detailAnimTimer = null;
    }, 760);
  }

  function setDetail(open) {
    if (isDetail === open) return;
    clearFollowTimers();
    resetZoom();
    isDetail = open;
    hoveredSlot = -1;
    stageEl.style.cursor = '';

    triggerDetailTransitions();
    if (open) {
      setTab(0);
      document.body.classList.add('detail');
      detailPanelEl.setAttribute('aria-hidden', 'false');
      layout();
      requestAnimationFrame(function () {
        updateDetailPhotos();
        if (isMobile) {
          detailPanelEl.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
        }
      });
    } else {
      document.body.classList.remove('detail');
      detailPanelEl.setAttribute('aria-hidden', 'true');
      layout();
    }
  }

  function followSlot(slot) {
    clearFollowTimers();
    hoveredSlot = slot;
    layout();
    var t0 = setTimeout(function () {
      for (var k = 0; k < slot; k++) {
        (function (idx) {
          var tk = setTimeout(function () {
            step(1, true);
          }, idx * 120);
          followTimers.push(tk);
        })(k);
      }
    }, 260);
    followTimers.push(t0);
  }

  // Loupe zoom inside detail box
  panelBoxEl.addEventListener('click', function () {
    if (!isDetail) return;
    isZoomed = !isZoomed;
    panelBoxEl.classList.toggle('zoomed', isZoomed);
    zoomHintEl.textContent = isZoomed ? 'RESET ZOOM' : 'LOUPE';
    var crop = photoLayers[activeTab].firstElementChild;
    if (isZoomed) {
      crop.style.transform = 'scale(1.65)';
    } else {
      crop.style.transformOrigin = 'center center';
      crop.style.transform = '';
    }
  });

  panelBoxEl.addEventListener('mousemove', function (e) {
    if (!isZoomed) return;
    var r = panelBoxEl.getBoundingClientRect();
    var px = ((e.clientX - r.left) / r.width) * 100;
    var py = ((e.clientY - r.top) / r.height) * 100;
    var crop = photoLayers[activeTab].firstElementChild;
    crop.style.transformOrigin = px.toFixed(1) + '% ' + py.toFixed(1) + '%';
  });

  panelBoxEl.addEventListener('mouseleave', function () {
    if (isZoomed) resetZoom();
  });

  // Overlays (Collection Index / Search & Atelier Notes)
  function renderLookbook() {
    var q = (searchInputEl.value || '').trim().toLowerCase();
    lookbookGridEl.innerHTML = '';
    var matches = 0;

    PRODUCTS.forEach(function (p, i) {
      if (activeFilter === 'dresses' && p.cat !== 'dresses') return;
      if (activeFilter === 'layers' && p.cat !== 'layers') return;
      if (activeFilter === 'saved' && !savedPieces[i]) return;
      if (q) {
        var hay = (p.t1 + ' ' + p.t2 + ' ' + p.d1 + ' ' + p.d2 + ' ' + p.mat + ' ' + p.col).toLowerCase();
        if (hay.indexOf(q) === -1) return;
      }
      matches++;
      var card = document.createElement('button');
      card.type = 'button';
      card.className = 'lookbook-card';
      card.innerHTML =
        '<div class="lookbook-thumb"><img src="' + p.img + '" alt="' + p.t1 + ' ' + p.t2 + '"></div>' +
        '<div class="lookbook-meta"><span>' + pad2(i + 1) + ' / 12</span><span>' + p.col + '</span></div>' +
        '<div class="lookbook-name">' + p.t1 + ' <em>' + p.t2 + '</em></div>';
      card.addEventListener('click', function () {
        closeOverlays();
        var diff = (i - cur + 12) % 12;
        if (diff > 0) followSlot(diff);
      });
      lookbookGridEl.appendChild(card);
    });

    if (matches === 0) {
      var empty = document.createElement('p');
      empty.style.gridColumn = '1 / -1';
      empty.style.color = 'var(--muted)';
      empty.style.fontFamily = 'var(--font-display)';
      empty.style.fontSize = '22px';
      empty.style.fontStyle = 'italic';
      empty.textContent = 'No garments match that note yet.';
      lookbookGridEl.appendChild(empty);
    }
  }

  function openCollectionOverlay(focusSearch) {
    closeOverlays();
    renderLookbook();
    collectionOverlayEl.classList.add('open');
    collectionOverlayEl.setAttribute('aria-hidden', 'false');
    if (focusSearch) {
      setTimeout(function () { searchInputEl.focus(); }, 120);
    }
  }

  function openAtelierOverlay(section) {
    closeOverlays();
    var titleEl = document.getElementById('atelier-overlay-title');
    var leadEl = document.getElementById('atelier-lead');
    if (section === 'accessory') {
      titleEl.innerHTML = 'HINA <em>Accessories</em>';
      leadEl.textContent = 'Hand-knitted bonnets, soft leather booties, and warm oak hangers for little wardrobes.';
    } else if (section === 'journal') {
      titleEl.innerHTML = 'Atelier <em>Journal</em>';
      leadEl.textContent = 'Notes from our sunlit studio on slow seasonal capsules, meadow embroidery, and gentle washing.';
    } else {
      titleEl.innerHTML = 'About <em>HINA</em>';
      leadEl.textContent = 'Soft, unhurried clothes sewn in natural fibres for quiet mornings and afternoon play.';
    }
    atelierOverlayEl.classList.add('open');
    atelierOverlayEl.setAttribute('aria-hidden', 'false');
  }

  function closeOverlays() {
    collectionOverlayEl.classList.remove('open');
    collectionOverlayEl.setAttribute('aria-hidden', 'true');
    atelierOverlayEl.classList.remove('open');
    atelierOverlayEl.setAttribute('aria-hidden', 'true');
  }

  function isOverlayOpen() {
    return collectionOverlayEl.classList.contains('open') || atelierOverlayEl.classList.contains('open');
  }

  document.getElementById('search-open-btn').addEventListener('click', function () {
    openCollectionOverlay(true);
  });
  document.getElementById('menu-open-btn').addEventListener('click', function () {
    openCollectionOverlay(false);
  });
  Array.prototype.forEach.call(document.querySelectorAll('[data-open-overlay="atelier"]'), function (btn) {
    btn.addEventListener('click', function () {
      openAtelierOverlay(btn.getAttribute('data-section'));
    });
  });
  Array.prototype.forEach.call(document.querySelectorAll('[data-close-overlay]'), function (btn) {
    btn.addEventListener('click', closeOverlays);
  });
  [collectionOverlayEl, atelierOverlayEl].forEach(function (ov) {
    ov.addEventListener('click', function (e) {
      if (e.target === ov) closeOverlays();
    });
  });
  searchInputEl.addEventListener('input', renderLookbook);
  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      activeFilter = btn.getAttribute('data-filter');
      filterBtns.forEach(function (b) { b.classList.toggle('active', b === btn); });
      renderLookbook();
    });
  });

  // Keep / Wishlist button
  savePieceBtn.addEventListener('click', function () {
    savedPieces[cur] = !savedPieces[cur];
    try { localStorage.setItem('hina_saved', JSON.stringify(savedPieces)); } catch (_) {}
    updateKeepButton(cur);
  });

  // Left vertical index click jump
  idxTrackEl.addEventListener('click', function (e) {
    var r = idxTrackEl.getBoundingClientRect();
    var ratio = Math.max(0, Math.min(1, (e.clientY - r.top) / r.height));
    var target = Math.min(11, Math.floor(ratio * 12));
    var diff = (target - cur + 12) % 12;
    if (diff > 0) followSlot(diff);
  });

  // Core Stage & Navigation Events
  window.addEventListener('resize', updateScaling);

  stageEl.addEventListener('mousemove', function (e) {
    if (!hasHover || isDetail || isOverlayOpen() || Date.now() - lastTouchEnd < 500) return;
    var hit = hitTest(e.clientX, e.clientY);
    var nextHover = hit && hit.type === 'rail' ? hit.slot : -1;
    stageEl.style.cursor = hit ? 'pointer' : '';
    if (nextHover !== hoveredSlot) {
      hoveredSlot = nextHover;
      layout();
    }
  });

  stageEl.addEventListener('mouseleave', function () {
    stageEl.style.cursor = '';
    if (hoveredSlot !== -1) {
      hoveredSlot = -1;
      layout();
    }
  });

  stageEl.addEventListener('click', function (e) {
    if (isOverlayOpen() || Date.now() - lastTouchEnd < 500) return;
    var hit = hitTest(e.clientX, e.clientY);
    if (!hit) return;
    if (hit.type === 'front') {
      setDetail(!isDetail);
    } else if (hit.type === 'rail' && !isDetail) {
      followSlot(hit.slot);
    }
  });

  window.addEventListener('wheel', function (e) {
    if (isMobile || isOverlayOpen()) return;
    e.preventDefault();
    wheelAccum += e.deltaY + e.deltaX;
    if (Math.abs(wheelAccum) >= 40) {
      var dir = wheelAccum > 0 ? 1 : -1;
      wheelAccum = 0;
      clearFollowTimers();
      step(dir, false);
    }
  }, { passive: false });

  window.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      if (isOverlayOpen()) {
        e.preventDefault();
        closeOverlays();
        return;
      }
      if (isDetail) {
        e.preventDefault();
        setDetail(false);
        return;
      }
    }
    if (isOverlayOpen()) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      e.preventDefault();
      clearFollowTimers();
      step(1, false);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      e.preventDefault();
      clearFollowTimers();
      step(-1, false);
    }
  });

  var touchStartX = 0;
  var touchStartY = 0;
  var touchActive = false;

  stageEl.addEventListener('touchstart', function (e) {
    if (e.touches.length !== 1 || isOverlayOpen()) return;
    touchActive = true;
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
  }, { passive: true });

  stageEl.addEventListener('touchend', function (e) {
    if (!touchActive || e.changedTouches.length === 0) return;
    touchActive = false;
    lastTouchEnd = Date.now();
    var t = e.changedTouches[0];
    var dx = t.clientX - touchStartX;
    var dy = t.clientY - touchStartY;

    if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) {
      clearFollowTimers();
      step(dx < 0 ? 1 : -1, false);
      return;
    }
    if (Math.abs(dx) < 12 && Math.abs(dy) < 12) {
      var hit = hitTest(t.clientX, t.clientY);
      if (!hit) return;
      if (hit.type === 'front') {
        setDetail(!isDetail);
      } else if (hit.type === 'rail' && !isDetail) {
        followSlot(hit.slot);
      }
    }
  }, { passive: true });

  prevBtn.addEventListener('click', function () {
    clearFollowTimers();
    step(-1, false);
  });

  nextBtn.addEventListener('click', function () {
    clearFollowTimers();
    step(1, false);
  });

  viewDetailsBtn.addEventListener('click', function () {
    setDetail(true);
  });

  backBtn.addEventListener('click', function () {
    setDetail(false);
  });

  for (var tb = 0; tb < tabBtns.length; tb++) {
    (function (btn) {
      btn.addEventListener('click', function () {
        setTab(Number(btn.getAttribute('data-tab')));
      });
    })(tabBtns[tb]);
  }

  // Initialize
  updateScaling();
  setStaticText(0);
  layout();

  // Opening animation timeline
  var introStarted = false;
  function runEntrance() {
    if (introStarted) return;
    introStarted = true;

    var ease = 'cubic-bezier(.2,.75,.2,1)';
    document.documentElement.classList.remove('pre');

    if (reducedMotion || typeof railSvgEl.animate !== 'function') {
      return;
    }

    railSvgEl.animate(
      [
        { opacity: 0, clipPath: 'inset(0 100% 0 0)' },
        { opacity: 1, clipPath: 'inset(0 0 0 0)' }
      ],
      { duration: 1000, delay: 100, fill: 'backwards', easing: ease }
    );

    navEl.animate(
      [{ opacity: 0 }, { opacity: 1 }],
      { duration: 900, delay: 200, fill: 'backwards', easing: ease }
    );

    shadowEl.animate(
      [{ opacity: 0 }, { opacity: 1 }],
      { duration: 900, delay: 250, fill: 'backwards', easing: ease }
    );

    for (var s = 0; s < 12; s++) {
      garmentEls[s].animate(
        [
          { opacity: 0, translate: '0px -14px' },
          { opacity: 1, translate: '0px 0px' }
        ],
        { duration: 900, delay: 250 + s * 35, fill: 'backwards', easing: ease }
      );
    }

    var lines = document.querySelectorAll('#info .reveal-line');
    for (var l = 0; l < lines.length; l++) {
      lines[l].animate(
        [
          { opacity: 0, transform: 'translateY(105%)' },
          { opacity: 1, transform: 'translateY(0%)' }
        ],
        { duration: 1000, delay: 650 + l * 70, fill: 'backwards', easing: ease }
      );
    }

    var uiParts = [leftIndexEl, ruleEl, viewDetailsBtn, savePieceBtn, pagerEl, footerEl, hintEl];
    for (var u = 0; u < uiParts.length; u++) {
      uiParts[u].animate(
        [{ opacity: 0 }, { opacity: 1 }],
        { duration: 900, delay: 900 + u * 70, fill: 'backwards', easing: ease }
      );
    }
  }

  if (!reducedMotion) {
    window.addEventListener('load', runEntrance);
    setTimeout(runEntrance, 4000);
  } else {
    document.documentElement.classList.remove('pre');
  }
})();
