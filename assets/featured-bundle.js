// (function(){function switchTo(root,targetId){if(!targetId)return;const main=root.querySelector('.fb-main');if(!main)return;main.classList.add('is-fading');setTimeout(()=>{root.querySelectorAll('.fb-main-item').forEach(el=>{const active=el.id===targetId;el.classList.toggle('is-active',active);el.setAttribute('aria-hidden',active?'false':'true')});root.querySelectorAll('.fb-thumb').forEach(b=>{b.classList.toggle('is-active',b.getAttribute('data-media-id')===targetId)});requestAnimationFrame(()=>main.classList.remove('is-fading'))},120)}
// document.addEventListener('click',function(e){const btn=e.target.closest('.fb-thumb');if(!btn)return;const root=btn.closest('[class*="fbundle-"]')||document;switchTo(root,btn.getAttribute('data-media-id'))});const SWIPE_THRESHOLD=40;let swipeRoot=null;let startX=0,startY=0;document.addEventListener('touchstart',function(e){const mainItem=e.target.closest('.fb-main-item');if(!mainItem)return;swipeRoot=mainItem.closest('[class*="fbundle-"]')||document;const t=e.changedTouches[0];startX=t.clientX;startY=t.clientY},{passive:!0});document.addEventListener('touchend',function(e){if(!swipeRoot)return;const t=e.changedTouches[0];const dx=t.clientX-startX;const dy=t.clientY-startY;if(Math.abs(dx)<SWIPE_THRESHOLD||Math.abs(dx)<=Math.abs(dy)){swipeRoot=null;return}
// const items=Array.from(swipeRoot.querySelectorAll('.fb-main-item'));if(!items.length){swipeRoot=null;return}
// let curIdx=items.findIndex(el=>el.classList.contains('is-active')||el.getAttribute('aria-hidden')==='false');if(curIdx<0)curIdx=0;const nextIdx=dx<0?Math.min(items.length-1,curIdx+1):Math.max(0,curIdx-1);const nextId=items[nextIdx]?.id;if(nextId)switchTo(swipeRoot,nextId);swipeRoot=null},{passive:!0})})();document.addEventListener('DOMContentLoaded',function(){const root=document.querySelector('.fbundle-right-content')||document;const salePriceEl=root.querySelector('.section--main-price .price--sale');const comparePriceEl=root.querySelector('.section--main-price .price--compare');const lowestcomparePriceEl = root.querySelector('.lowest--compare-price');const priceEl=salePriceEl||root.querySelector('.section--main-price .price');const buttonPriceEl=root.querySelector('.bundle_atc .price');const addToCartBtn=root.querySelector('#bundle_atc_reg');const mainCards=Array.from(root.querySelectorAll('.main-single-product'));const flavorCards=Array.from(root.querySelectorAll('.single-flavor_product'));const packTabs=Array.from(root.querySelectorAll('.single_tab_pack'));const listEl=root.querySelector('#flavour-list');const seeMoreBtn=root.querySelector('.btn-see-more');const needMoreBar=root.querySelector('.bundle-needmore');const needMoreText=needMoreBar?.querySelector('.needmore-text')||null;const htmlEl=document.documentElement;function animateScrollTo(toY,duration=900){const startY=window.scrollY;const diff=toY-startY;let start;const ease=(t)=>(t<0.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2);function step(ts){if(!start)start=ts;const p=Math.min((ts-start)/duration,1);window.scrollTo(0,startY+diff*ease(p));if(p<1)requestAnimationFrame(step);}
// requestAnimationFrame(step)}
// const initialPriceText=(priceEl?.textContent||buttonPriceEl?.textContent||'').trim();const numMatch=initialPriceText.match(/([0-9]+(?:[.,][0-9]{1,2})?)/);const numericSample=numMatch?numMatch[1]:'0';const prefix=numMatch?initialPriceText.slice(0,numMatch.index):'';const suffix=numMatch?initialPriceText.slice(numMatch.index+numericSample.length):'';const decimalSep=(numericSample.includes(',')&&!numericSample.includes('.'))?',':'.';const token=decimalSep===','?'amount_with_comma_separator':'amount';const derivedFormat=`${prefix}{{${token}}}${suffix}`||'${{amount}}';const moneyFormat=(window.Shopify&&window.Shopify.money_format)||(window.theme&&window.theme.moneyFormat)||derivedFormat;if(!(window.Shopify&&typeof window.Shopify.formatMoney==='function')){window.Shopify=window.Shopify||{};window.Shopify.money_format=moneyFormat||'${{amount}}';window.Shopify.formatMoney=function(cents,format){if(typeof cents==='string')cents=cents.replace('.','');var value='',placeholderRegex=/\{\{\s*(\w+)\s*\}\}/;var formatString=format||this.money_format;function def(opt,d){return typeof opt==='undefined'?d:opt}
// function withDelims(number,precision,thousands,decimal){precision=def(precision,2);thousands=def(thousands,',');decimal=def(decimal,'.');if(isNaN(number)||number==null)return 0;number=(number/100.0).toFixed(precision);var parts=number.split('.');var dollars=parts[0].replace(/(\d)(?=(\d\d\d)+(?!\d))/g,'$1'+thousands);var cents=parts[1]?decimal+parts[1]:'';return dollars+cents}
// switch((formatString.match(placeholderRegex)||[,'amount'])[1]){case 'amount':value=withDelims(cents,2);break;case 'amount_no_decimals':value=withDelims(cents,0);break;case 'amount_with_comma_separator':value=withDelims(cents,2,'.',',');break;case 'amount_no_decimals_with_comma_separator':value=withDelims(cents,0,'.',',');break;default:value=withDelims(cents,2)}
// return formatString.replace(placeholderRegex,value)}}else if(!window.Shopify.money_format){window.Shopify.money_format=moneyFormat}
// const shopifyFormat=(cents)=>window.Shopify.formatMoney(Math.round(cents),window.Shopify.money_format);const packSizes=packTabs.map(t=>parseInt(t.dataset.pack,10)).filter(n=>Number.isFinite(n)).sort((a,b)=>a-b);const maxPack=packSizes.length?packSizes[packSizes.length-1]:24;const packTabBySize=(size)=>packTabs.find(t=>parseInt(t.dataset.pack,10)===size);const getActivePackSize=()=>{const active=root.querySelector('.single_tab_pack.active');return active?parseInt(active.dataset.pack,10):(packSizes[Math.floor(packSizes.length/2)]||3)};const getExpansion=()=>!!(listEl&&(listEl.classList.contains('is-expanded')||seeMoreBtn?.getAttribute('aria-expanded')==='true'));const setExpansion=(expanded)=>{if(!listEl||!seeMoreBtn)return;listEl.classList.toggle('is-expanded',!!expanded);seeMoreBtn.setAttribute('aria-expanded',String(!!expanded));const label=seeMoreBtn.querySelector('.label');if(label){const moreText=seeMoreBtn.getAttribute('data-see_more')||'See More';const lessText=seeMoreBtn.getAttribute('data-see_less')||'See Less';label.textContent=expanded?lessText:moreText}};const targetPackForCount=(count)=>{for(const s of packSizes)if(count<=s)return s;return packSizes[packSizes.length-1]||count};const refreshMainButtons=()=>{mainCards.forEach((card)=>{const btn=card.querySelector('.main_product_btn');if(!btn)return;const selectedTxt=btn.getAttribute('data-selected_btn_text');const originalTxt=btn.getAttribute('data-original_btn_text');btn.textContent=card.classList.contains('active')?(selectedTxt||btn.textContent):(originalTxt||btn.textContent)})};function getActiveDeviceHandle(){const active=root.querySelector('.main-single-product.active');return active?(active.getAttribute('data-option1')||active.dataset.option1||'').trim():''}
// function getActivePackHandle(){const activeTab=root.querySelector('.single_tab_pack.active');return activeTab?(activeTab.getAttribute('data-option2')||activeTab.dataset.option2||'').trim():''}
// function findVariantObj(){const o1=getActiveDeviceHandle();const o2=getActivePackHandle();const arr=window.allvariants||window.AllVariants||[];return arr.find(v=>String(v.option1)===o1&&String(v.option2)===o2)||null}
// function updateVariantAndPrice(){const v=findVariantObj();if(!v)return;const priceStr=v.price||v.price_money||'';const compareStr=v.compare_at_price||v.comparePrice||v.compare||'';if(salePriceEl&&comparePriceEl){salePriceEl.textContent=priceStr;const shouldShowCompare=!!compareStr&&compareStr!==priceStr;comparePriceEl.textContent=compareStr||'';lowestcomparePriceEl.textContent=compareStr||'';comparePriceEl.style.display=shouldShowCompare?'':'none';comparePriceEl.classList.toggle('hidden',!shouldShowCompare)}else if(priceEl){priceEl.textContent=priceStr}
// if(buttonPriceEl)buttonPriceEl.textContent=priceStr}
// const totalSelected=()=>flavorCards.reduce((sum,c)=>sum+(parseInt(c.dataset.qty||'0',10)||0),0);const blocked=(el)=>{if(!el)return;el.classList.add('is-blocked');setTimeout(()=>el.classList.remove('is-blocked'),320)};const show=(el)=>{if(el){el.hidden=!1;el.removeAttribute('hidden')}};const hide=(el)=>{if(el){el.hidden=!0;el.setAttribute('hidden','')}};const ensureProgressNode=()=>{if(!addToCartBtn)return null;let n=addToCartBtn.querySelector('.atc-progress');if(!n){n=document.createElement('span');n.className='atc-progress';const txt=addToCartBtn.querySelector('.atc_text');addToCartBtn.insertBefore(n,txt||addToCartBtn.firstChild)}
// return n};const meetsPackRequirement=()=>totalSelected()===getActivePackSize();const updateNeedMoreBar=()=>{if(!needMoreBar)return;const count=totalSelected();const limit=getActivePackSize();const remain=Math.max(0,limit-count);if(remain===0){hide(needMoreBar);return}
// const text=`Wybierz jeszcze ${remain} smak${remain === 1 ? '' : (remain >= 2 && remain <= 4 ? 'i' : 'ów')}, aby skompletować swój zestaw`;if(needMoreText)needMoreText.textContent=text;else needMoreBar.textContent=text;show(needMoreBar)};const updateATCUI=()=>{if(!addToCartBtn)return;const count=totalSelected();const limit=getActivePackSize();const ok=count===limit;const progressNode=ensureProgressNode();const atcText=addToCartBtn.querySelector('.atc_text');const priceWrap=addToCartBtn.querySelector('.final-atc-price');if(!ok){addToCartBtn.disabled=!0;addToCartBtn.classList.add('is-disabled');addToCartBtn.setAttribute('aria-disabled','true');if(progressNode){progressNode.textContent=`${count}/${limit} WYBRANE`;progressNode.style.display=''}
// if(atcText)atcText.style.display='none';if(priceWrap)priceWrap.style.display='none'}else{addToCartBtn.disabled=!1;addToCartBtn.classList.remove('is-disabled');addToCartBtn.setAttribute('aria-disabled','false');if(progressNode)progressNode.style.display='none';if(atcText)atcText.style.display='';if(priceWrap)priceWrap.style.display=''}
// updateNeedMoreBar()};const setQty=(card,qty)=>{if(!card)return;qty=Math.max(0,qty);card.dataset.qty=String(qty);const addBtn=card.querySelector('.btn-add');const qtyWrap=card.querySelector('.qty-controls');const qtyNum=card.querySelector('.qty-count');if(qtyNum)qtyNum.textContent=qty;if(qty>0){card.classList.add('is-selected');hide(addBtn);show(qtyWrap)}else{card.classList.remove('is-selected');hide(qtyWrap);show(addBtn)}};const clearAllFlavours=()=>flavorCards.forEach(c=>setQty(c,0));const preselectDefaultsForPack=(size)=>{clearAllFlavours();const n=Math.min(size,flavorCards.length);for(let i=0;i<n;i++)setQty(flavorCards[i],1);};const activatePack=(size,{presetDefaults=!1,preserveExpansion=!1}={})=>{packTabs.forEach(t=>t.classList.remove('active'));const tab=packTabBySize(size);if(tab)tab.classList.add('active');if(presetDefaults)preselectDefaultsForPack(size);if(size===maxPack){setExpansion(!0)}else if(!preserveExpansion){setExpansion(!1)}
// refreshMainButtons();updateVariantAndPrice();updateATCUI()};const autoJumpToCorrectPack=()=>{const count=totalSelected();const current=getActivePackSize();const target=targetPackForCount(count);if(target!==current){const wasExpanded=getExpansion();activatePack(target,{presetDefaults:!1,preserveExpansion:!0});if(target===maxPack)setExpansion(!0);else setExpansion(wasExpanded)}else{updateATCUI()}};function openFlavorModal(modal){if(!modal)return;modal.hidden=!1;modal.classList.add('is-open');htmlEl.classList.add('fb-no-scroll');const closeBtn=modal.querySelector('.flavor-modal__close');if(closeBtn)closeBtn.focus();}
// function closeFlavorModal(modal){if(!modal)return;modal.classList.remove('is-open');modal.hidden=!0;htmlEl.classList.remove('fb-no-scroll')}(function initDefaults(){const idxFromSetting=parseInt(root.getAttribute('data-default-pack-index'),10);const zeroBased=Number.isFinite(idxFromSetting)?Math.max(0,Math.min(packTabs.length-1,idxFromSetting-1)):Math.floor(packTabs.length/2);const initialTab=packTabs[zeroBased]||packTabs[0];const initialSize=parseInt(initialTab?.dataset.pack,10)||3;activatePack(initialSize,{presetDefaults:!0,preserveExpansion:!1});updateVariantAndPrice();updateATCUI()})();root.addEventListener('click',function(e){const infoBtn=e.target.closest('.flavor-info-btn');if(infoBtn){const card=infoBtn.closest('.single-flavor_product');const modal=card&&card.querySelector('.flavor-modal');openFlavorModal(modal);return}
// const modalClose=e.target.closest('.flavor-modal__close, .flavor-modal__overlay');if(modalClose){const modal=modalClose.closest('.flavor-modal');closeFlavorModal(modal);return}
// const packTab=e.target.closest('.single_tab_pack');if(packTab){packTabs.forEach(t=>t.classList.remove('active'));packTab.classList.add('active');const size=parseInt(packTab.dataset.pack,10)||getActivePackSize();activatePack(size,{presetDefaults:!0,preserveExpansion:!1});return}
// const seeBtn=e.target.closest('.btn-see-more');if(seeBtn&&listEl){const wasExpanded=seeBtn.getAttribute('aria-expanded')==='true';setExpansion(!wasExpanded);if(wasExpanded){const sectionTopEl=root.querySelector('.section--flavour-products-wrapper')||root.querySelector('.section--flavour-products-container')||listEl;requestAnimationFrame(()=>{const rect=sectionTopEl.getBoundingClientRect();const top=window.scrollY+rect.top-84-12;animateScrollTo(top,900)})}
// return}
// const addBtn=e.target.closest('.btn-add');if(addBtn){const card=addBtn.closest('.single-flavor_product');const remainingMax=(packSizes[packSizes.length-1]||24)-totalSelected();if(remainingMax<=0)return blocked(addBtn);setQty(card,1);autoJumpToCorrectPack();return}
// const minusBtn=e.target.closest('.btn-minus');if(minusBtn){const card=minusBtn.closest('.single-flavor_product');const current=parseInt(card?.dataset.qty||'0',10)||0;setQty(card,Math.max(0,current-1));autoJumpToCorrectPack();return}
// const plusBtn=e.target.closest('.btn-plus');if(plusBtn){const card=plusBtn.closest('.single-flavor_product');const remainingMax=(packSizes[packSizes.length-1]||24)-totalSelected();if(remainingMax<=0)return blocked(card?.querySelector('.qty-controls'));const current=parseInt(card?.dataset.qty||'0',10)||0;setQty(card,current+1);autoJumpToCorrectPack();return}
// const cardClick=e.target.closest('.single-flavor_product');if(cardClick&&!e.target.closest('.btn-add')&&!e.target.closest('.btn-minus')&&!e.target.closest('.btn-plus')&&!e.target.closest('.flavor-controls')&&!e.target.closest('.flavor-info-btn')){const modal=cardClick.querySelector('.flavor-modal');openFlavorModal(modal);return}
// const mainCard=e.target.closest('.main-single-product');if(mainCard){mainCards.forEach(c=>c.classList.remove('active'));mainCard.classList.add('active');refreshMainButtons();updateVariantAndPrice();updateATCUI();return}});document.addEventListener('keydown',(ev)=>{if(ev.key==='Escape'){const open=document.querySelector('.flavor-modal.is-open');if(open)closeFlavorModal(open);}});root.addEventListener('keydown',(e)=>{const tab=e.target.closest('.single_tab_pack[role="button"]');if(!tab)return;if(e.key==='Enter'||e.key===' '){e.preventDefault();tab.click()}});function getCurrentVariantId(){const v=findVariantObj();const id=v&&parseInt(v.variantid,10);return Number.isFinite(id)?id:null}
// function selectedFlavorProperties(){const props={};let idx=1;for(const card of flavorCards){const q=parseInt(card.dataset.qty||'0',10)||0;if(q>0){const title=card.getAttribute('data-title')||card.querySelector('.flavor-title')?.textContent?.trim()||`Flavor ${idx}`;props[`Flavor ${idx}`]=`${q} × ${title}`;idx++}}
// return props}
// const setATCLoading=(loading)=>{if(!addToCartBtn)return;addToCartBtn.classList.toggle('is-loading',loading);addToCartBtn.setAttribute('aria-busy',loading?'true':'false');addToCartBtn.disabled=!!loading;let spinner=addToCartBtn.querySelector('.btn-spinner');if(loading&&!spinner){spinner=document.createElement('span');spinner.className='btn-spinner';spinner.setAttribute('aria-hidden','true');addToCartBtn.appendChild(spinner)}};async function addToCartWithDrawer(payload){const res=await fetch('/cart/add.js',{method:'POST',headers:{'Content-Type':'application/json','Accept':'application/json'},body:JSON.stringify(payload),});if(!res.ok){let msg='Could not add to cart.';try{const data=await res.json();if(data?.description)msg=data.description;if(data?.message)msg=data.message}catch(_){}
// throw new Error(msg)}
// const data=await res.json();const cartUI=document.querySelector('cart-notification')||document.querySelector('cart-drawer');if(cartUI&&typeof cartUI.renderContents==='function'){cartUI.renderContents(data);const drawerEl=document.querySelector('.drawer');if(drawerEl)drawerEl.classList.remove('is-empty');}else{window.location.href='/cart'}}
// if(addToCartBtn){addToCartBtn.addEventListener('click',async function(e){e.preventDefault();if(!meetsPackRequirement()){blocked(addToCartBtn);updateATCUI();return}
// const vid=getCurrentVariantId();if(!vid){alert('Sorry, this combination is unavailable.');return}
// const cartUI=document.querySelector('cart-notification')||document.querySelector('cart-drawer');const sections=cartUI?.getSectionsToRender?.().map(s=>s.id);const payload={items:[{id:vid,quantity:1,properties:selectedFlavorProperties(),}],...(sections?{sections}:{}),sections_url:window.location.pathname};setATCLoading(!0);try{await addToCartWithDrawer(payload)}catch(err){console.error('Add to cart failed',err);alert(err?.message||'Sorry, something went wrong adding to cart. Please try again.')}finally{setATCLoading(!1)}})}
// refreshMainButtons();updateVariantAndPrice();updateATCUI()})

