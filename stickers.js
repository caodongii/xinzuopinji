(() => {
  const trigger = document.querySelector('#cat-shortcut');
  if (!trigger) return;
  const names = ['淦淦打招呼','淦淦读书','淦淦喝咖啡','淦淦睡着了','狸花打招呼','狸花躺平','狸花比心','狸花好奇','猫猫击掌','猫猫贴贴','淦淦的小星星','狸花画画','淦淦电脑办公','狸花玩 PlayStation','狸花看窗外下雨','猫猫看电影'];
  const sheet = 'assets/stickers/cat-duo-atlas-v2.png';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const popup = document.createElement('dialog');
  popup.className = 'cat-sticker-dialog';
  popup.id = 'cat-sticker-dialog';
  popup.setAttribute('aria-labelledby','cat-sticker-title');
  popup.setAttribute('aria-describedby','cat-sticker-help');
  popup.innerHTML = '<header class="sticker-header"><div><h2 id="cat-sticker-title">猫猫贴纸</h2><p>一只负责耍酷，一只负责躺平。</p></div><button class="sticker-close" type="button" aria-label="关闭猫猫贴纸">×</button></header><div class="sticker-grid"></div><footer class="sticker-footer"><span id="cat-sticker-help">点击贴到页面 · 拖动摆放 · 双击移除</span><button class="sticker-clear" type="button" disabled>清空贴纸</button></footer><span class="sticker-status" role="status" aria-live="polite" style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)"></span>';
  const layer = document.createElement('div');
  layer.className = 'desktop-stickers';
  layer.setAttribute('aria-label','放置在页面上的猫猫贴纸');
  document.body.append(layer,popup);
  const grid = popup.querySelector('.sticker-grid');
  const clear = popup.querySelector('.sticker-clear');
  const status = popup.querySelector('.sticker-status');
  let count = 0, order = 0, previousOverflow = '';
  const positions = new Map();
  window.addEventListener('resize',() => positions.forEach(paint => paint()));
  const regions = [[78,65,234,278],[436,70,252,276],[787,71,244,274],[1137,106,258,226],[68,409,244,281],[410,477,348,203],[797,409,266,283],[1151,408,230,281],[29,734,344,287],[419,763,332,252],[798,746,276,286],[1130,807,288,224]];
  const extras = [{"src": "assets/stickers/cat-office.png", "width": 1254, "height": 1254, "region": [35, 145, 1178, 960]}, {"src": "assets/stickers/cat-game.png", "width": 1254, "height": 1254, "region": [144, 125, 1027, 1028]}, {"src": "assets/stickers/cat-rain.png", "width": 1254, "height": 1254, "region": [112, 115, 1029, 1022]}, {"src": "assets/stickers/cat-movie.png", "width": 1254, "height": 1254, "region": [58, 155, 1149, 938]}];
  function sprite(i) {
    const ns = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(ns,'svg');
    const extra = i >= 12 ? extras[i-12] : null;
    const [x,y,w,h] = extra ? extra.region : regions[i];
    svg.setAttribute('class','sticker-sprite');
    svg.setAttribute('viewBox',`${x-12} ${y-12} ${w+24} ${h+24}`);
    svg.setAttribute('aria-hidden','true');
    const art = document.createElementNS(ns,'image');
    art.setAttribute('href',extra ? extra.src : sheet); art.setAttribute('width',extra ? extra.width : '1448'); art.setAttribute('height',extra ? extra.height : '1086');
    svg.append(art); return svg;
  }
  function animate(element, frames, duration = 180) {
    if (!reduced.matches) element.animate(frames,{duration,easing:'cubic-bezier(.23,1,.32,1)'});
  }
  function remove(piece) {
    positions.delete(piece); piece.remove(); clear.disabled = !layer.childElementCount;
  }
  function place(i) {
    const piece = document.createElement('button');
    piece.type = 'button'; piece.className = 'desktop-cat-sticker';
    piece.setAttribute('aria-label',`${names[i]}贴纸，拖动摆放，双击或按 Delete 移除`);
    piece.append(sprite(i)); layer.append(piece);
    let size = piece.offsetWidth;
    let x = (++count % 2 ? 20 : innerWidth - size - 20), y = 90 + ((count * 83) % Math.max(100,innerHeight-size-170));
    let drag, lastTap = 0;
    const rotation = ((count * 7) % 17) - 8;
    function paint() {
      x = Math.max(0,Math.min(innerWidth-size,x)); y = Math.max(0,Math.min(innerHeight-size,y));
      piece.style.transform = `translate3d(${x}px,${y}px,0) rotate(${rotation}deg)`;
    }
    paint(); clear.disabled = false;
    animate(piece,[{opacity:0,scale:'.85'},{opacity:1,scale:'1'}],220);
    piece.addEventListener('pointerdown',e => {
      if (e.button !== 0) return;
      piece.style.zIndex = ++order;
      drag = {px:e.clientX,py:e.clientY,x,y,moved:false}; piece.setPointerCapture(e.pointerId);
    });
    piece.addEventListener('pointermove',e => {
      if (!drag) return;
      const dx = e.clientX-drag.px, dy = e.clientY-drag.py;
      if (Math.hypot(dx,dy)>4) drag.moved=true;
      x=drag.x+dx; y=drag.y+dy; paint();
    });
    const end = e => {
      if (!drag) return;
      if (e.type !== 'pointercancel' && e.pointerType === 'touch' && !drag.moved) {
        const now = performance.now(); if (now-lastTap<320) remove(piece); lastTap=now;
      }
      drag=null;
    };
    piece.addEventListener('pointerup',end); piece.addEventListener('pointercancel',end);
    piece.addEventListener('dblclick',() => remove(piece));
    piece.addEventListener('keydown',e => {
      if (['Delete','Backspace'].includes(e.key)) {e.preventDefault();remove(piece);trigger.focus();}
      if (e.key.startsWith('Arrow')) {e.preventDefault();if(e.key==='ArrowLeft')x-=10;if(e.key==='ArrowRight')x+=10;if(e.key==='ArrowUp')y-=10;if(e.key==='ArrowDown')y+=10;paint();}
    });
    positions.set(piece,() => {size=piece.offsetWidth;paint();});
    status.textContent = `${names[i]}已贴到页面，关闭贴纸盒后可以拖动。`;
  }
  let loaded = false;
  trigger.setAttribute('aria-label','打开猫猫贴纸');
  trigger.setAttribute('aria-haspopup','dialog');
  trigger.setAttribute('aria-controls',popup.id);
  trigger.setAttribute('aria-expanded','false');
  trigger.addEventListener('click',event => {
    event.preventDefault(); event.stopImmediatePropagation();
    if (!loaded) {
      names.forEach((name,i) => {
        const button=document.createElement('button');button.type='button';button.className='sticker-choice';button.setAttribute('aria-label',`添加${name}贴纸`);button.title=name;button.append(sprite(i));
        button.addEventListener('click',() => {place(i);button.classList.add('is-added');setTimeout(()=>button.classList.remove('is-added'),700);});grid.append(button);
      }); loaded=true;
    }
    if (popup.open) return;
    previousOverflow=document.body.style.overflow;document.body.style.overflow='hidden';
    popup.showModal();trigger.setAttribute('aria-expanded','true');
    animate(popup,[{opacity:0,transform:'translateY(14px) scale(.97)'},{opacity:1,transform:'none'}],220);
    popup.querySelector('.sticker-close').focus();
  }, {capture:true});
  popup.querySelector('.sticker-close').addEventListener('click',() => popup.close());
  popup.addEventListener('click',e => {if(e.target!==popup)return;const r=popup.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)popup.close();});
  popup.addEventListener('close',() => {document.body.style.overflow=previousOverflow;trigger.setAttribute('aria-expanded','false');trigger.focus();});
  clear.addEventListener('click',() => {layer.replaceChildren();positions.clear();clear.disabled=true;status.textContent='页面上的贴纸已清空。';});
})();
