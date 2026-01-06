/* ================================
   1) Gallery thumbs + mobile swipe (simple fade)
   ================================ */
(function () {
  function switchTo(root, targetId) {
    if (!targetId) return;
    const main = root.querySelector('.fb-main');
    if (!main) return;

    // brief fade dip
    main.classList.add('is-fading');

    // swap after a short delay so the dip is visible
    setTimeout(() => {
      // toggle main items
      root.querySelectorAll('.fb-main-item').forEach(el => {
        const active = el.id === targetId;
        el.classList.toggle('is-active', active);
        el.setAttribute('aria-hidden', active ? 'false' : 'true');
      });

      // sync thumbs
      root.querySelectorAll('.fb-thumb').forEach(b => {
        b.classList.toggle('is-active', b.getAttribute('data-media-id') === targetId);
      });

      // fade back up on next frame
      requestAnimationFrame(() => main.classList.remove('is-fading'));
    }, 120);
  }

  // click on thumb
  document.addEventListener('click', function (e) {
    const btn = e.target.closest('.fb-thumb');
    if (!btn) return;
    const root = btn.closest('[class*="fbundle-"]') || document;
    switchTo(root, btn.getAttribute('data-media-id'));
  });

  // simple swipe on main media (no slide animation)
  const SWIPE_THRESHOLD = 40; // px

  let swipeRoot = null;
  let startX = 0, startY = 0;

  document.addEventListener('touchstart', function (e) {
    const mainItem = e.target.closest('.fb-main-item');
    if (!mainItem) return;
    swipeRoot = mainItem.closest('[class*="fbundle-"]') || document;
    const t = e.changedTouches[0];
    startX = t.clientX; startY = t.clientY;
  }, { passive: true });

  document.addEventListener('touchend', function (e) {
    if (!swipeRoot) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - startX;
    const dy = t.clientY - startY;

    if (Math.abs(dx) < SWIPE_THRESHOLD || Math.abs(dx) <= Math.abs(dy)) {
      swipeRoot = null; return;
    }

    const items = Array.from(swipeRoot.querySelectorAll('.fb-main-item'));
    if (!items.length) { swipeRoot = null; return; }

    let curIdx = items.findIndex(el => el.classList.contains('is-active') || el.getAttribute('aria-hidden') === 'false');
    if (curIdx < 0) curIdx = 0;

    // left swipe -> next, right swipe -> prev
    const nextIdx = dx < 0 ? Math.min(items.length - 1, curIdx + 1) : Math.max(0, curIdx - 1);
    const nextId  = items[nextIdx]?.id;
    if (nextId) switchTo(swipeRoot, nextId);

    swipeRoot = null;
  }, { passive: true });
})();

/* ===============================================
   2) Right column: packs, flavours, totals, ATC,
      modal, auto-jumps, cart drawer
   =============================================== */