// (function () {
//     function switchTo(root, targetId) {
//         if (!targetId) return;
//         const main = root.querySelector(".fb-main");
//         if (!main) return;
//         main.classList.add("is-fading");
//         setTimeout(() => {
//             root.querySelectorAll(".fb-main-item").forEach((el) => {
//                 const active = el.id === targetId;
//                 el.classList.toggle("is-active", active);
//                 el.setAttribute("aria-hidden", active ? "false" : "true");
//             });
//             root.querySelectorAll(".fb-thumb").forEach((b) => {
//                 b.classList.toggle("is-active", b.getAttribute("data-media-id") === targetId);
//             });
//             requestAnimationFrame(() => main.classList.remove("is-fading"));
//         }, 120);
//     }
//     document.addEventListener("click", function (e) {
//         const btn = e.target.closest(".fb-thumb");
//         if (!btn) return;
//         const root = btn.closest('[class*="fbundle-"]') || document;
//         switchTo(root, btn.getAttribute("data-media-id"));
//     });
//     const SWIPE_THRESHOLD = 40;
//     let swipeRoot = null;
//     let startX = 0,
//         startY = 0;
//     document.addEventListener(
//         "touchstart",
//         function (e) {
//             const mainItem = e.target.closest(".fb-main-item");
//             if (!mainItem) return;
//             swipeRoot = mainItem.closest('[class*="fbundle-"]') || document;
//             const t = e.changedTouches[0];
//             startX = t.clientX;
//             startY = t.clientY;
//         },
//         { passive: !0 }
//     );
//     document.addEventListener(
//         "touchend",
//         function (e) {
//             if (!swipeRoot) return;
//             const t = e.changedTouches[0];
//             const dx = t.clientX - startX;
//             const dy = t.clientY - startY;
//             if (Math.abs(dx) < SWIPE_THRESHOLD || Math.abs(dx) <= Math.abs(dy)) {
//                 swipeRoot = null;
//                 return;
//             }
//             const items = Array.from(swipeRoot.querySelectorAll(".fb-main-item"));
//             if (!items.length) {
//                 swipeRoot = null;
//                 return;
//             }
//             let curIdx = items.findIndex(
//                 (el) => el.classList.contains("is-active") || el.getAttribute("aria-hidden") === "false"
//             );
//             if (curIdx < 0) curIdx = 0;
//             const nextIdx = dx < 0 ? Math.min(items.length - 1, curIdx + 1) : Math.max(0, curIdx - 1);
//             const nextId = items[nextIdx]?.id;
//             if (nextId) switchTo(swipeRoot, nextId);
//             swipeRoot = null;
//         },
//         { passive: !0 }
//     );
// })();

// fine now code start
// (function () {
//   // ---------- helpers ----------
//   function clamp(v, lo, hi) {
//     return Math.max(lo, Math.min(hi, v));
//   }
//   function debounce(fn, wait) {
//     let t;
//     return function (...args) {
//       clearTimeout(t);
//       t = setTimeout(() => fn.apply(this, args), wait);
//     };
//   }

//   // ---------- switch logic (now supports align: "start" | "center") ----------
//   function switchTo(root, targetId, { behavior = "smooth", align = "start" } = {}) {
//     if (!targetId) return;
//     const main = root.querySelector(".fb-main");
//     if (!main) return;

//     const targetEl = root.querySelector(`#${CSS.escape(targetId)}`);
//     if (!targetEl) return;

//     main.classList.add("is-fading");

//     setTimeout(() => {
//       // toggle active states
//       root.querySelectorAll(".fb-main-item").forEach((el) => {
//         const active = el === targetEl;
//         el.classList.toggle("is-active", active);
//         el.setAttribute("aria-hidden", active ? "false" : "true");
//       });
//       root.querySelectorAll(".fb-thumb").forEach((b) => {
//         b.classList.toggle("is-active", b.getAttribute("data-media-id") === targetId);
//       });

//       // compute left to scroll to (support center alignment)
//       let left;
//       if (align === "center") {
//         // center the target element in the container viewport
//         const containerWidth = main.clientWidth;
//         const itemWidth = targetEl.offsetWidth;
//         left = targetEl.offsetLeft - (containerWidth - itemWidth) / 2;
//       } else {
//         // default: align to start (as before)
//         left = targetEl.offsetLeft;
//       }
//       // clamp left to scrollable range
//       left = clamp(left, 0, main.scrollWidth - main.clientWidth);

//       try {
//         main.scrollTo({ left, behavior });
//       } catch (err) {
//         main.scrollLeft = left;
//       }

//       requestAnimationFrame(() => main.classList.remove("is-fading"));
//     }, 120);
//   }

//   // ---------- swipe logic for .fb-main items (unchanged) ----------
//   const SWIPE_THRESHOLD = 40;
//   let swipeRoot = null;
//   let startX = 0,
//     startY = 0;
//   document.addEventListener(
//     "touchstart",
//     function (e) {
//       const mainItem = e.target.closest(".fb-main-item");
//       if (!mainItem) return;
//       swipeRoot = mainItem.closest('[class*="fbundle-"]') || document;
//       const t = e.changedTouches[0];
//       startX = t.clientX;
//       startY = t.clientY;
//     },
//     { passive: !0 }
//   );
//   document.addEventListener(
//     "touchend",
//     function (e) {
//       if (!swipeRoot) return;
//       const t = e.changedTouches[0];
//       const dx = t.clientX - startX;
//       const dy = t.clientY - startY;
//       if (Math.abs(dx) < SWIPE_THRESHOLD || Math.abs(dx) <= Math.abs(dy)) {
//         swipeRoot = null;
//         return;
//       }
//       const items = Array.from(swipeRoot.querySelectorAll(".fb-main-item"));
//       if (!items.length) {
//         swipeRoot = null;
//         return;
//       }
//       let curIdx = items.findIndex(
//         (el) => el.classList.contains("is-active") || el.getAttribute("aria-hidden") === "false"
//       );
//       if (curIdx < 0) curIdx = 0;
//       const nextIdx = dx < 0 ? Math.min(items.length - 1, curIdx + 1) : Math.max(0, curIdx - 1);
//       const nextId = items[nextIdx]?.id;
//       if (nextId) switchTo(swipeRoot, nextId, { behavior: "smooth", align: "center" });
//       swipeRoot = null;
//     },
//     { passive: !0 }
//   );

//   // ---------- drag-to-scroll helper (for .fb-thumbs and .fb-main) ----------
//   function makeDragToScroll(container) {
//     if (!container) return;

//     const MOVE_THRESHOLD = 6; // px - below this it's a tap
//     let isDown = false;
//     let startX = 0;
//     let scrollLeft = 0;
//     let moved = false;

//     // Prevent native image dragging
//     container.querySelectorAll("img").forEach((img) => (img.ondragstart = () => false));

//     const DRAGGING_CLASS = "is-dragging";
//     container.style.touchAction = container.style.touchAction || "pan-y";

//     container.addEventListener("pointerdown", (e) => {
//       if (e.button && e.button !== 0) return; // only primary pointer
//       isDown = true;
//       moved = false;
//       startX = e.clientX;
//       scrollLeft = container.scrollLeft;
//       container.classList.add(DRAGGING_CLASS);
//       if (container.setPointerCapture) container.setPointerCapture(e.pointerId);

//       // disable selection while dragging
//       document.documentElement.style.userSelect = "none";
//       document.documentElement.style.webkitUserSelect = "none";
//     });

//     container.addEventListener("pointermove", (e) => {
//       if (!isDown) return;
//       const x = e.clientX;
//       const walk = x - startX;
//       if (!moved && Math.abs(walk) > MOVE_THRESHOLD) moved = true;
//       if (moved) {
//         container.scrollLeft = scrollLeft - walk;
//         e.preventDefault(); // only while dragging
//       }
//     });

//     function endDrag(e) {
//       if (!isDown) return;
//       isDown = false;
//       container.classList.remove(DRAGGING_CLASS);
//       try {
//         if (e && e.pointerId && container.releasePointerCapture) container.releasePointerCapture(e.pointerId);
//       } catch (err) {}
//       document.documentElement.style.userSelect = "";
//       document.documentElement.style.webkitUserSelect = "";

//       // If moved (a drag), block the immediate click once to avoid accidental click after drag.
//       if (moved) {
//         const blocker = function (ev) {
//           ev.stopImmediatePropagation();
//           ev.preventDefault();
//         };
//         container.addEventListener("click", blocker, { capture: true, once: true });
//         setTimeout(() => {
//           try {
//             container.removeEventListener("click", blocker, { capture: true });
//           } catch (err) {
//             try {
//               container.removeEventListener("click", blocker, true);
//             } catch (e) {}
//           }
//         }, 350);
//       }
//     }

//     container.addEventListener("pointerup", endDrag);
//     container.addEventListener("pointercancel", endDrag);
//     container.addEventListener("pointerleave", (e) => {
//       if (!isDown) return;
//       const rect = container.getBoundingClientRect();
//       if (
//         e.clientX < rect.left - 1 ||
//         e.clientX > rect.right + 1 ||
//         e.clientY < rect.top - 1 ||
//         e.clientY > rect.bottom + 1
//       ) {
//         endDrag(e);
//       }
//     });
//   }

//   // ---------- reliable tap detection on .fb-thumb (call switchTo on tap) ----------
//   const thumbStateByPointer = new Map(); // pointerId -> { el, startX, startY, moved }
//   const recentlyHandledThumb = new WeakMap(); // element -> timestamp when handled

//   document.addEventListener(
//     "pointerdown",
//     (e) => {
//       const thumb = e.target.closest(".fb-thumb");
//       if (!thumb) return;
//       if (e.button && e.button !== 0) return;
//       thumbStateByPointer.set(e.pointerId, {
//         el: thumb,
//         startX: e.clientX,
//         startY: e.clientY,
//         moved: false,
//       });
//       try {
//         thumb.setPointerCapture && thumb.setPointerCapture(e.pointerId);
//       } catch (err) {}
//     },
//     { passive: false }
//   );

//   document.addEventListener(
//     "pointermove",
//     (e) => {
//       const st = thumbStateByPointer.get(e.pointerId);
//       if (!st) return;
//       const dx = e.clientX - st.startX;
//       const dy = e.clientY - st.startY;
//       if (Math.abs(dx) > 6 || Math.abs(dy) > 6) st.moved = true;
//     },
//     { passive: true }
//   );

//   document.addEventListener(
//     "pointerup",
//     (e) => {
//       const st = thumbStateByPointer.get(e.pointerId);
//       if (!st) return;
//       thumbStateByPointer.delete(e.pointerId);
//       const thumb = st.el;
//       try {
//         thumb.releasePointerCapture && thumb.releasePointerCapture(e.pointerId);
//       } catch (err) {}

//       if (!st.moved) {
//         const root = thumb.closest('[class*="fbundle-"]') || document;
//         const targetId = thumb.getAttribute("data-media-id");
//         if (targetId) {
//           recentlyHandledThumb.set(thumb, Date.now());
//           switchTo(root, targetId, { behavior: "smooth", align: "center" });
//         }
//         e.preventDefault && e.preventDefault();
//         e.stopPropagation && e.stopPropagation();
//       }
//     },
//     { passive: false }
//   );

//   // swallow native click if we recently handled the tap programmatically
//   document.addEventListener(
//     "click",
//     (e) => {
//       const thumb = e.target.closest(".fb-thumb");
//       if (!thumb) return;
//       const ts = recentlyHandledThumb.get(thumb);
//       if (!ts) return;
//       if (Date.now() - ts < 500) {
//         e.stopImmediatePropagation();
//         e.preventDefault();
//         return;
//       } else {
//         recentlyHandledThumb.delete(thumb);
//       }
//     },
//     true
//   );

//   // ---------- Centering on scroll end for each .fb-main ----------
//   // For each fbundle root, attach scroll handling to its .fb-main.
//   function initCentering() {
//     const roots = Array.from(document.querySelectorAll('[class*="fbundle-"]'));
//     // fallback if no root wrappers exist - handle global selectors
//     if (!roots.length) {
//       const main = document.querySelector(".fb-main");
//       if (main) attachCenteringTo(main, document);
//       return;
//     }
//     roots.forEach((root) => {
//       const main = root.querySelector(".fb-main");
//       if (main) attachCenteringTo(main, root);
//     });
//   }

//   // Attach centering logic to a specific main container scoped to root
//   function attachCenteringTo(main, root) {
//     if (!main) return;

//     // ignore scroll events caused by our own programmatic scrolls for a short window
//     let ignoreScrollUntil = 0;
//     function markProgrammaticScrollWindow(ms = 450) {
//       ignoreScrollUntil = Date.now() + ms;
//     }

//     // find nearest item to center
//     function findNearestItem() {
//       const items = Array.from(root.querySelectorAll(".fb-main-item"));
//       if (!items.length) return null;
//       const centerX = main.scrollLeft + main.clientWidth / 2;
//       let best = null;
//       let bestDist = Infinity;
//       items.forEach((it) => {
//         const itemCenter = it.offsetLeft + it.offsetWidth / 2;
//         const dist = Math.abs(itemCenter - centerX);
//         if (dist < bestDist) {
//           bestDist = dist;
//           best = it;
//         }
//       });
//       return best;
//     }

//     // called when scroll stops
//     const onScrollEnd = debounce(() => {
//       // ignore if programmatic scroll recently happened
//       if (Date.now() < ignoreScrollUntil) return;
//       const nearest = findNearestItem();
//       if (!nearest) return;
//       const id = nearest.id;
//       if (!id) return;
//       // center it and activate thumb
//       switchTo(root, id, { behavior: "smooth", align: "center" });
//       // we just triggered programmatic scroll; ignore resulting scroll events briefly
//       markProgrammaticScrollWindow(500);
//     }, 110);

//     // run on scroll; if user is actively dragging pointer up/down, we still evaluate on end
//     main.addEventListener(
//       "scroll",
//       (e) => {
//         if (Date.now() < ignoreScrollUntil) return; // ignore programmatic scroll
//         onScrollEnd();
//       },
//       { passive: true }
//     );

//     // Also align on pointerup inside the main container (immediate alignment after drag)
//     main.addEventListener(
//       "pointerup",
//       (e) => {
//         // if programmatic scroll recently happened, ignore
//         if (Date.now() < ignoreScrollUntil) return;
//         // find nearest and align now (don't wait for debounce)
//         const nearest = findNearestItem();
//         if (!nearest) return;
//         const id = nearest.id;
//         if (!id) return;
//         switchTo(root, id, { behavior: "smooth", align: "center" });
//         markProgrammaticScrollWindow(500);
//       },
//       { passive: true }
//     );

//     // Also align on pointercancel (safety)
//     main.addEventListener(
//       "pointercancel",
//       () => {
//         if (Date.now() < ignoreScrollUntil) return;
//         const nearest = findNearestItem();
//         if (!nearest) return;
//         const id = nearest.id;
//         if (!id) return;
//         switchTo(root, id, { behavior: "smooth", align: "center" });
//         markProgrammaticScrollWindow(500);
//       },
//       { passive: true }
//     );
//   }

//   // ---------- init draggables + centering ----------
//   function initDraggablesAndCentering() {
//     const roots = Array.from(document.querySelectorAll('[class*="fbundle-"]'));
//     if (!roots.length) {
//       makeDragToScroll(document.querySelector(".fb-thumbs"));
//       makeDragToScroll(document.querySelector(".fb-main"));
//       attachCenteringTo(document.querySelector(".fb-main"), document);
//       return;
//     }
//     roots.forEach((root) => {
//       makeDragToScroll(root.querySelector(".fb-thumbs"));
//       makeDragToScroll(root.querySelector(".fb-main"));
//       attachCenteringTo(root.querySelector(".fb-main"), root);
//     });
//   }

//   initDraggablesAndCentering();

//   // If your DOM is injected later, call initDraggablesAndCentering() after injection or use a MutationObserver.
// })();
// fine now code end

// (function () {
//   // ---------- helpers ----------
//   function clamp(v, lo, hi) {
//     return Math.max(lo, Math.min(hi, v));
//   }
//   function debounce(fn, wait) {
//     let t;
//     return function (...args) {
//       clearTimeout(t);
//       t = setTimeout(() => fn.apply(this, args), wait);
//     };
//   }

//   // ---------- switch logic (now supports align: "start" | "center") ----------
//   function switchTo(root, targetId, { behavior = "smooth", align = "start" } = {}) {
//     if (!targetId) return;
//     const main = root.querySelector(".fb-main");
//     if (!main) return;

//     const targetEl = root.querySelector(`#${CSS.escape(targetId)}`);
//     if (!targetEl) return;

//     main.classList.add("is-fading");