document.addEventListener('DOMContentLoaded', function () {
  const root            = document.querySelector('.fbundle-right-content') || document;

  // prices (top of the bundle, not the button)
  const salePriceEl    = root.querySelector('.section--main-price .price--sale');
  const comparePriceEl = root.querySelector('.section--main-price .price--compare');
  // fallback if theme only renders a single price node
  const priceEl        = salePriceEl || root.querySelector('.section--main-price .price');

  const buttonPriceEl   = root.querySelector('.bundle_atc .price');
  const addToCartBtn    = root.querySelector('#bundle_atc_reg');
  const mainCards       = Array.from(root.querySelectorAll('.main-single-product'));
  const flavorCards     = Array.from(root.querySelectorAll('.single-flavor_product'));
  const packTabs        = Array.from(root.querySelectorAll('.single_tab_pack'));
  const listEl          = root.querySelector('#flavour-list');
  const seeMoreBtn      = root.querySelector('.btn-see-more');
  const needMoreBar     = root.querySelector('.bundle-needmore');
  const needMoreText    = needMoreBar?.querySelector('.needmore-text') || null;
  const htmlEl          = document.documentElement;

  /* ---------- Smooth scroll for See-Fewer collapse ---------- */
  function animateScrollTo(toY, duration = 900) {
    const startY = window.scrollY;
    const diff   = toY - startY;
    let start;
    const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    function step(ts) {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      window.scrollTo(0, startY + diff * ease(p));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* ---------- Money: ensure Shopify.formatMoney (with symbol) ---------- */
  const initialPriceText = (priceEl?.textContent || buttonPriceEl?.textContent || '').trim();
  const numMatch      = initialPriceText.match(/([0-9]+(?:[.,][0-9]{1,2})?)/);
  const numericSample = numMatch ? numMatch[1] : '0';
  const prefix        = numMatch ? initialPriceText.slice(0, numMatch.index) : '';
  const suffix        = numMatch ? initialPriceText.slice(numMatch.index + numericSample.length) : '';
  const decimalSep    = (numericSample.includes(',') && !numericSample.includes('.')) ? ',' : '.';
  const token         = decimalSep === ',' ? 'amount_with_comma_separator' : 'amount';
  const derivedFormat = `${prefix}{{${token}}}${suffix}` || '${{amount}}';

  const moneyFormat =
    (window.Shopify && window.Shopify.money_format) ||
    (window.theme && window.theme.moneyFormat) ||
    derivedFormat;

  if (!(window.Shopify && typeof window.Shopify.formatMoney === 'function')) {
    window.Shopify = window.Shopify || {};
    window.Shopify.money_format = moneyFormat || '${{amount}}';
    window.Shopify.formatMoney = function (cents, format) {
      if (typeof cents === 'string') cents = cents.replace('.', '');
      var value = '', placeholderRegex = /\{\{\s*(\w+)\s*\}\}/;
      var formatString = format || this.money_format;
      function def(opt, d){ return typeof opt === 'undefined' ? d : opt; }
      function withDelims(number, precision, thousands, decimal){
        precision = def(precision, 2); thousands = def(thousands, ','); decimal = def(decimal, '.');
        if (isNaN(number) || number == null) return 0;
        number = (number / 100.0).toFixed(precision);
        var parts = number.split('.');
        var dollars = parts[0].replace(/(\d)(?=(\d\d\d)+(?!\d))/g, '$1' + thousands);
        var cents = parts[1] ? decimal + parts[1] : '';
        return dollars + cents;
      }
      switch ((formatString.match(placeholderRegex) || [,'amount'])[1]) {
        case 'amount': value = withDelims(cents, 2); break;
        case 'amount_no_decimals': value = withDelims(cents, 0); break;
        case 'amount_with_comma_separator': value = withDelims(cents, 2, '.', ','); break;
        case 'amount_no_decimals_with_comma_separator': value = withDelims(cents, 0, '.', ','); break;
        default: value = withDelims(cents, 2);
      }
      return formatString.replace(placeholderRegex, value);
    };
  } else if (!window.Shopify.money_format) {
    window.Shopify.money_format = moneyFormat;
  }
  const shopifyFormat = (cents) =>
    window.Shopify.formatMoney(Math.round(cents), window.Shopify.money_format);

  /* ---------- Pack helpers (dynamic from customizer) ---------- */
  const packSizes = packTabs
    .map(t => parseInt(t.dataset.pack, 10))
    .filter(n => Number.isFinite(n))
    .sort((a,b) => a - b);

  const maxPack = packSizes.length ? packSizes[packSizes.length - 1] : 24;

  const packTabBySize = (size) =>
    packTabs.find(t => parseInt(t.dataset.pack, 10) === size);

  const getActivePackSize = () => {
    const active = root.querySelector('.single_tab_pack.active');
    return active ? parseInt(active.dataset.pack, 10) : (packSizes[Math.floor(packSizes.length/2)] || 3);
  };

  const getExpansion = () =>
    !!(listEl && (listEl.classList.contains('is-expanded') ||
      seeMoreBtn?.getAttribute('aria-expanded') === 'true'));

  const setExpansion = (expanded) => {
    if (!listEl || !seeMoreBtn) return;
    listEl.classList.toggle('is-expanded', !!expanded);
    seeMoreBtn.setAttribute('aria-expanded', String(!!expanded));
    const label = seeMoreBtn.querySelector('.label');
    if (label) {
    const moreText = seeMoreBtn.getAttribute('data-see_more') || 'See More';
    const lessText = seeMoreBtn.getAttribute('data-see_less') || 'See Less';
    label.textContent = expanded ? lessText : moreText;
    }
  };

  // Smallest pack that can hold `count` (else largest)
  const targetPackForCount = (count) => {
    for (const s of packSizes) if (count <= s) return s;
    return packSizes[packSizes.length - 1] || count;
  };

  // Swap button text based on active device
  const refreshMainButtons = () => {
    mainCards.forEach((card) => {
      const btn = card.querySelector('.main_product_btn');
      if (!btn) return;
      const selectedTxt = btn.getAttribute('data-selected_btn_text');
      const originalTxt = btn.getAttribute('data-original_btn_text');
      btn.textContent = card.classList.contains('active')
        ? (selectedTxt || btn.textContent)
        : (originalTxt || btn.textContent);
    });
  };

  /* ---------- Variant + price from global `allvariants` ---------- */
  function getActiveDeviceHandle() {
    const active = root.querySelector('.main-single-product.active');
    return active ? (active.getAttribute('data-option1') || active.dataset.option1 || '').trim() : '';
  }
  function getActivePackHandle() {
    const activeTab = root.querySelector('.single_tab_pack.active');
    return activeTab ? (activeTab.getAttribute('data-option2') || activeTab.dataset.option2 || '').trim() : '';
  }
  function findVariantObj() {
    const o1 = getActiveDeviceHandle();
    const o2 = getActivePackHandle();
    const arr = window.allvariants || window.AllVariants || [];
    return arr.find(v => String(v.option1) === o1 && String(v.option2) === o2) || null;
  }

  // UPDATED: set main price, compare-at price (if present), and button price
  function updateVariantAndPrice() {
  const v = findVariantObj();
  if (!v) return;

  const priceStr   = v.price || v.price_money || '';
  const compareStr = v.compare_at_price || v.comparePrice || v.compare || '';

  // Top price area
  if (salePriceEl && comparePriceEl) {
    // always set sale/current price
    salePriceEl.textContent = priceStr;

    // show compare price only if it's present and different
    const shouldShowCompare = !!compareStr && compareStr !== priceStr;

    comparePriceEl.textContent = compareStr || '';
    comparePriceEl.style.display = shouldShowCompare ? '' : 'none';
    // also flip the Liquid "hidden" class so CSS stays in sync
    comparePriceEl.classList.toggle('hidden', !shouldShowCompare);
  } else if (priceEl) {
    // fallback: single price node
    priceEl.textContent = priceStr;
  }

  // ATC button price
  if (buttonPriceEl) buttonPriceEl.textContent = priceStr;
  }


  /* ---------- Selection state + ATC + NEEDMORE message ---------- */
  const totalSelected = () =>
    flavorCards.reduce((sum, c) => sum + (parseInt(c.dataset.qty || '0', 10) || 0), 0);

  const blocked = (el) => { if (!el) return; el.classList.add('is-blocked'); setTimeout(() => el.classList.remove('is-blocked'), 320); };
  const show = (el) => { if (el) { el.hidden = false; el.removeAttribute('hidden'); } };
  const hide = (el) => { if (el) { el.hidden = true;  el.setAttribute('hidden', ''); } };

  // button progress node (x/x Selected)
  const ensureProgressNode = () => {
    if (!addToCartBtn) return null;
    let n = addToCartBtn.querySelector('.atc-progress');
    if (!n) {
      n = document.createElement('span');
      n.className = 'atc-progress';
      const txt = addToCartBtn.querySelector('.atc_text');
      addToCartBtn.insertBefore(n, txt || addToCartBtn.firstChild);
    }
    return n;
  };

  const meetsPackRequirement = () => totalSelected() === getActivePackSize();

  const updateNeedMoreBar = () => {
    if (!needMoreBar) return;
    const count = totalSelected();
    const limit = getActivePackSize();
    const remain = Math.max(0, limit - count);
    if (remain === 0) {
      hide(needMoreBar);
      return;
    }
    const text = `Wybierz jeszcze ${remain} smak${remain === 1 ? '' : (remain >= 2 && remain <= 4 ? 'i' : 'ów')}, aby skompletować swój zestaw`;
    if (needMoreText) needMoreText.textContent = text;
    else needMoreBar.textContent = text;
    show(needMoreBar);
  };

  const updateATCUI = () => {
    if (!addToCartBtn) return;
    const count = totalSelected();
    const limit = getActivePackSize();
    const ok    = count === limit;

    const progressNode = ensureProgressNode();
    const atcText   = addToCartBtn.querySelector('.atc_text');
    const priceWrap = addToCartBtn.querySelector('.final-atc-price');

    if (!ok) {
      addToCartBtn.disabled = true;
      addToCartBtn.classList.add('is-disabled');
      addToCartBtn.setAttribute('aria-disabled', 'true');
      if (progressNode) { progressNode.textContent = `${count}/${limit} WYBRANE`; progressNode.style.display = ''; }
      if (atcText)   atcText.style.display = 'none';
      if (priceWrap) priceWrap.style.display = 'none';
    } else {
      addToCartBtn.disabled = false;
      addToCartBtn.classList.remove('is-disabled');
      addToCartBtn.setAttribute('aria-disabled', 'false');
      if (progressNode) progressNode.style.display = 'none';
      if (atcText)   atcText.style.display = '';
      if (priceWrap) priceWrap.style.display = '';
    }

    updateNeedMoreBar();
  };

  /* ---------- Flavour qty helpers ---------- */
  const setQty = (card, qty) => {
    if (!card) return;
    qty = Math.max(0, qty);
    card.dataset.qty = String(qty);

    const addBtn  = card.querySelector('.btn-add');
    const qtyWrap = card.querySelector('.qty-controls');
    const qtyNum  = card.querySelector('.qty-count');
    if (qtyNum) qtyNum.textContent = qty;

    if (qty > 0) { card.classList.add('is-selected'); hide(addBtn); show(qtyWrap); }
    else { card.classList.remove('is-selected'); hide(qtyWrap); show(addBtn); }
  };

  const clearAllFlavours = () => flavorCards.forEach(c => setQty(c, 0));

  // Defaults: first `size` flavours => 1, rest 0
  const preselectDefaultsForPack = (size) => {
    clearAllFlavours();
    const n = Math.min(size, flavorCards.length);
    for (let i = 0; i < n; i++) setQty(flavorCards[i], 1);
  };

  const activatePack = (size, { presetDefaults = false, preserveExpansion = false } = {}) => {
    packTabs.forEach(t => t.classList.remove('active'));
    const tab = packTabBySize(size);
    if (tab) tab.classList.add('active');

    if (presetDefaults) preselectDefaultsForPack(size);

    // Auto-open "See More" when Complete Pack selected; otherwise follow preserveExpansion
    if (size === maxPack) {
      setExpansion(true);
    } else if (!preserveExpansion) {
      setExpansion(false);
    }

    refreshMainButtons();
    updateVariantAndPrice();
    updateATCUI();
  };

  const autoJumpToCorrectPack = () => {
    const count   = totalSelected();
    const current = getActivePackSize();
    const target  = targetPackForCount(count);
    if (target !== current) {
      const wasExpanded = getExpansion();
      activatePack(target, { presetDefaults: false, preserveExpansion: true });
      if (target === maxPack) setExpansion(true); else setExpansion(wasExpanded);
    } else {
      updateATCUI();
    }
  };

  /* ---------- FLAVOR MODAL ---------- */
  function openFlavorModal(modal){
    if (!modal) return;
    modal.hidden = false;
    modal.classList.add('is-open');
    htmlEl.classList.add('fb-no-scroll');
    const closeBtn = modal.querySelector('.flavor-modal__close');
    if (closeBtn) closeBtn.focus();
  }
  function closeFlavorModal(modal){
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.hidden = true;
    htmlEl.classList.remove('fb-no-scroll');
  }

  /* ---------- INIT: default pack from section setting, preselect first N ---------- */
  (function initDefaults(){
  // Read “1 / 2 / 3” from the data attribute you added in Liquid
  const idxFromSetting = parseInt(root.getAttribute('data-default-pack-index'), 10);

  // Convert to a 0-based index, clamp to available tabs
  const zeroBased =
  Number.isFinite(idxFromSetting)
    ? Math.max(0, Math.min(packTabs.length - 1, idxFromSetting - 1))
    : Math.floor(packTabs.length / 2); // fallback = middle, like before

  // Pick the tab in the **rendered order**, then take its numeric size
  const initialTab  = packTabs[zeroBased] || packTabs[0];
  const initialSize = parseInt(initialTab?.dataset.pack, 10) || 3;

  // This already opens “See more” when the max/complete pack is chosen
  activatePack(initialSize, { presetDefaults: true, preserveExpansion: false });

  updateVariantAndPrice();
  updateATCUI();
  })();



  /* ---------- Delegated events ---------- */
  root.addEventListener('click', function (e) {
    // Open modal (info icon)
    const infoBtn = e.target.closest('.flavor-info-btn');
    if (infoBtn) {
      const card  = infoBtn.closest('.single-flavor_product');
      const modal = card && card.querySelector('.flavor-modal');
      openFlavorModal(modal);
      return;
    }
    // Close modal (overlay or X)
    const modalClose = e.target.closest('.flavor-modal__close, .flavor-modal__overlay');
    if (modalClose) {
      const modal = modalClose.closest('.flavor-modal');
      closeFlavorModal(modal);
      return;
    }

    // Pack tabs (manual click)
    const packTab = e.target.closest('.single_tab_pack');
    if (packTab) {
      packTabs.forEach(t => t.classList.remove('active'));
      packTab.classList.add('active');
      const size = parseInt(packTab.dataset.pack, 10) || getActivePackSize();
      activatePack(size, { presetDefaults: true, preserveExpansion: false });
      return;
    }

    // See More / Fewer
    const seeBtn = e.target.closest('.btn-see-more');
    if (seeBtn && listEl) {
      const wasExpanded = seeBtn.getAttribute('aria-expanded') === 'true';
      setExpansion(!wasExpanded);
      if (wasExpanded) {
        const sectionTopEl =
          root.querySelector('.section--flavour-products-wrapper')
          || root.querySelector('.section--flavour-products-container')
          || listEl;
        requestAnimationFrame(() => {
          const rect = sectionTopEl.getBoundingClientRect();
          const top  = window.scrollY + rect.top - 84 - 12;
          animateScrollTo(top, 900);
        });
      }
      return;
    }

    // Flavour ADD+
    const addBtn  = e.target.closest('.btn-add');
    if (addBtn) {
      const card = addBtn.closest('.single-flavor_product');
      const remainingMax = (packSizes[packSizes.length - 1] || 24) - totalSelected();
      if (remainingMax <= 0) return blocked(addBtn);
      setQty(card, 1);
      autoJumpToCorrectPack();
      return;
    }

    // Flavour −
    const minusBtn = e.target.closest('.btn-minus');
    if (minusBtn) {
      const card = minusBtn.closest('.single-flavor_product');
      const current = parseInt(card?.dataset.qty || '0', 10) || 0;
      setQty(card, Math.max(0, current - 1));
      autoJumpToCorrectPack();
      return;
    }

    // Flavour +
    const plusBtn  = e.target.closest('.btn-plus');
    if (plusBtn) {
      const card = plusBtn.closest('.single-flavor_product');
      const remainingMax = (packSizes[packSizes.length - 1] || 24) - totalSelected();
      if (remainingMax <= 0) return blocked(card?.querySelector('.qty-controls'));
      const current = parseInt(card?.dataset.qty || '0', 10) || 0;
      setQty(card, current + 1);
      autoJumpToCorrectPack();
      return;
    }

    // Click anywhere on a flavor card (except controls) opens modal
    const cardClick = e.target.closest('.single-flavor_product');
    if (cardClick &&
        !e.target.closest('.btn-add') &&
        !e.target.closest('.btn-minus') &&
        !e.target.closest('.btn-plus') &&
        !e.target.closest('.flavor-controls') &&
        !e.target.closest('.flavor-info-btn')) {
      const modal = cardClick.querySelector('.flavor-modal');
      openFlavorModal(modal);
      return;
    }

    // Main device select
    const mainCard = e.target.closest('.main-single-product');
    if (mainCard) {
      mainCards.forEach(c => c.classList.remove('active'));
      mainCard.classList.add('active');
      refreshMainButtons();
      updateVariantAndPrice();
      updateATCUI();
      return;
    }
  });

  // ESC closes any open modal
  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape') {
      const open = document.querySelector('.flavor-modal.is-open');
      if (open) closeFlavorModal(open);
    }
  });

  // Optional keyboard for pack tabs (if role="button" set in Liquid)
  root.addEventListener('keydown', (e) => {
    const tab = e.target.closest('.single_tab_pack[role="button"]');
    if (!tab) return;
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tab.click(); }
  });

  /* ---------- Add to Cart (single variant + line item properties) ---------- */
  function getCurrentVariantId() {
    const v = findVariantObj();
    const id = v && parseInt(v.variantid, 10);
    return Number.isFinite(id) ? id : null;
  }

  function selectedFlavorProperties() {
    const props = {};
    let idx = 1;
    for (const card of flavorCards) {
      const q = parseInt(card.dataset.qty || '0', 10) || 0;
      if (q > 0) {
        const title =
          card.getAttribute('data-title') ||
          card.querySelector('.flavor-title')?.textContent?.trim() ||
          `Flavor ${idx}`;
        props[`Flavor ${idx}`] = `${q} × ${title}`;
        idx++;
      }
    }
    return props;
  }

  const setATCLoading = (loading) => {
    if (!addToCartBtn) return;
    addToCartBtn.classList.toggle('is-loading', loading);
    addToCartBtn.setAttribute('aria-busy', loading ? 'true' : 'false');
    addToCartBtn.disabled = !!loading;

    let spinner = addToCartBtn.querySelector('.btn-spinner');
    if (loading && !spinner) {
      spinner = document.createElement('span');
      spinner.className = 'btn-spinner';
      spinner.setAttribute('aria-hidden', 'true');
      addToCartBtn.appendChild(spinner);
    }
  };

  async function addToCartWithDrawer(payload) {
    const res = await fetch('/cart/add.js', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      let msg = 'Could not add to cart.';
      try {
        const data = await res.json();
        if (data?.description) msg = data.description;
        if (data?.message) msg = data.message;
      } catch (_){}
      throw new Error(msg);
    }

    const data = await res.json();
    const cartUI = document.querySelector('cart-notification') || document.querySelector('cart-drawer');
    if (cartUI && typeof cartUI.renderContents === 'function') {
      cartUI.renderContents(data);
      const drawerEl = document.querySelector('.drawer');
      if (drawerEl) drawerEl.classList.remove('is-empty');
    } else {
      window.location.href = '/cart';
    }
  }

  if (addToCartBtn) {
    addToCartBtn.addEventListener('click', async function (e) {
      e.preventDefault();

      if (!meetsPackRequirement()) {
        blocked(addToCartBtn);
        updateATCUI();
        return;
      }

      const vid = getCurrentVariantId();
      if (!vid) {
        alert('Sorry, this combination is unavailable.');
        return;
      }

      const cartUI = document.querySelector('cart-notification') || document.querySelector('cart-drawer');
      const sections = cartUI?.getSectionsToRender?.().map(s => s.id);

      const payload = {
        items: [{
          id: vid,
          quantity: 1,
          properties: selectedFlavorProperties(),
        }],
        ...(sections ? { sections } : {}),
        sections_url: window.location.pathname
      };

      setATCLoading(true);
      try {
        await addToCartWithDrawer(payload);
      } catch (err) {
        console.error('Add to cart failed', err);
        alert(err?.message || 'Sorry, something went wrong adding to cart. Please try again.');
      } finally {
        setATCLoading(false);
      }
    });
  }

  // Final sync
  refreshMainButtons();
  updateVariantAndPrice();
  updateATCUI();
});