//     setTimeout(() => {
//       // toggle active states
//       root.querySelectorAll(".fb-main-item").forEach((el) => {
//         const active = el === targetEl;
//         el.classList.toggle("is-active", active);
//         el.setAttribute("aria-hidden", active ? "false" : "true");
//       });
//       root.querySelectorAll(".fb-thumb").forEach((b) => {
//         b.classList.toggle("is-active", b.getAttribute("data-media-id") === targetId);
//       });

//       // compute left to scroll to (support center alignment)
//       let left;
//       if (align === "center") {
//         // center the target element in the container viewport
//         const containerWidth = main.clientWidth;
//         const itemWidth = targetEl.offsetWidth;
//         left = targetEl.offsetLeft - (containerWidth - itemWidth) / 2;
//       } else {
//         // default: align to start (as before)
//         left = targetEl.offsetLeft;
//       }
//       // clamp left to scrollable range
//       left = clamp(left, 0, main.scrollWidth - main.clientWidth);

//       try {
//         main.scrollTo({ left, behavior });
//       } catch (err) {
//         main.scrollLeft = left;
//       }

//       requestAnimationFrame(() => main.classList.remove("is-fading"));
//     }, 120);
//   }

//   // ---------- swipe logic for .fb-main items (unchanged) ----------
//   const SWIPE_THRESHOLD = 40;
//   let swipeRoot = null;
//   let startX = 0,
//     startY = 0;
//   document.addEventListener(
//     "touchstart",
//     function (e) {
//       const mainItem = e.target.closest(".fb-main-item");
//       if (!mainItem) return;
//       swipeRoot = mainItem.closest('[class*="fbundle-"]') || document;
//       const t = e.changedTouches[0];
//       startX = t.clientX;
//       startY = t.clientY;
//     },
//     { passive: !0 }
//   );
//   document.addEventListener(
//     "touchend",
//     function (e) {
//       if (!swipeRoot) return;
//       const t = e.changedTouches[0];
//       const dx = t.clientX - startX;
//       const dy = t.clientY - startY;
//       if (Math.abs(dx) < SWIPE_THRESHOLD || Math.abs(dx) <= Math.abs(dy)) {
//         swipeRoot = null;
//         return;
//       }
//       const items = Array.from(swipeRoot.querySelectorAll(".fb-main-item"));
//       if (!items.length) {
//         swipeRoot = null;
//         return;
//       }
//       let curIdx = items.findIndex(
//         (el) => el.classList.contains("is-active") || el.getAttribute("aria-hidden") === "false"
//       );
//       if (curIdx < 0) curIdx = 0;
//       const nextIdx = dx < 0 ? Math.min(items.length - 1, curIdx + 1) : Math.max(0, curIdx - 1);
//       const nextId = items[nextIdx]?.id;
//       if (nextId) switchTo(swipeRoot, nextId, { behavior: "smooth", align: "center" });
//       swipeRoot = null;
//     },
//     { passive: !0 }
//   );

//   // ---------- drag-to-scroll helper (for .fb-thumbs and .fb-main) ----------
//   function makeDragToScroll(container) {
//     if (!container) return;

//     const MOVE_THRESHOLD = 6; // px - below this it's a tap
//     let isDown = false;
//     let startX = 0;
//     let scrollLeft = 0;
//     let moved = false;

//     // Prevent native image dragging
//     container.querySelectorAll("img").forEach((img) => (img.ondragstart = () => false));

//     const DRAGGING_CLASS = "is-dragging";
//     container.style.touchAction = container.style.touchAction || "pan-y";

//     container.addEventListener("pointerdown", (e) => {
//       if (e.button && e.button !== 0) return; // only primary pointer
//       isDown = true;
//       moved = false;
//       startX = e.clientX;
//       scrollLeft = container.scrollLeft;
//       container.classList.add(DRAGGING_CLASS);
//       if (container.setPointerCapture) container.setPointerCapture(e.pointerId);

//       // disable selection while dragging
//       document.documentElement.style.userSelect = "none";
//       document.documentElement.style.webkitUserSelect = "none";
//     });

//     container.addEventListener("pointermove", (e) => {
//       if (!isDown) return;
//       const x = e.clientX;
//       const walk = x - startX;
//       if (!moved && Math.abs(walk) > MOVE_THRESHOLD) moved = true;
//       if (moved) {
//         container.scrollLeft = scrollLeft - walk;
//         e.preventDefault(); // only while dragging
//       }
//     });

//     function endDrag(e) {
//       if (!isDown) return;
//       isDown = false;
//       container.classList.remove(DRAGGING_CLASS);
//       try {
//         if (e && e.pointerId && container.releasePointerCapture) container.releasePointerCapture(e.pointerId);
//       } catch (err) {}
//       document.documentElement.style.userSelect = "";
//       document.documentElement.style.webkitUserSelect = "";

//       // If moved (a drag), block the immediate click once to avoid accidental click after drag.
//       if (moved) {
//         const blocker = function (ev) {
//           ev.stopImmediatePropagation();
//           ev.preventDefault();
//         };
//         container.addEventListener("click", blocker, { capture: true, once: true });
//         setTimeout(() => {
//           try {
//             container.removeEventListener("click", blocker, { capture: true });
//           } catch (err) {
//             try {
//               container.removeEventListener("click", blocker, true);
//             } catch (e) {}
//           }
//         }, 350);
//       }
//     }

//     container.addEventListener("pointerup", endDrag);
//     container.addEventListener("pointercancel", endDrag);
//     container.addEventListener("pointerleave", (e) => {
//       if (!isDown) return;
//       const rect = container.getBoundingClientRect();
//       if (
//         e.clientX < rect.left - 1 ||
//         e.clientX > rect.right + 1 ||
//         e.clientY < rect.top - 1 ||
//         e.clientY > rect.bottom + 1
//       ) {
//         endDrag(e);
//       }
//     });
//   }

//   // ---------- reliable tap detection on .fb-thumb (call switchTo on tap) ----------
//   const thumbStateByPointer = new Map(); // pointerId -> { el, startX, startY, moved }
//   const recentlyHandledThumb = new WeakMap(); // element -> timestamp when handled

//   document.addEventListener(
//     "pointerdown",
//     (e) => {
//       const thumb = e.target.closest(".fb-thumb");
//       if (!thumb) return;
//       if (e.button && e.button !== 0) return;
//       thumbStateByPointer.set(e.pointerId, {
//         el: thumb,
//         startX: e.clientX,
//         startY: e.clientY,
//         moved: false,
//       });
//       try {
//         thumb.setPointerCapture && thumb.setPointerCapture(e.pointerId);
//       } catch (err) {}
//     },
//     { passive: false }
//   );

//   document.addEventListener(
//     "pointermove",
//     (e) => {
//       const st = thumbStateByPointer.get(e.pointerId);
//       if (!st) return;
//       const dx = e.clientX - st.startX;
//       const dy = e.clientY - st.startY;
//       if (Math.abs(dx) > 6 || Math.abs(dy) > 6) st.moved = true;
//     },
//     { passive: true }
//   );

//   document.addEventListener(
//     "pointerup",
//     (e) => {
//       const st = thumbStateByPointer.get(e.pointerId);
//       if (!st) return;
//       thumbStateByPointer.delete(e.pointerId);
//       const thumb = st.el;
//       try {
//         thumb.releasePointerCapture && thumb.releasePointerCapture(e.pointerId);
//       } catch (err) {}

//       if (!st.moved) {
//         const root = thumb.closest('[class*="fbundle-"]') || document;
//         const targetId = thumb.getAttribute("data-media-id");
//         if (targetId) {
//           recentlyHandledThumb.set(thumb, Date.now());
//           switchTo(root, targetId, { behavior: "smooth", align: "center" });
//         }
//         e.preventDefault && e.preventDefault();
//         e.stopPropagation && e.stopPropagation();
//       }
//     },
//     { passive: false }
//   );

//   // swallow native click if we recently handled the tap programmatically
//   document.addEventListener(
//     "click",
//     (e) => {
//       const thumb = e.target.closest(".fb-thumb");
//       if (!thumb) return;
//       const ts = recentlyHandledThumb.get(thumb);
//       if (!ts) return;
//       if (Date.now() - ts < 500) {
//         e.stopImmediatePropagation();
//         e.preventDefault();
//         return;
//       } else {
//         recentlyHandledThumb.delete(thumb);
//       }
//     },
//     true
//   );

//   // ---------- Centering on scroll end for each .fb-main ----------
//   // For each fbundle root, attach scroll handling to its .fb-main.
//   function initCentering() {
//     const roots = Array.from(document.querySelectorAll('[class*="fbundle-"]'));
//     // fallback if no root wrappers exist - handle global selectors
//     if (!roots.length) {
//       const main = document.querySelector(".fb-main");
//       if (main) attachCenteringTo(main, document);
//       return;
//     }
//     roots.forEach((root) => {
//       const main = root.querySelector(".fb-main");
//       if (main) attachCenteringTo(main, root);
//     });
//   }

//   // Attach centering logic to a specific main container scoped to root
//   function attachCenteringTo(main, root) {
//     if (!main) return;

//     // ignore scroll events caused by our own programmatic scrolls for a short window
//     let ignoreScrollUntil = 0;
//     function markProgrammaticScrollWindow(ms = 450) {
//       ignoreScrollUntil = Date.now() + ms;
//     }

//     // find nearest item to center
//     function findNearestItem() {
//       const items = Array.from(root.querySelectorAll(".fb-main-item"));
//       if (!items.length) return null;
//       const centerX = main.scrollLeft + main.clientWidth / 2;
//       let best = null;
//       let bestDist = Infinity;
//       items.forEach((it) => {
//         const itemCenter = it.offsetLeft + it.offsetWidth / 2;
//         const dist = Math.abs(itemCenter - centerX);
//         if (dist < bestDist) {
//           bestDist = dist;
//           best = it;
//         }
//       });
//       return best;
//     }

//     // called when scroll stops
//     const onScrollEnd = debounce(() => {
//       // ignore if programmatic scroll recently happened
//       if (Date.now() < ignoreScrollUntil) return;
//       const nearest = findNearestItem();
//       if (!nearest) return;
//       const id = nearest.id;
//       if (!id) return;
//       // center it and activate thumb
//       switchTo(root, id, { behavior: "smooth", align: "center" });
//       // we just triggered programmatic scroll; ignore resulting scroll events briefly
//       markProgrammaticScrollWindow(500);
//     }, 110);

//     // run on scroll; if user is actively dragging pointer up/down, we still evaluate on end
//     main.addEventListener(
//       "scroll",
//       (e) => {
//         if (Date.now() < ignoreScrollUntil) return; // ignore programmatic scroll
//         onScrollEnd();
//       },
//       { passive: true }
//     );

//     // Also align on pointerup inside the main container (immediate alignment after drag)
//     main.addEventListener(
//       "pointerup",
//       (e) => {
//         // if programmatic scroll recently happened, ignore
//         if (Date.now() < ignoreScrollUntil) return;
//         // find nearest and align now (don't wait for debounce)
//         const nearest = findNearestItem();
//         if (!nearest) return;
//         const id = nearest.id;
//         if (!id) return;
//         switchTo(root, id, { behavior: "smooth", align: "center" });
//         markProgrammaticScrollWindow(500);
//       },
//       { passive: true }
//     );

//     // Also align on pointercancel (safety)
//     main.addEventListener(
//       "pointercancel",
//       () => {
//         if (Date.now() < ignoreScrollUntil) return;
//         const nearest = findNearestItem();
//         if (!nearest) return;
//         const id = nearest.id;
//         if (!id) return;
//         switchTo(root, id, { behavior: "smooth", align: "center" });
//         markProgrammaticScrollWindow(500);
//       },
//       { passive: true }
//     );
//   }

//   // ---------- init draggables + centering ----------
//   function initDraggablesAndCentering() {
//     const roots = Array.from(document.querySelectorAll('[class*="fbundle-"]'));
//     if (!roots.length) {
//       makeDragToScroll(document.querySelector(".fb-thumbs"));
//       makeDragToScroll(document.querySelector(".fb-main"));
//       attachCenteringTo(document.querySelector(".fb-main"), document);
//       return;
//     }
//     roots.forEach((root) => {
//       makeDragToScroll(root.querySelector(".fb-thumbs"));
//       makeDragToScroll(root.querySelector(".fb-main"));
//       attachCenteringTo(root.querySelector(".fb-main"), root);
//     });
//   }

//   initDraggablesAndCentering();

//   // If your DOM is injected later, call initDraggablesAndCentering() after injection or use a MutationObserver.
// })();

// (function () {
//   // ---------- helpers ----------
//   function clamp(v, lo, hi) {
//     return Math.max(lo, Math.min(hi, v));
//   }
//   function debounce(fn, wait) {
//     let t;
//     return function (...args) {
//       clearTimeout(t);
//       t = setTimeout(() => fn.apply(this, args), wait);
//     };
//   }

//   // ---------- switch logic (now supports align: "start" | "center") ----------
//   function switchTo(root, targetId, { behavior = "smooth", align = "start" } = {}) {
//     if (!targetId) return;
//     const main = root.querySelector(".fb-main");
//     if (!main) return;

//     const targetEl = root.querySelector(`#${CSS.escape(targetId)}`);
//     if (!targetEl) return;

//     main.classList.add("is-fading");

//     setTimeout(() => {
//       // toggle active states
//       root.querySelectorAll(".fb-main-item").forEach((el) => {
//         const active = el === targetEl;
//         el.classList.toggle("is-active", active);
//         el.setAttribute("aria-hidden", active ? "false" : "true");
//       });
//       root.querySelectorAll(".fb-thumb").forEach((b) => {
//         b.classList.toggle("is-active", b.getAttribute("data-media-id") === targetId);
//       });

//       // compute left to scroll to (support center alignment)
//       let left;
//       if (align === "center") {
//         // center the target element in the container viewport
//         const containerWidth = main.clientWidth;
//         const itemWidth = targetEl.offsetWidth;
//         left = targetEl.offsetLeft - (containerWidth - itemWidth) / 2;
//       } else {
//         // default: align to start (as before)
//         left = targetEl.offsetLeft;
//       }
//       // clamp left to scrollable range
//       left = clamp(left, 0, main.scrollWidth - main.clientWidth);

//       try {
//         main.scrollTo({ left, behavior });
//       } catch (err) {
//         main.scrollLeft = left;
//       }

//       requestAnimationFrame(() => main.classList.remove("is-fading"));
//     }, 120);
//   }

//   // ---------- swipe logic for .fb-main items (unchanged) ----------
//   const SWIPE_THRESHOLD = 40;
//   let swipeRoot = null;
//   let startX = 0,
//     startY = 0;
//   document.addEventListener(
//     "touchstart",
//     function (e) {
//       const mainItem = e.target.closest(".fb-main-item");
//       if (!mainItem) return;
//       swipeRoot = mainItem.closest('[class*="fbundle-"]') || document;
//       const t = e.changedTouches[0];
//       startX = t.clientX;
//       startY = t.clientY;
//     },
//     { passive: !0 }
//   );
//   document.addEventListener(
//     "touchend",
//     function (e) {
//       if (!swipeRoot) return;
//       const t = e.changedTouches[0];
//       const dx = t.clientX - startX;
//       const dy = t.clientY - startY;
//       if (Math.abs(dx) < SWIPE_THRESHOLD || Math.abs(dx) <= Math.abs(dy)) {
//         swipeRoot = null;
//         return;
//       }
//       const items = Array.from(swipeRoot.querySelectorAll(".fb-main-item"));
//       if (!items.length) {
//         swipeRoot = null;
//         return;
//       }
//       let curIdx = items.findIndex(
//         (el) => el.classList.contains("is-active") || el.getAttribute("aria-hidden") === "false"
//       );
//       if (curIdx < 0) curIdx = 0;
//       const nextIdx = dx < 0 ? Math.min(items.length - 1, curIdx + 1) : Math.max(0, curIdx - 1);
//       const nextId = items[nextIdx]?.id;
//       if (nextId) switchTo(swipeRoot, nextId, { behavior: "smooth", align: "center" });
//       swipeRoot = null;
//     },
//     { passive: !0 }
//   );

//   // ---------- drag-to-scroll helper (for .fb-thumbs and .fb-main) ----------
//   function makeDragToScroll(container) {
//     if (!container) return;

//     const MOVE_THRESHOLD = 6; // px - below this it's a tap
//     let isDown = false;
//     let startX = 0;
//     let scrollLeft = 0;
//     let moved = false;

//     // Prevent native image dragging
//     container.querySelectorAll("img").forEach((img) => (img.ondragstart = () => false));

//     const DRAGGING_CLASS = "is-dragging";
//     container.style.touchAction = container.style.touchAction || "pan-y";

//     container.addEventListener("pointerdown", (e) => {
//       if (e.button && e.button !== 0) return; // only primary pointer
//       isDown = true;
//       moved = false;
//       startX = e.clientX;
//       scrollLeft = container.scrollLeft;
//       container.classList.add(DRAGGING_CLASS);
//       if (container.setPointerCapture) container.setPointerCapture(e.pointerId);

//       // disable selection while dragging
//       document.documentElement.style.userSelect = "none";
//       document.documentElement.style.webkitUserSelect = "none";
//     });

//     container.addEventListener("pointermove", (e) => {
//       if (!isDown) return;
//       const x = e.clientX;
//       const walk = x - startX;
//       if (!moved && Math.abs(walk) > MOVE_THRESHOLD) moved = true;
//       if (moved) {
//         container.scrollLeft = scrollLeft - walk;
//         e.preventDefault(); // only while dragging
//       }
//     });

//     function endDrag(e) {
//       if (!isDown) return;
//       isDown = false;
//       container.classList.remove(DRAGGING_CLASS);
//       try {
//         if (e && e.pointerId && container.releasePointerCapture) container.releasePointerCapture(e.pointerId);
//       } catch (err) {}
//       document.documentElement.style.userSelect = "";
//       document.documentElement.style.webkitUserSelect = "";

//       // If moved (a drag), block the immediate click once to avoid accidental click after drag.
//       if (moved) {
//         const blocker = function (ev) {
//           ev.stopImmediatePropagation();
//           ev.preventDefault();
//         };
//         container.addEventListener("click", blocker, { capture: true, once: true });
//         setTimeout(() => {
//           try {
//             container.removeEventListener("click", blocker, { capture: true });
//           } catch (err) {
//             try {
//               container.removeEventListener("click", blocker, true);
//             } catch (e) {}
//           }
//         }, 350);
//       }
//     }

//     container.addEventListener("pointerup", endDrag);
//     container.addEventListener("pointercancel", endDrag);
//     container.addEventListener("pointerleave", (e) => {
//       if (!isDown) return;
//       const rect = container.getBoundingClientRect();
//       if (
//         e.clientX < rect.left - 1 ||
//         e.clientX > rect.right + 1 ||
//         e.clientY < rect.top - 1 ||
//         e.clientY > rect.bottom + 1
//       ) {
//         endDrag(e);
//       }
//     });
//   }

//   // ---------- reliable tap detection on .fb-thumb (call switchTo on tap) ----------
//   const thumbStateByPointer = new Map(); // pointerId -> { el, startX, startY, moved }
//   const recentlyHandledThumb = new WeakMap(); // element -> timestamp when handled

//   document.addEventListener(
//     "pointerdown",
//     (e) => {
//       const thumb = e.target.closest(".fb-thumb");
//       if (!thumb) return;
//       if (e.button && e.button !== 0) return;
//       thumbStateByPointer.set(e.pointerId, {
//         el: thumb,
//         startX: e.clientX,
//         startY: e.clientY,
//         moved: false,
//       });
//       try {
//         thumb.setPointerCapture && thumb.setPointerCapture(e.pointerId);
//       } catch (err) {}
//     },
//     { passive: false }
//   );

//   document.addEventListener(
//     "pointermove",
//     (e) => {
//       const st = thumbStateByPointer.get(e.pointerId);
//       if (!st) return;
//       const dx = e.clientX - st.startX;
//       const dy = e.clientY - st.startY;
//       if (Math.abs(dx) > 6 || Math.abs(dy) > 6) st.moved = true;
//     },
//     { passive: true }
//   );

//   document.addEventListener(
//     "pointerup",
//     (e) => {
//       const st = thumbStateByPointer.get(e.pointerId);
//       if (!st) return;
//       thumbStateByPointer.delete(e.pointerId);
//       const thumb = st.el;
//       try {
//         thumb.releasePointerCapture && thumb.releasePointerCapture(e.pointerId);
//       } catch (err) {}

//       if (!st.moved) {
//         const root = thumb.closest('[class*="fbundle-"]') || document;
//         const targetId = thumb.getAttribute("data-media-id");
//         if (targetId) {
//           recentlyHandledThumb.set(thumb, Date.now());
//           switchTo(root, targetId, { behavior: "smooth", align: "center" });
//         }
//         e.preventDefault && e.preventDefault();
//         e.stopPropagation && e.stopPropagation();
//       }
//     },
//     { passive: false }
//   );

//   // swallow native click if we recently handled the tap programmatically
//   document.addEventListener(
//     "click",
//     (e) => {
//       const thumb = e.target.closest(".fb-thumb");
//       if (!thumb) return;
//       const ts = recentlyHandledThumb.get(thumb);
//       if (!ts) return;
//       if (Date.now() - ts < 500) {
//         e.stopImmediatePropagation();
//         e.preventDefault();
//         return;
//       } else {
//         recentlyHandledThumb.delete(thumb);
//       }
//     },
//     true
//   );

//   // ---------- Centering on scroll end for each .fb-main ----------
//   // For each fbundle root, attach scroll handling to its .fb-main.
//   function initCentering() {
//     const roots = Array.from(document.querySelectorAll('[class*="fbundle-"]'));
//     // fallback if no root wrappers exist - handle global selectors
//     if (!roots.length) {
//       const main = document.querySelector(".fb-main");
//       if (main) attachCenteringTo(main, document);
//       return;
//     }
//     roots.forEach((root) => {
//       const main = root.querySelector(".fb-main");
//       if (main) attachCenteringTo(main, root);
//     });
//   }

//   // Attach centering logic to a specific main container scoped to root
//   function attachCenteringTo(main, root) {
//     if (!main) return;

//     // ignore scroll events caused by our own programmatic scrolls for a short window
//     let ignoreScrollUntil = 0;
//     function markProgrammaticScrollWindow(ms = 450) {
//       ignoreScrollUntil = Date.now() + ms;
//     }

//     // find nearest item to center
//     function findNearestItem() {
//       const items = Array.from(root.querySelectorAll(".fb-main-item"));
//       if (!items.length) return null;
//       const centerX = main.scrollLeft + main.clientWidth / 2;
//       let best = null;
//       let bestDist = Infinity;
//       items.forEach((it) => {
//         const itemCenter = it.offsetLeft + it.offsetWidth / 2;
//         const dist = Math.abs(itemCenter - centerX);
//         if (dist < bestDist) {
//           bestDist = dist;
//           best = it;
//         }
//       });
//       return best;
//     }

//     // called when scroll stops
//     const onScrollEnd = debounce(() => {
//       // ignore if programmatic scroll recently happened
//       if (Date.now() < ignoreScrollUntil) return;
//       const nearest = findNearestItem();
//       if (!nearest) return;
//       const id = nearest.id;
//       if (!id) return;
//       // center it and activate thumb
//       switchTo(root, id, { behavior: "smooth", align: "center" });
//       // we just triggered programmatic scroll; ignore resulting scroll events briefly
//       markProgrammaticScrollWindow(500);
//     }, 110);

//     // run on scroll; if user is actively dragging pointer up/down, we still evaluate on end
//     main.addEventListener(
//       "scroll",
//       (e) => {
//         if (Date.now() < ignoreScrollUntil) return; // ignore programmatic scroll
//         onScrollEnd();
//       },
//       { passive: true }
//     );

//     // Also align on pointerup inside the main container (immediate alignment after drag)
//     main.addEventListener(
//       "pointerup",
//       (e) => {
//         // if programmatic scroll recently happened, ignore
//         if (Date.now() < ignoreScrollUntil) return;
//         // find nearest and align now (don't wait for debounce)
//         const nearest = findNearestItem();
//         if (!nearest) return;
//         const id = nearest.id;
//         if (!id) return;
//         switchTo(root, id, { behavior: "smooth", align: "center" });
//         markProgrammaticScrollWindow(500);
//       },
//       { passive: true }
//     );

//     // Also align on pointercancel (safety)
//     main.addEventListener(
//       "pointercancel",
//       () => {
//         if (Date.now() < ignoreScrollUntil) return;
//         const nearest = findNearestItem();
//         if (!nearest) return;
//         const id = nearest.id;
//         if (!id) return;
//         switchTo(root, id, { behavior: "smooth", align: "center" });
//         markProgrammaticScrollWindow(500);
//       },
//       { passive: true }
//     );
//   }

//   // ---------- init draggables + centering ----------
//   function initDraggablesAndCentering() {
//     const roots = Array.from(document.querySelectorAll('[class*="fbundle-"]'));
//     if (!roots.length) {
//       makeDragToScroll(document.querySelector(".fb-thumbs"));
//       makeDragToScroll(document.querySelector(".fb-main"));
//       attachCenteringTo(document.querySelector(".fb-main"), document);
//       return;
//     }
//     roots.forEach((root) => {
//       makeDragToScroll(root.querySelector(".fb-thumbs"));
//       makeDragToScroll(root.querySelector(".fb-main"));
//       attachCenteringTo(root.querySelector(".fb-main"), root);
//     });
//   }

//   initDraggablesAndCentering();

//   // If your DOM is injected later, call initDraggablesAndCentering() after injection or use a MutationObserver.
// })();

(function () {
                // ---------- helpers ----------
                    function clamp(v, lo, hi) {
                        return Math.max(lo, Math.min(hi, v));
                    }
                    function debounce(fn, wait) {
                        let t;
                        return function (...args) {
                        clearTimeout(t);
                        t = setTimeout(() => fn.apply(this, args), wait);
                        };
                    }

                // ---------- switch logic (now supports align: "start" | "center") ----------
                function switchTo(root, targetId, { behavior = "smooth", align = "start" } = {}) {
                if (!targetId) return;
                const main = root.querySelector(".fb-main");
                if (!main) return;

                const targetEl = root.querySelector(`#${CSS.escape(targetId)}`);
                if (!targetEl) return;

                main.classList.add("is-fading");

                setTimeout(() => {
                    // toggle active states
                    root.querySelectorAll(".fb-main-item").forEach((el) => {
                    const active = el === targetEl;
                    el.classList.toggle("is-active", active);
                    el.setAttribute("aria-hidden", active ? "false" : "true");
                    });
                    root.querySelectorAll(".fb-thumb").forEach((b) => {
                    b.classList.toggle("is-active", b.getAttribute("data-media-id") === targetId);
                    });

                    // ---------- scroll .fb-main ----------
                    let left;
                    if (align === "center") {
                    const containerWidth = main.clientWidth;
                    const itemWidth = targetEl.offsetWidth;
                    left = targetEl.offsetLeft - (containerWidth - itemWidth) / 2;
                    } else {
                    left = targetEl.offsetLeft;
                    }
                    left = clamp(left, 0, main.scrollWidth - main.clientWidth);

                    try {
                    main.scrollTo({ left, behavior });
                    } catch (err) {
                    main.scrollLeft = left;
                    }

                    // ---------- scroll .fb-thumbs so active thumb is centered ----------
                    const thumbs = root.querySelector(".fb-thumbs");
                    if (thumbs) {
                    const activeThumb = thumbs.querySelector(
                        `.fb-thumb[data-media-id="${CSS.escape(targetId)}"]`
                    );
                    if (activeThumb) {
                        const thumbWidth = activeThumb.offsetWidth;
                        const thumbLeft = activeThumb.offsetLeft; // relative to .fb-thumbs
                        const containerWidth = thumbs.clientWidth;
                        const currentScroll = thumbs.scrollLeft;

                        const targetScroll =
                        thumbLeft - (containerWidth - thumbWidth) / 2;

                        let thumbScrollLeft = clamp(
                        targetScroll,
                        0,
                        thumbs.scrollWidth - thumbs.clientWidth
                        );

                        // Optional: only scroll if actually out of view
                        const visibleStart = currentScroll;
                        const visibleEnd = currentScroll + containerWidth;
                        const thumbStart = thumbLeft;
                        const thumbEnd = thumbLeft + thumbWidth;

                        const outOfView =
                        thumbStart < visibleStart || thumbEnd > visibleEnd;

                        if (outOfView) {
                        try {
                            thumbs.scrollTo({ left: thumbScrollLeft, behavior });
                        } catch (err) {
                            thumbs.scrollLeft = thumbScrollLeft;
                        }
                        }
                    }
                    }

                    requestAnimationFrame(() => main.classList.remove("is-fading"));
                }, 120);
    }


  // ---------- swipe logic for .fb-main items ----------
  const SWIPE_THRESHOLD = 15; // was 40 – smaller = easier swipe
  let swipeRoot = null;
  let startX = 0,
    startY = 0;
  document.addEventListener(
    "touchstart",
    function (e) {
      const mainItem = e.target.closest(".fb-main-item");
      if (!mainItem) return;
      swipeRoot = mainItem.closest('[class*="fbundle-"]') || document;
      const t = e.changedTouches[0];
      startX = t.clientX;
      startY = t.clientY;
    },
    { passive: !0 }
  );
  document.addEventListener(
    "touchend",
    function (e) {
      if (!swipeRoot) return;
      const t = e.changedTouches[0];
      const dx = t.clientX - startX;
      const dy = t.clientY - startY;
      if (Math.abs(dx) < SWIPE_THRESHOLD || Math.abs(dx) <= Math.abs(dy)) {
        swipeRoot = null;
        return;
      }
      const items = Array.from(swipeRoot.querySelectorAll(".fb-main-item"));
      if (!items.length) {
        swipeRoot = null;
        return;
      }
      let curIdx = items.findIndex(
        (el) => el.classList.contains("is-active") || el.getAttribute("aria-hidden") === "false"
      );
      if (curIdx < 0) curIdx = 0;
      const nextIdx = dx < 0 ? Math.min(items.length - 1, curIdx + 1) : Math.max(0, curIdx - 1);
      const nextId = items[nextIdx]?.id;
      if (nextId) switchTo(swipeRoot, nextId, { behavior: "smooth", align: "center" });
      swipeRoot = null;
    },
    { passive: !0 }
  );

  // ---------- drag-to-scroll helper (for .fb-thumbs and .fb-main) ----------
  function makeDragToScroll(container) {
    if (!container) return;

    const MOVE_THRESHOLD = 3; // was 6 – smaller = drag starts sooner
    let isDown = false;
    let startX = 0;
    let scrollLeft = 0;
    let moved = false;

    // Prevent native image dragging
    container.querySelectorAll("img").forEach((img) => (img.ondragstart = () => false));

    const DRAGGING_CLASS = "is-dragging";
    container.style.touchAction = container.style.touchAction || "pan-y";

    container.addEventListener("pointerdown", (e) => {
      if (e.button && e.button !== 0) return; // only primary pointer
      isDown = true;
      moved = false;
      startX = e.clientX;
      scrollLeft = container.scrollLeft;
      container.classList.add(DRAGGING_CLASS);
      if (container.setPointerCapture) container.setPointerCapture(e.pointerId);

      // disable selection while dragging
      document.documentElement.style.userSelect = "none";
      document.documentElement.style.webkitUserSelect = "none";
    });

    container.addEventListener("pointermove", (e) => {
      if (!isDown) return;
      const x = e.clientX;
      const walk = x - startX;
      if (!moved && Math.abs(walk) > MOVE_THRESHOLD) moved = true;
      if (moved) {
        container.scrollLeft = scrollLeft - walk;
        e.preventDefault(); // only while dragging
      }
    });

    function endDrag(e) {
      if (!isDown) return;
      isDown = false;
      container.classList.remove(DRAGGING_CLASS);
      try {
        if (e && e.pointerId && container.releasePointerCapture) container.releasePointerCapture(e.pointerId);
      } catch (err) {}
      document.documentElement.style.userSelect = "";
      document.documentElement.style.webkitUserSelect = "";

      // If moved (a drag), block the immediate click once to avoid accidental click after drag.
      if (moved) {
        const blocker = function (ev) {
          ev.stopImmediatePropagation();
          ev.preventDefault();
        };
        container.addEventListener("click", blocker, { capture: true, once: true });
        setTimeout(() => {
          try {
            container.removeEventListener("click", blocker, { capture: true });
          } catch (err) {
            try {
              container.removeEventListener("click", blocker, true);
            } catch (e) {}
          }
        }, 350);
      }
    }

    container.addEventListener("pointerup", endDrag);
    container.addEventListener("pointercancel", endDrag);
    container.addEventListener("pointerleave", (e) => {
      if (!isDown) return;
      const rect = container.getBoundingClientRect();
      if (
        e.clientX < rect.left - 1 ||
        e.clientX > rect.right + 1 ||
        e.clientY < rect.top - 1 ||
        e.clientY > rect.bottom + 1
      ) {
        endDrag(e);
      }
    });
  }

  // ---------- reliable tap detection on .fb-thumb (call switchTo on tap) ----------
  const thumbStateByPointer = new Map(); // pointerId -> { el, startX, startY, moved }
  const recentlyHandledThumb = new WeakMap(); // element -> timestamp when handled

  document.addEventListener(
    "pointerdown",
    (e) => {
      const thumb = e.target.closest(".fb-thumb");
      if (!thumb) return;
      if (e.button && e.button !== 0) return;
      thumbStateByPointer.set(e.pointerId, {
        el: thumb,
        startX: e.clientX,
        startY: e.clientY,
        moved: false,
      });
      try {
        thumb.setPointerCapture && thumb.setPointerCapture(e.pointerId);
      } catch (err) {}
    },
    { passive: false }
  );

  document.addEventListener(
    "pointermove",
    (e) => {
      const st = thumbStateByPointer.get(e.pointerId);
      if (!st) return;
      const dx = e.clientX - st.startX;
      const dy = e.clientY - st.startY;
      if (Math.abs(dx) > 6 || Math.abs(dy) > 6) st.moved = true;
    },
    { passive: true }
  );

  document.addEventListener(
    "pointerup",
    (e) => {
      const st = thumbStateByPointer.get(e.pointerId);
      if (!st) return;
      thumbStateByPointer.delete(e.pointerId);
      const thumb = st.el;
      try {
        thumb.releasePointerCapture && thumb.releasePointerCapture(e.pointerId);
      } catch (err) {}

      if (!st.moved) {
        const root = thumb.closest('[class*="fbundle-"]') || document;
        const targetId = thumb.getAttribute("data-media-id");
        if (targetId) {
          recentlyHandledThumb.set(thumb, Date.now());
          switchTo(root, targetId, { behavior: "smooth", align: "center" });
        }
        e.preventDefault && e.preventDefault();
        e.stopPropagation && e.stopPropagation();
      }
    },
    { passive: false }
  );

  // swallow native click if we recently handled the tap programmatically
  document.addEventListener(
    "click",
    (e) => {
      const thumb = e.target.closest(".fb-thumb");
      if (!thumb) return;
      const ts = recentlyHandledThumb.get(thumb);
      if (!ts) return;
      if (Date.now() - ts < 500) {
        e.stopImmediatePropagation();
        e.preventDefault();
        return;
      } else {
        recentlyHandledThumb.delete(thumb);
      }
    },
    true
  );

  // ---------- Centering on scroll end for each .fb-main ----------
  // For each fbundle root, attach scroll handling to its .fb-main.
  function initCentering() {
    const roots = Array.from(document.querySelectorAll('[class*="fbundle-"]'));
    // fallback if no root wrappers exist - handle global selectors
    if (!roots.length) {
      const main = document.querySelector(".fb-main");
      if (main) attachCenteringTo(main, document);
      return;
    }
    roots.forEach((root) => {
      const main = root.querySelector(".fb-main");
      if (main) attachCenteringTo(main, root);
    });
  }

  // Attach centering logic to a specific main container scoped to root
  function attachCenteringTo(main, root) {
    if (!main) return;

    // ignore scroll events caused by our own programmatic scrolls for a short window
    let ignoreScrollUntil = 0;
    function markProgrammaticScrollWindow(ms = 450) {
      ignoreScrollUntil = Date.now() + ms;
    }

    // find nearest item to center
    function findNearestItem() {
      const items = Array.from(root.querySelectorAll(".fb-main-item"));
      if (!items.length) return null;
      const centerX = main.scrollLeft + main.clientWidth / 2;
      let best = null;
      let bestDist = Infinity;
      items.forEach((it) => {
        const itemCenter = it.offsetLeft + it.offsetWidth / 2;
        const dist = Math.abs(itemCenter - centerX);
        if (dist < bestDist) {
          bestDist = dist;
          best = it;
        }
      });
      return best;
    }

    // called when scroll stops
    const onScrollEnd = debounce(() => {
      // ignore if programmatic scroll recently happened
      if (Date.now() < ignoreScrollUntil) return;
      const nearest = findNearestItem();
      if (!nearest) return;
      const id = nearest.id;
      if (!id) return;
      // center it and activate thumb
      switchTo(root, id, { behavior: "smooth", align: "center" });
      // we just triggered programmatic scroll; ignore resulting scroll events briefly
      markProgrammaticScrollWindow(500);
    }, 110);

    // run on scroll; if user is actively dragging pointer up/down, we still evaluate on end
    main.addEventListener(
      "scroll",
      (e) => {
        if (Date.now() < ignoreScrollUntil) return; // ignore programmatic scroll
        onScrollEnd();
      },
      { passive: true }
    );

    // Also align on pointerup inside the main container (immediate alignment after drag)
    main.addEventListener(
      "pointerup",
      (e) => {
        // if programmatic scroll recently happened, ignore
        if (Date.now() < ignoreScrollUntil) return;
        // find nearest and align now (don't wait for debounce)
        const nearest = findNearestItem();
        if (!nearest) return;
        const id = nearest.id;
        if (!id) return;
        switchTo(root, id, { behavior: "smooth", align: "center" });
        markProgrammaticScrollWindow(500);
      },
      { passive: true }
    );

    // Also align on pointercancel (safety)
    main.addEventListener(
      "pointercancel",
      () => {
        if (Date.now() < ignoreScrollUntil) return;
        const nearest = findNearestItem();
        if (!nearest) return;
        const id = nearest.id;
        if (!id) return;
        switchTo(root, id, { behavior: "smooth", align: "center" });
        markProgrammaticScrollWindow(500);
      },
      { passive: true }
    );
  }

  // ---------- init draggables + centering ----------
  function initDraggablesAndCentering() {
    const roots = Array.from(document.querySelectorAll('[class*="fbundle-"]'));
    if (!roots.length) {
      makeDragToScroll(document.querySelector(".fb-thumbs"));
      makeDragToScroll(document.querySelector(".fb-main"));
      attachCenteringTo(document.querySelector(".fb-main"), document);
      return;
    }
    roots.forEach((root) => {
      makeDragToScroll(root.querySelector(".fb-thumbs"));
      makeDragToScroll(root.querySelector(".fb-main"));
      attachCenteringTo(root.querySelector(".fb-main"), root);
    });
  }

  initDraggablesAndCentering();
  // ----------- ARROWS FOR fb-main ----------
document.addEventListener("click", function (e) {
  const arrow = e.target.closest(".fb-arrow");
  if (!arrow) return;

  const wrapper = arrow.closest(".fb-main-wrapper");
  if (!wrapper) return;

  const root = wrapper.closest('[class*="fbundle-"]') || document;
  const items = Array.from(root.querySelectorAll(".fb-main-item"));
  let curIdx = items.findIndex(
    (el) => el.classList.contains("is-active") || el.getAttribute("aria-hidden") === "false"
  );
  if (curIdx < 0) curIdx = 0;

  let nextIdx =
    arrow.dataset.dir === "next"
      ? Math.min(items.length - 1, curIdx + 1)
      : Math.max(0, curIdx - 1);

  const nextId = items[nextIdx].id;
  if (nextId) switchTo(root, nextId, { behavior: "smooth", align: "center" });
});

// ----------- ARROWS FOR fb-thumbs ----------
document.addEventListener("click", function (e) {
  const arrow = e.target.closest(".fb-thumb-arrow");
  if (!arrow) return;

  const wrapper = arrow.closest(".fb-thumbs-wrapper");
  if (!wrapper) return;

  const thumbs = wrapper.querySelector(".fb-thumbs");
  if (!thumbs) return;

  const scrollAmount = thumbs.clientWidth * 0.6; // 60% jump

  const newLeft =
    arrow.dataset.dir === "next"
      ? thumbs.scrollLeft + scrollAmount
      : thumbs.scrollLeft - scrollAmount;

  thumbs.scrollTo({
    left: clamp(newLeft, 0, thumbs.scrollWidth - thumbs.clientWidth),
    behavior: "smooth",
  });
});


  // If your DOM is injected later, call initDraggablesAndCentering() after injection or use a MutationObserver.
})();



document.addEventListener("DOMContentLoaded", function () {
    const root = document.querySelector(".fbundle-right-content") || document;
    const salePriceEl = root.querySelector(".section--main-price .price--sale");
    const comparePriceEl = root.querySelector(".section--main-price .price--compare");
    const lowestcomparePriceEl = root.querySelector(".lowest--compare-price");
    const priceEl = salePriceEl || root.querySelector(".section--main-price .price");
    const buttonPriceEl = root.querySelector(".bundle_atc .price");
    const addToCartBtn = root.querySelector("#bundle_atc_reg");
    const mainCards = Array.from(root.querySelectorAll(".main-single-product"));
    const flavorCards = Array.from(root.querySelectorAll(".single-flavor_product"));
    const packTabs = Array.from(root.querySelectorAll(".single_tab_pack"));
    const listEl = root.querySelector("#flavour-list");
    const seeMoreBtn = root.querySelector(".btn-see-more");
    const needMoreBar = root.querySelector(".bundle-needmore");
    const needMoreText = needMoreBar?.querySelector(".needmore-text") || null;
    const htmlEl = document.documentElement;
    function animateScrollTo(toY, duration = 900) {
        const startY = window.scrollY;
        const diff = toY - startY;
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
    const initialPriceText = (priceEl?.textContent || buttonPriceEl?.textContent || "").trim();
    const numMatch = initialPriceText.match(/([0-9]+(?:[.,][0-9]{1,2})?)/);
    const numericSample = numMatch ? numMatch[1] : "0";
    const prefix = numMatch ? initialPriceText.slice(0, numMatch.index) : "";
    const suffix = numMatch ? initialPriceText.slice(numMatch.index + numericSample.length) : "";
    const decimalSep = numericSample.includes(",") && !numericSample.includes(".") ? "," : ".";
    const token = decimalSep === "," ? "amount_with_comma_separator" : "amount";
    const derivedFormat = `${prefix}{{${token}}}${suffix}` || "${{amount}}";
    const moneyFormat =
        (window.Shopify && window.Shopify.money_format) || (window.theme && window.theme.moneyFormat) || derivedFormat;
    if (!(window.Shopify && typeof window.Shopify.formatMoney === "function")) {
        window.Shopify = window.Shopify || {};
        window.Shopify.money_format = moneyFormat || "${{amount}}";
        window.Shopify.formatMoney = function (cents, format) {
            if (typeof cents === "string") cents = cents.replace(".", "");
            var value = "",
                placeholderRegex = /\{\{\s*(\w+)\s*\}\}/;
            var formatString = format || this.money_format;
            function def(opt, d) {
                return typeof opt === "undefined" ? d : opt;
            }
            function withDelims(number, precision, thousands, decimal) {
                precision = def(precision, 2);
                thousands = def(thousands, ",");
                decimal = def(decimal, ".");
                if (isNaN(number) || number == null) return 0;
                number = (number / 100.0).toFixed(precision);
                var parts = number.split(".");
                var dollars = parts[0].replace(/(\d)(?=(\d\d\d)+(?!\d))/g, "$1" + thousands);
                var cents = parts[1] ? decimal + parts[1] : "";
                return dollars + cents;
            }
            switch ((formatString.match(placeholderRegex) || [, "amount"])[1]) {
                case "amount":
                    value = withDelims(cents, 2);
                    break;
                case "amount_no_decimals":
                    value = withDelims(cents, 0);
                    break;
                case "amount_with_comma_separator":
                    value = withDelims(cents, 2, ".", ",");
                    break;
                case "amount_no_decimals_with_comma_separator":
                    value = withDelims(cents, 0, ".", ",");
                    break;
                default:
                    value = withDelims(cents, 2);
            }
            return formatString.replace(placeholderRegex, value);
        };
    } else if (!window.Shopify.money_format) {
        window.Shopify.money_format = moneyFormat;
    }
    const shopifyFormat = (cents) => window.Shopify.formatMoney(Math.round(cents), window.Shopify.money_format);
    const packSizes = packTabs
        .map((t) => parseInt(t.dataset.pack, 10))
        .filter((n) => Number.isFinite(n))
        .sort((a, b) => a - b);
    const maxPack = packSizes.length ? packSizes[packSizes.length - 1] : 24;
    const packTabBySize = (size) => packTabs.find((t) => parseInt(t.dataset.pack, 10) === size);
    const getActivePackSize = () => {
        const active = root.querySelector(".single_tab_pack.active");
        return active ? parseInt(active.dataset.pack, 10) : packSizes[Math.floor(packSizes.length / 2)] || 3;
    };
    const getExpansion = () =>
        !!(
            listEl &&
            (listEl.classList.contains("is-expanded") || seeMoreBtn?.getAttribute("aria-expanded") === "true")
        );
    const setExpansion = (expanded) => {
        if (!listEl || !seeMoreBtn) return;
        listEl.classList.toggle("is-expanded", !!expanded);
        seeMoreBtn.setAttribute("aria-expanded", String(!!expanded));
        const label = seeMoreBtn.querySelector(".label");
        if (label) {
            const moreText = seeMoreBtn.getAttribute("data-see_more") || "See More";
            const lessText = seeMoreBtn.getAttribute("data-see_less") || "See Less";
            label.textContent = expanded ? lessText : moreText;
        }
    };
    const targetPackForCount = (count) => {
        for (const s of packSizes) if (count <= s) return s;
        return packSizes[packSizes.length - 1] || count;
    };
    const refreshMainButtons = () => {
        mainCards.forEach((card) => {
            const btn = card.querySelector(".main_product_btn");
            if (!btn) return;
            const selectedTxt = btn.getAttribute("data-selected_btn_text");
            const originalTxt = btn.getAttribute("data-original_btn_text");
            btn.textContent = card.classList.contains("active")
                ? selectedTxt || btn.textContent
                : originalTxt || btn.textContent;
        });
    };
    function getActiveDeviceHandle() {
        const active = root.querySelector(".main-single-product.active");
        return active ? (active.getAttribute("data-option1") || active.dataset.option1 || "").trim() : "";
    }
    function getActivePackHandle() {
        const activeTab = root.querySelector(".single_tab_pack.active");
        return activeTab ? (activeTab.getAttribute("data-option2") || activeTab.dataset.option2 || "").trim() : "";
    }
    function findVariantObj() {
        const o1 = getActiveDeviceHandle();
        const o2 = getActivePackHandle();
        const arr = window.allvariants || window.AllVariants || [];
        return arr.find((v) => String(v.option1) === o1 && String(v.option2) === o2) || null;
    }
    function updateVariantAndPrice() {
        const v = findVariantObj();
        if (!v) return;
        const priceStr = v.price || v.price_money || "";
        const compareStr = v.compare_at_price || v.comparePrice || v.compare || "";
        if (salePriceEl && comparePriceEl) {
            salePriceEl.textContent = priceStr;
            const shouldShowCompare = !!compareStr && compareStr !== priceStr;
            comparePriceEl.textContent = compareStr || "";
            lowestcomparePriceEl.textContent = compareStr || "";
            comparePriceEl.style.display = shouldShowCompare ? "" : "none";
            comparePriceEl.classList.toggle("hidden", !shouldShowCompare);
        } else if (priceEl) {
            priceEl.textContent = priceStr;
        }
        if (buttonPriceEl) buttonPriceEl.textContent = priceStr;
    }
    const totalSelected = () => flavorCards.reduce((sum, c) => sum + (parseInt(c.dataset.qty || "0", 10) || 0), 0);
    const blocked = (el) => {
        if (!el) return;
        el.classList.add("is-blocked");
        setTimeout(() => el.classList.remove("is-blocked"), 320);
    };
    const show = (el) => {
        if (el) {
            el.hidden = !1;
            el.removeAttribute("hidden");
        }
    };
    const hide = (el) => {
        if (el) {
            el.hidden = !0;
            el.setAttribute("hidden", "");
        }
    };
    const ensureProgressNode = () => {
        if (!addToCartBtn) return null;
        let n = addToCartBtn.querySelector(".atc-progress");
        if (!n) {
            n = document.createElement("span");
            n.className = "atc-progress";
            const txt = addToCartBtn.querySelector(".atc_text");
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
        const text = `Wybierz jeszcze ${remain} smak${remain === 1 ? "" : remain >= 2 && remain <= 4 ? "i" : "ów"}, aby skompletować swój zestaw`;
        if (needMoreText) needMoreText.textContent = text;
        else needMoreBar.textContent = text;
        show(needMoreBar);
    };
    const updateATCUI = () => {
        if (!addToCartBtn) return;
        const count = totalSelected();
        const limit = getActivePackSize();
        const ok = count === limit;
        const progressNode = ensureProgressNode();
        const atcText = addToCartBtn.querySelector(".atc_text");
        const priceWrap = addToCartBtn.querySelector(".final-atc-price");
        if (!ok) {
            addToCartBtn.disabled = !0;
            addToCartBtn.classList.add("is-disabled");
            addToCartBtn.setAttribute("aria-disabled", "true");
            if (progressNode) {
                progressNode.textContent = `${count}/${limit} WYBRANE`;
                progressNode.style.display = "";
            }
            if (atcText) atcText.style.display = "none";
            if (priceWrap) priceWrap.style.display = "none";
        } else {
            addToCartBtn.disabled = !1;
            addToCartBtn.classList.remove("is-disabled");
            addToCartBtn.setAttribute("aria-disabled", "false");
            if (progressNode) progressNode.style.display = "none";
            if (atcText) atcText.style.display = "";
            if (priceWrap) priceWrap.style.display = "";
        }
        updateNeedMoreBar();
    };
    const setQty = (card, qty) => {
        if (!card) return;
        qty = Math.max(0, qty);
        card.dataset.qty = String(qty);
        const addBtn = card.querySelector(".btn-add");
        const qtyWrap = card.querySelector(".qty-controls");
        const qtyNum = card.querySelector(".qty-count");
        if (qtyNum) qtyNum.textContent = qty;
        if (qty > 0) {
            card.classList.add("is-selected");
            hide(addBtn);
            show(qtyWrap);
        } else {
            card.classList.remove("is-selected");
            hide(qtyWrap);
            show(addBtn);
        }
    };
    const clearAllFlavours = () => flavorCards.forEach((c) => setQty(c, 0));
    const preselectDefaultsForPack = (size) => {
        clearAllFlavours();
        const n = Math.min(size, flavorCards.length);
        for (let i = 0; i < n; i++) setQty(flavorCards[i], 1);
    };
    const activatePack = (size, { presetDefaults = !1, preserveExpansion = !1 } = {}) => {
        packTabs.forEach((t) => t.classList.remove("active"));
        const tab = packTabBySize(size);
        if (tab) tab.classList.add("active");
        if (presetDefaults) preselectDefaultsForPack(size);
        if (size === maxPack) {
            setExpansion(!0);
        } else if (!preserveExpansion) {
            setExpansion(!1);
        }
        refreshMainButtons();
        updateVariantAndPrice();
        updateATCUI();
    };
    const autoJumpToCorrectPack = () => {
        const count = totalSelected();
        const current = getActivePackSize();
        const target = targetPackForCount(count);
        if (target !== current) {
            const wasExpanded = getExpansion();
            activatePack(target, { presetDefaults: !1, preserveExpansion: !0 });
            if (target === maxPack) setExpansion(!0);
            else setExpansion(wasExpanded);
        } else {
            updateATCUI();
        }
    };
    function openFlavorModal(modal) {
        if (!modal) return;
        modal.hidden = !1;
        modal.classList.add("is-open");
        htmlEl.classList.add("fb-no-scroll");
        const closeBtn = modal.querySelector(".flavor-modal__close");
        if (closeBtn) closeBtn.focus();
    }
    function closeFlavorModal(modal) {
        if (!modal) return;
        modal.classList.remove("is-open");
        modal.hidden = !0;
        htmlEl.classList.remove("fb-no-scroll");
    }
    (function initDefaults() {
        const idxFromSetting = parseInt(root.getAttribute("data-default-pack-index"), 10);
        const zeroBased = Number.isFinite(idxFromSetting)
            ? Math.max(0, Math.min(packTabs.length - 1, idxFromSetting - 1))
            : Math.floor(packTabs.length / 2);
        const initialTab = packTabs[zeroBased] || packTabs[0];
        const initialSize = parseInt(initialTab?.dataset.pack, 10) || 3;
        activatePack(initialSize, { presetDefaults: !0, preserveExpansion: !1 });
        updateVariantAndPrice();
        updateATCUI();
    })();
    root.addEventListener("click", function (e) {
        const infoBtn = e.target.closest(".flavor-info-btn");
        if (infoBtn) {
            const card = infoBtn.closest(".single-flavor_product");
            const modal = card && card.querySelector(".flavor-modal");
            openFlavorModal(modal);
            return;
        }
        const modalClose = e.target.closest(".flavor-modal__close, .flavor-modal__overlay");
        if (modalClose) {
            const modal = modalClose.closest(".flavor-modal");
            closeFlavorModal(modal);
            return;
        }
        const packTab = e.target.closest(".single_tab_pack");
        if (packTab) {
            packTabs.forEach((t) => t.classList.remove("active"));
            packTab.classList.add("active");
            const size = parseInt(packTab.dataset.pack, 10) || getActivePackSize();
            activatePack(size, { presetDefaults: !0, preserveExpansion: !1 });
            return;
        }
        const seeBtn = e.target.closest(".btn-see-more");
        if (seeBtn && listEl) {
            const wasExpanded = seeBtn.getAttribute("aria-expanded") === "true";
            setExpansion(!wasExpanded);
            if (wasExpanded) {
                const sectionTopEl =
                    root.querySelector(".section--flavour-products-wrapper") ||
                    root.querySelector(".section--flavour-products-container") ||
                    listEl;
                requestAnimationFrame(() => {
                    const rect = sectionTopEl.getBoundingClientRect();
                    const top = window.scrollY + rect.top - 84 - 12;
                    animateScrollTo(top, 900);
                });
            }
            return;
        }
        const addBtn = e.target.closest(".btn-add");
        if (addBtn) {
            const card = addBtn.closest(".single-flavor_product");
            const remainingMax = (packSizes[packSizes.length - 1] || 24) - totalSelected();
            if (remainingMax <= 0) return blocked(addBtn);
            setQty(card, 1);
            autoJumpToCorrectPack();
            return;
        }
        const minusBtn = e.target.closest(".btn-minus");
        if (minusBtn) {
            const card = minusBtn.closest(".single-flavor_product");
            const current = parseInt(card?.dataset.qty || "0", 10) || 0;
            setQty(card, Math.max(0, current - 1));
            autoJumpToCorrectPack();
            return;
        }
        const plusBtn = e.target.closest(".btn-plus");
        if (plusBtn) {
            const card = plusBtn.closest(".single-flavor_product");
            const remainingMax = (packSizes[packSizes.length - 1] || 24) - totalSelected();
            if (remainingMax <= 0) return blocked(card?.querySelector(".qty-controls"));
            const current = parseInt(card?.dataset.qty || "0", 10) || 0;
            setQty(card, current + 1);
            autoJumpToCorrectPack();
            return;
        }
        const cardClick = e.target.closest(".single-flavor_product");
        if (
            cardClick &&
            !e.target.closest(".btn-add") &&
            !e.target.closest(".btn-minus") &&
            !e.target.closest(".btn-plus") &&
            !e.target.closest(".flavor-controls") &&
            !e.target.closest(".flavor-info-btn")
        ) {
            const modal = cardClick.querySelector(".flavor-modal");
            openFlavorModal(modal);
            return;
        }
        const mainCard = e.target.closest(".main-single-product");
        if (mainCard) {
            mainCards.forEach((c) => c.classList.remove("active"));
            mainCard.classList.add("active");
            refreshMainButtons();
            updateVariantAndPrice();
            updateATCUI();
            return;
        }
    });
    document.addEventListener("keydown", (ev) => {
        if (ev.key === "Escape") {
            const open = document.querySelector(".flavor-modal.is-open");
            if (open) closeFlavorModal(open);
        }
    });
    root.addEventListener("keydown", (e) => {
        const tab = e.target.closest('.single_tab_pack[role="button"]');
        if (!tab) return;
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            tab.click();
        }
    });
    function getCurrentVariantId() {
        const v = findVariantObj();
        const id = v && parseInt(v.variantid, 10);
        return Number.isFinite(id) ? id : null;
    }
    function selectedFlavorProperties() {
        const props = {};
        let idx = 1;
        for (const card of flavorCards) {
            const q = parseInt(card.dataset.qty || "0", 10) || 0;
            if (q > 0) {
                const title =
                    card.getAttribute("data-title") ||
                    card.querySelector(".flavor-title")?.textContent?.trim() ||
                    `Flavor ${idx}`;
                props[`Flavor ${idx}`] = `${q} × ${title}`;
                idx++;
            }
        }
        return props;
    }
    const setATCLoading = (loading) => {
        if (!addToCartBtn) return;
        addToCartBtn.classList.toggle("is-loading", loading);
        addToCartBtn.setAttribute("aria-busy", loading ? "true" : "false");
        addToCartBtn.disabled = !!loading;
        let spinner = addToCartBtn.querySelector(".btn-spinner");
        if (loading && !spinner) {
            spinner = document.createElement("span");
            spinner.className = "btn-spinner";
            spinner.setAttribute("aria-hidden", "true");
            addToCartBtn.appendChild(spinner);
        }
    };
    async function addToCartWithDrawer(payload) {
        const res = await fetch("/cart/add.js", {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify(payload),
        });
        if (!res.ok) {
            let msg = "Could not add to cart.";
            try {
                const data = await res.json();
                if (data?.description) msg = data.description;
                if (data?.message) msg = data.message;
            } catch (_) {}
            throw new Error(msg);
        }
        const data = await res.json();
        const cartUI = document.querySelector("cart-notification") || document.querySelector("cart-drawer");
        if (cartUI && typeof cartUI.renderContents === "function") {
            cartUI.renderContents(data);
            const drawerEl = document.querySelector(".drawer");
            if (drawerEl) drawerEl.classList.remove("is-empty");
        } else {
            window.location.href = "/cart";
        }
    }
    if (addToCartBtn) {
        addToCartBtn.addEventListener("click", async function (e) {
            e.preventDefault();
            if (!meetsPackRequirement()) {
                blocked(addToCartBtn);
                updateATCUI();
                return;
            }
            const vid = getCurrentVariantId();
            if (!vid) {
                alert("Sorry, this combination is unavailable.");
                return;
            }
            const cartUI = document.querySelector("cart-notification") || document.querySelector("cart-drawer");
            const sections = cartUI?.getSectionsToRender?.().map((s) => s.id);
            const payload = {
                items: [{ id: vid, quantity: 1, properties: selectedFlavorProperties() }],
                ...(sections ? { sections } : {}),
                sections_url: window.location.pathname,
            };
            setATCLoading(!0);
            try {
                await addToCartWithDrawer(payload);
            } catch (err) {
                console.error("Add to cart failed", err);
                alert(err?.message || "Sorry, something went wrong adding to cart. Please try again.");
            } finally {
                setATCLoading(!1);
            }
        });
    }
    refreshMainButtons();
    updateVariantAndPrice();
    updateATCUI();
});
