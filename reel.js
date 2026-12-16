/* more-section: fanned deck + detail panel (reference-matched interaction) */
const reel = document.querySelector('#more-deck');
const track = document.querySelector('#more-track');
const panel = document.querySelector('.arch');
const cards = [...track.querySelectorAll('.reel-card')];
const detail = document.querySelector('#more-detail');
const motion = matchMedia('(prefers-reduced-motion: reduce)');

const MORE_DATA = [
  {
    "copy": "阿里云企业级设计系统 B-Design，以呼吸 UI、组件规范和行业模板连接设计与开发，并通过 MOBI 支持可视化搭建与主题定制。",
    "tiles": [
      {
        "src": "https://djw-bdesign-media.surge.sh/01.webp",
        "alt": "B-Design · 设计系统展示 1"
      },
      {
        "src": "assets/bdesign-cover.webp",
        "alt": "B-Design · 设计系统展示 2"
      },
      {
        "src": "https://djw-bdesign-media.surge.sh/03.webp",
        "alt": "B-Design · 设计系统展示 3"
      },
      {
        "src": "https://djw-bdesign-media.surge.sh/04.webp",
        "alt": "B-Design · 设计系统展示 4"
      },
      {
        "src": "https://djw-bdesign-media.surge.sh/05.webp",
        "alt": "B-Design · 设计系统展示 5"
      }
    ],
    "tags": [
      "设计系统",
      "设计工程化",
      "企业级体验"
    ],
    "tools": [],
    "link": "https://js.design/f/AXuI6K?p=IuRuF0IaOz&mode=design",
    "linkLabel": "查看设计稿",
    "wideTiles": true
  },
  {
    "copy": "奥运冠军群像与油画视觉，围绕「赛场之上，超越青春」展开的体育 AI 宣传片。",
    "tiles": [
      {
        "src": "assets/more/rmd-t1.jpg",
        "alt": "主视觉 赛场之上，超越青春"
      },
      {
        "src": "assets/more/rmd-t2.jpg",
        "alt": "奥运冠军油画群像六联"
      },
      {
        "src": "assets/more/rmd-t3.jpg",
        "alt": "年度新闻长卷插画场景"
      },
      {
        "src": "assets/more/rmd-t4.jpg",
        "alt": "线下报刊亭装置与宣传海报"
      },
      {
        "src": "assets/more/rmd-t5.jpg",
        "alt": "宣传片影片画面 冠军环绕五环"
      }
    ],
    "tags": [],
    "tools": [],
    "link": "case-peoples-daily.html"
  },
  {
    "copy": "借助 AI 活化《牡丹亭》古籍，以工笔版画风格再现杜丽娘与柳梦梅的游园惊梦。",
    "tiles": [
      {
        "src": "assets/mudan/01-cover.jpg",
        "alt": "《牡丹亭·惊梦》主视觉封面"
      },
      {
        "src": "assets/mudan/10-character.jpg",
        "alt": "杜丽娘 春香 柳梦梅 人物形象设定"
      },
      {
        "src": "assets/mudan/07-style.jpg",
        "alt": "中式园林与工笔版画风格配色参考"
      },
      {
        "src": "assets/mudan/09-garden.jpg",
        "alt": "园林场景 游廊花卉与亭榭"
      },
      {
        "src": "assets/mudan/16-social.jpg",
        "alt": "社交平台传播物料"
      }
    ],
    "tags": [
      "AIGC 短片",
      "古籍活化",
      "图生视频"
    ],
    "tools": [
      "通义万相",
      "通义千问"
    ],
    "link": "case-mudan.html"
  },
  {
    "copy": "同济同学 PC 门户与 AI 助手设计：从调研分析、交互原型到界面视觉，围绕千人千面的导航、服务、通知、数据与消息，为不同角色提供个性化智能推荐。",
    "tiles": [
      {
        "src": "assets/tongji/slide-01.jpg",
        "alt": "同济同学 主视觉封面 个性化智能推荐"
      },
      {
        "src": "assets/tongji/slide-02.jpg",
        "alt": "门户与AI助手设计流程 调研分析 交互原型 界面视觉"
      },
      {
        "src": "assets/tongji/slide-03.jpg",
        "alt": "设计风格调研情绪板"
      },
      {
        "src": "assets/tongji/slide-04.jpg",
        "alt": "同济门户首页与同济同学AI助手界面"
      },
      {
        "src": "assets/tongji/slide-05.jpg",
        "alt": "千人千面的导航 品牌视觉融入与智能体检索"
      },
      {
        "src": "assets/tongji/slide-06.jpg",
        "alt": "千人千面的服务 智能体对话交互与信息分层"
      },
      {
        "src": "assets/tongji/slide-07.jpg",
        "alt": "千人千面的通知 差异化信息推送与一站式消息管理"
      },
      {
        "src": "assets/tongji/slide-08.jpg",
        "alt": "千人千面的数据 角色专属视图差异化展示"
      },
      {
        "src": "assets/tongji/slide-09.jpg",
        "alt": "千人千面的消息 智能差异化消息中心"
      }
    ],
    "tags": [
      "AI Agent",
      "PC 门户",
      "千人千面"
    ],
    "tools": []
  },
  {
    "copy": "设计团队重点优化宜家app的AI对话和后台客服智能分析。移动端含三大场景：全屋设计服务（售前）、安装设计（售后）和场景化商品推荐；后台系统通过AI大模型辅助人工回答，主要实现对用户的打标签、智能对话分析、商品推荐、知识搜索等。",
    "tiles": [
      {
        "src": "assets/ikea/slide-01.jpg",
        "alt": "宜家家居AI智能体界面 移动端AI助手佳佳"
      },
      {
        "src": "assets/ikea/slide-02.jpg",
        "alt": "宜家AI助手 LIVE DEMO 全屋设计与安装支持场景"
      },
      {
        "src": "assets/ikea/slide-03.jpg",
        "alt": "宜家AI助手 交互路径"
      },
      {
        "src": "assets/ikea/slide-04.jpg",
        "alt": "宜家AI助手 数字人迭代过程"
      },
      {
        "src": "assets/ikea/slide-05.jpg",
        "alt": "宜家后台系统 会员页面与会员打标"
      },
      {
        "src": "assets/ikea/slide-06.jpg",
        "alt": "宜家后台系统 热线外呼与智能工单"
      }
    ],
    "tags": [
      "AI Agent",
      "移动端体验",
      "AI 数字人"
    ],
    "tools": []
  },
  {
    "copy": "把一整年的努力写成一份发光账单：H5 年度记忆报告以 3D IP 与森林秘境叙事串联开场、节日、课堂、故事四类记忆模块，生成可分享的专属年度标签，并延伸教师节「老师隐藏款 OOTD 大赏」创意互动。",
    "tiles": [
      {
        "src": "assets/neworiental/slide-01.jpg",
        "alt": "森林秘境 3D 主视觉三联与 IP 形象"
      },
      {
        "src": "assets/neworiental/slide-02.jpg",
        "alt": "加载页、开启页、选择用户、选择形象、过渡页五步流程"
      },
      {
        "src": "assets/neworiental/slide-03.jpg",
        "alt": "开场、节日、课堂、故事四类记忆模块"
      },
      {
        "src": "assets/neworiental/slide-04.jpg",
        "alt": "12个月时间轴、同学、老师、寄语与端内弹窗模块"
      },
      {
        "src": "assets/neworiental/slide-05.jpg",
        "alt": "你的新东方年度标签 多张可分享关键词卡片"
      },
      {
        "src": "assets/neworiental/slide-06.jpg",
        "alt": "新东方年度标签 解锁你的 2026 关键词"
      },
      {
        "src": "assets/neworiental/slide-07.jpg",
        "alt": "标签卡片与开屏页过程稿 含世界读书日海报"
      },
      {
        "src": "assets/neworiental/slide-08.jpg",
        "alt": "开场页多套场景与配色过程稿"
      },
      {
        "src": "assets/neworiental/slide-10.jpg",
        "alt": "教师节创意互动方案 老师隐藏款 OOTD 大赏 三策略"
      },
      {
        "src": "assets/neworiental/slide-11.jpg",
        "alt": "老师隐藏款 OOTD 大赏 联名海报"
      }
    ],
    "tags": [
      "H5 互动",
      "3D IP",
      "分享传播"
    ],
    "tools": [],
    "link": "case-neworiental.html"
  },
  {
    "copy": "面向政务办公的 AI 文本撰写与数据分析平台，围绕内容生成、段落润色、版本对照与文件图表分析展开设计。",
    "tiles": [
      {
        "src": "assets/saudi/01-introduction.webp",
        "alt": "项目介绍：政务文本撰写与数据分析平台"
      },
      {
        "src": "assets/saudi/02-design-goals.webp",
        "alt": "设计目标：体验、交互与视觉诉求"
      },
      {
        "src": "assets/saudi/03-layout-navigation.webp",
        "alt": "界面布局：功能分区与折叠式导航"
      },
      {
        "src": "assets/saudi/04-writing.webp",
        "alt": "文本撰写：内容生成、扩写、缩写与润色"
      },
      {
        "src": "assets/saudi/05-refinement-history.webp",
        "alt": "编辑流程：局部润色、版本对照与记录回溯"
      },
      {
        "src": "assets/saudi/06-interface-overview.webp",
        "alt": "界面总览：文本撰写、文件上传与数据图表"
      }
    ],
    "tags": [
      "智能写作",
      "数据分析"
    ],
    "tools": [],
    "wideTiles": true
  },
  {
    "copy": "明月镜片 B2B 系统体验设计。围绕客户订货流程，从角色梳理、用户画像与体验地图出发，优化商品查找、筛选、订单录入和提交动线，并针对键盘批量录入与鼠标录单提供不同方案。",
    "tiles": [
      {
        "src": "https://djw-mingyue-media.surge.sh/slide-11.png",
        "alt": "明月镜片系统体验设计 · 第 11 页"
      },
      {
        "src": "https://djw-mingyue-media.surge.sh/slide-13.png",
        "alt": "明月镜片系统体验设计 · 第 13 页"
      },
      {
        "src": "https://djw-mingyue-media.surge.sh/slide-29.png",
        "alt": "明月镜片系统体验设计 · 第 29 页"
      },
      {
        "src": "https://djw-mingyue-media.surge.sh/slide-32.png",
        "alt": "明月镜片系统体验设计 · 第 32 页"
      }
    ],
    "tags": [
      "B2B 系统",
      "体验设计",
      "订货流程"
    ],
    "tools": [],
    "wideTiles": true,
    "link": "case-mingyue.html"
  }
];

let opened = -1;
const stage = reel, root = panel, N = cards.length, reduceMotion = motion.matches;
const deck = detail;
function centerCard(i) { deckIdx = i; target = i; lastInput = performance.now(); }
function setActive(i) { cards.forEach((card,k) => {card.classList.toggle('is-open',k===i);card.setAttribute('aria-expanded',String(k===i));}); }
  const PEN = {
    AMPLITUDE:        2.4,  // px — how far the line strays from the ideal edge (moderate)
    FREQUENCY:        2.2,  // deviation cycles around the whole perimeter (LOW = confident, not shaky)
    WEIGHT:           1.7,  // px — base line weight (matches the avatar contour, ~1.5–1.8)
    WEIGHT_VARIATION: 1.0,  // px — how much the width swells/thins along the stroke (±)
    WEIGHT_FREQUENCY: 2.6,  // width-change cycles around the perimeter (LOW)
    CORNER_OVERSHOOT: 4.5,  // px each corner bulges past the ideal corner (the cross)
    END_OVERSHOOT:    16,   // px the finishing tail runs past the start — crossing, non-closed
    END_TAPER:        0.2,  // the two ends narrow to this fraction of WEIGHT (fine points)
    SAMPLES:          140,  // centreline resolution (higher = smoother ribbon)
  };

  const _dist  = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const _lerp2 = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const _quad  = (q, t) => {                       // quadratic Bézier point at t
    const mt = 1 - t;
    return [ mt*mt*q[0][0] + 2*mt*t*q[1][0] + t*t*q[2][0],
             mt*mt*q[0][1] + 2*mt*t*q[1][1] + t*t*q[2][1] ];
  };
  const _fmt = (n) => Math.round(n * 100) / 100;

  // Ideal (un-wobbled) centreline of a rounded rect whose corners bulge OUTWARD
  // past the true corner by `cornerOver`, so adjacent edges cross. Returns an
  // arc-length sampler at(u), u∈[0,1) clockwise from the top edge, wrapping.
  function roundedRectCentreline(x0, y0, x1, y1, r, cornerOver) {
    const rr = Math.max(0, Math.min(r, (x1 - x0) / 2, (y1 - y0) / 2));
    const k = 0.7071;                              // 1/√2 → outward diagonal
    const o = cornerOver * k;
    const segs = [
      { line: [[x0 + rr, y0], [x1 - rr, y0]] },                                 // top
      { quad: [[x1 - rr, y0], [x1 + o, y0 - o], [x1, y0 + rr]] },               // TR (bulge out)
      { line: [[x1, y0 + rr], [x1, y1 - rr]] },                                 // right
      { quad: [[x1, y1 - rr], [x1 + o, y1 + o], [x1 - rr, y1]] },               // BR
      { line: [[x1 - rr, y1], [x0 + rr, y1]] },                                 // bottom
      { quad: [[x0 + rr, y1], [x0 - o, y1 + o], [x0, y1 - rr]] },               // BL
      { line: [[x0, y1 - rr], [x0, y0 + rr]] },                                 // left
      { quad: [[x0, y0 + rr], [x0 - o, y0 - o], [x0 + rr, y0]] },               // TL (closes to top)
    ];
    const lens = segs.map(s => {
      if (s.line) return _dist(s.line[0], s.line[1]);
      let L = 0, prev = s.quad[0];
      for (let t = 0.25; t <= 1.0001; t += 0.25) { const p = _quad(s.quad, t); L += _dist(prev, p); prev = p; }
      return L;
    });
    const total = lens.reduce((a, b) => a + b, 0);
    const cum = []; let acc = 0;
    for (const l of lens) { cum.push(acc); acc += l; }
    function at(u) {
      u = ((u % 1) + 1) % 1;
      const target = u * total;
      let i = segs.length - 1;
      for (let j = 0; j < segs.length; j++) { if (target < cum[j] + lens[j]) { i = j; break; } }
      const lt = lens[i] ? (target - cum[i]) / lens[i] : 0;
      const s = segs[i];
      return s.line ? _lerp2(s.line[0], s.line[1], lt) : _quad(s.quad, lt);
    }
    return { at, total };
  }

  // Build the filled-ribbon path `d` for one hand-drawn frame.
  function handStroke(seed, w, h, r, ins, over) {
    const P = over ? Object.assign({}, PEN, over) : PEN;
    let t = (seed * 1013904223 + 1) >>> 0;
    const rnd = () => {
      t = (Math.imul(t ^ (t >>> 15), t | 1)) >>> 0;
      t ^= t + (Math.imul(t ^ (t >>> 7), t | 61) >>> 0);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    const ph1 = rnd() * 6.283, ph2 = rnd() * 6.283, ph3 = rnd() * 6.283, ph4 = rnd() * 6.283;
    const x0 = ins, y0 = ins, x1 = w - ins, y1 = h - ins;
    const cl = roundedRectCentreline(x0, y0, x1, y1, r, P.CORNER_OVERSHOOT);
    const TAU = 6.283185;
    // Two summed sines → organic low-frequency deviation, never an obvious cycle.
    const wobble = (u) => Math.sin(u * TAU * P.FREQUENCY + ph1) * 0.62
                        + Math.sin(u * TAU * P.FREQUENCY * 1.9 + ph2) * 0.38;
    const widthN = (u) => Math.sin(u * TAU * P.WEIGHT_FREQUENCY + ph3) * 0.6
                        + Math.sin(u * TAU * P.WEIGHT_FREQUENCY * 1.7 + ph4) * 0.4;

    const overU = P.END_OVERSHOOT / cl.total;      // overshoot as a fraction of the perimeter
    const N = P.SAMPLES;
    const pts = [];
    for (let i = 0; i <= N; i++) {
      const f = i / N;
      const u = -overU + f * (1 + 2 * overU);      // start just before the seam, end just past it
      const c = cl.at(u);
      const a = cl.at(u - 0.004), b = cl.at(u + 0.004);
      let tx = b[0] - a[0], ty = b[1] - a[1];
      const tl = Math.hypot(tx, ty) || 1; tx /= tl; ty /= tl;
      const nx = -ty, ny = tx;                     // unit normal
      const off = P.AMPLITUDE * wobble(u);
      const cx = c[0] + nx * off, cy = c[1] + ny * off;
      // Taper the two overshoot tails to fine points; full weight everywhere else.
      const edge = Math.min(f, 1 - f) / (overU + 0.05);
      const taper = P.END_TAPER + (1 - P.END_TAPER) * Math.min(1, edge);
      const wd = Math.max(0.15, (P.WEIGHT + P.WEIGHT_VARIATION * widthN(u)) * taper);
      pts.push([cx, cy, nx, ny, wd]);
    }
    // Filled ribbon: down the left offset, back up the right offset.
    let d = 'M';
    for (let i = 0; i < pts.length; i++) { const p = pts[i]; d += (i ? 'L' : '') + _fmt(p[0] + p[2] * p[4] / 2) + ' ' + _fmt(p[1] + p[3] * p[4] / 2) + ' '; }
    for (let i = pts.length - 1; i >= 0; i--) { const p = pts[i]; d += 'L' + _fmt(p[0] - p[2] * p[4] / 2) + ' ' + _fmt(p[1] - p[3] * p[4] / 2) + ' '; }
    return d + 'Z';
  }

  window.__handStroke = handStroke;
  const SVGNS = 'http://www.w3.org/2000/svg';
  const THUMB_PEN = { AMPLITUDE: 1.3, CORNER_OVERSHOOT: 2.5, END_OVERSHOOT: 7,  WEIGHT: 1.5, WEIGHT_VARIATION: 0.7, SAMPLES: 100 };
  const FRAME_PEN = { AMPLITUDE: 2.6, CORNER_OVERSHOOT: 5,   END_OVERSHOOT: 18, WEIGHT: 2.8, WEIGHT_VARIATION: 1.3 };
  let inkSeed = 11;
  function brush(el, r, over) {
    const hs = window.__handStroke;
    if (!hs || !el) return;
    const w = Math.round(el.offsetWidth), h = Math.round(el.offsetHeight);
    if (!w || !h) return;
    let svg = el.querySelector(':scope > .reel-ink');
    if (svg && +svg.dataset.w === w && +svg.dataset.h === h) return;  // box unchanged
    if (!svg) {
      svg = document.createElementNS(SVGNS, 'svg');
      svg.setAttribute('class', 'reel-ink');
      svg.setAttribute('aria-hidden', 'true');
      el.appendChild(svg);
      svg.dataset.seed = String(inkSeed = (inkSeed * 13 + 7) % 997);  // one hand, not stamped
    }
    svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
    svg.dataset.w = w; svg.dataset.h = h;
    svg.innerHTML = '<path d="' + hs(+svg.dataset.seed, w, h, r, -1, over) + '" fill="#1a1a1a"/>';
  }
  function brushShelf() {
    cards.forEach((card) => {
      brush(card, 12);
      card.querySelectorAll('.rf-item').forEach((s) => brush(s, 7, THUMB_PEN));
    });
  }
  function brushDeck() {
    if (!deck || deck.hidden) return;
    const media = deck.querySelector('.rd-media');
    if (media) brush(media, 16, FRAME_PEN);
    deck.querySelectorAll('.rd-thumb').forEach((b) => brush(b, 11, THUMB_PEN));
  }
  let shelfNearby = false;
  let animationFrame = 0;
  let inkResizeT = null;
  window.addEventListener('resize', () => {
    clearTimeout(inkResizeT);
    inkResizeT = setTimeout(() => { if (shelfNearby) brushShelf(); brushDeck(); }, 150);
  });

  const THETA = -34;        // uniform tilt — negative = every card faces LEFT (like the ref)
  const STEP = 150;         // px between successive cards (slight overlap)
  const DRIFT = 0.16;       // idle auto-drift, cards per second
  const EASE = 9;           // offset→target lerp rate (higher = snappier)
  let offset = 0, target = 0;
  let hovered = -1, deckIdx = -1;
  let dragging = false, lastInput = 0;
  const lifts = new Array(N).fill(0);   // per-card eased hover lift

  const coverImage = cards[0].querySelector('img');
  const coverPointer = matchMedia('(hover: hover) and (pointer: fine)');
  const coverMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let coverX = 0, coverY = 0, coverVX = 0, coverVY = 0;
  let coverTargetX = 0, coverTargetY = 0, coverTime = 0;
  cards[0].addEventListener('pointermove', (event) => {
    if (!coverPointer.matches || coverMotion.matches || event.buttons) return;
    const rect = stage.getBoundingClientRect();
    coverTargetY = Math.max(-1, Math.min(1, (event.clientX - rect.left) / rect.width * 2 - 1)) * 7;
    coverTargetX = Math.max(-1, Math.min(1, (event.clientY - rect.top) / rect.height * 2 - 1)) * -5;
  });
  cards[0].addEventListener('pointerleave', () => { coverTargetX = 0; coverTargetY = 0; });

  function render() {
    if (coverImage) {
      coverImage.style.transform = coverMotion.matches
        ? ''
        : 'perspective(900px) rotateX(' + coverX.toFixed(3) + 'deg) rotateY(' + coverY.toFixed(3) + 'deg)';
    }
    cards.forEach((el, i) => {
      const o = i - offset;
      // constant left-over-right: z falls as screen-x grows (hover never changes it)
      el.style.zIndex = String(100 - Math.round(o) * 2);
      lifts[i] += (((i === hovered) ? -16 : 0) - lifts[i]) * 0.18;
      // each card carries its OWN perspective() so z-index (not 3D depth)
      // decides stacking — the track is deliberately NOT preserve-3d.
      // (.arch clips overflow, so off-stage cards just slide out of the panel)
      el.style.transform = 'translateX(' + (o * STEP).toFixed(2) + 'px) translateY(' + lifts[i].toFixed(2) + 'px) perspective(1000px) rotateY(' + THETA + 'deg)';
    });
  }

  let lastT = 0;
  function tick(t) {
    const dt = Math.min(0.05, Math.max(0.001, (t - lastT) / 1000)); lastT = t;
    if (!reduceMotion && !paused && !dragging && deckIdx < 0) {
      target += DRIFT * dt;                    // idle drift — the "autoplay"
    } else if (!dragging && t - lastInput > 250) {
      // soft snap: once input goes quiet, gently magnet to the nearest slot
      target += (Math.round(target) - target) * Math.min(1, dt * 5);
    }
    target = Math.min(N - 1, Math.max(0, target));   // finite shelf: hard stop at the ends
    const k = reduceMotion ? 1 : 1 - Math.exp(-dt * EASE);
    offset += (target - offset) * k;
    if (Math.abs(target - offset) < 0.0005) offset = target;
    if (coverMotion.matches || dragging) {
      coverX = coverY = coverVX = coverVY = 0;
      coverTargetX = coverTargetY = 0;
    } else {
      coverTime += dt;
      const desiredX = hovered === 0 ? coverTargetX : Math.sin(coverTime * 0.8) * 2;
      const desiredY = hovered === 0 ? coverTargetY : Math.sin(coverTime * 0.6) * 3;
      // Small substeps keep the spring stable when frames arrive late.
      const steps = Math.ceil(dt / 0.008);
      const step = dt / steps;
      for (let i = 0; i < steps; i++) {
        coverVX += ((desiredX - coverX) * 100 - coverVX * 10) * step;
        coverVY += ((desiredY - coverY) * 100 - coverVY * 10) * step;
        coverX += coverVX * step;
        coverY += coverVY * step;
      }
    }
    render();
    animationFrame = requestAnimationFrame(tick);
  }

function renderPills(row, items, cls) {
  row.innerHTML = '';
  (items || []).forEach(label => {
    const pill = document.createElement('span');
    pill.className = cls;
    pill.textContent = label;
    row.appendChild(pill);
  });
  row.hidden = !(items && items.length);
}
function openDetail(index) {
  if (opened === index) { closeDetail(); return; }
  opened = index;
  setActive(index);
  centerCard(index);
  const data = MORE_DATA[index] || {};
  detail.classList.toggle('has-wide-tiles', Boolean(data.wideTiles));
  document.querySelector('#more-detail-title').textContent = cards[index].querySelector('strong').textContent;
  const art = cards[index];
  const fill = document.querySelector('#more-detail-art');
  fill.className = 'art-fill ' + [...art.classList].filter(c => c.startsWith('stack-art-')).join(' ');
  const photo = art.querySelector('img');
  if (photo) { fill.classList.add('has-photo'); fill.style.backgroundImage = 'url("' + photo.getAttribute('src') + '")'; }
  else { fill.classList.remove('has-photo'); fill.style.backgroundImage = ''; }
  document.querySelector('#more-detail-copy').textContent = data.copy || '作品内容待补充';
  const tilesBox = document.querySelector('#more-detail-tiles');
  if (data.tiles && data.tiles.length) {
    tilesBox.innerHTML = data.tiles.map(t => '<a class="rd-thumb" href="' + t.src + '" target="_blank" rel="noopener" aria-label="放大查看：' + t.alt + '"><img src="' + t.src + '" alt="' + t.alt + '" loading="lazy"></a>').join('');
    tilesBox.hidden = false;
    detail.classList.add('has-tiles', 'is-folder');
  } else {
    tilesBox.innerHTML = '';
    tilesBox.hidden = true;
    detail.classList.remove('has-tiles', 'is-folder');
  }
  renderPills(document.querySelector('#more-detail-tags'), data.tags, 'tag-pill');
  renderPills(document.querySelector('#more-detail-tools'), data.tools, 'tool-pill');
  const visit = document.querySelector('#more-detail-visit');
  if (data.link) {
    visit.href = data.link;
    visit.textContent = (data.linkLabel || '查看完整作品') + ' ↗';
    if (/^https?:/.test(data.link)) { visit.target = '_blank'; visit.rel = 'noopener noreferrer'; }
    else { visit.removeAttribute('target'); visit.removeAttribute('rel'); }
    visit.hidden = false;
  } else visit.hidden = true;
  /* replay the staggered entrance when switching while open */
  const replay = !detail.hidden;
  detail.classList.remove('is-open', 'open');
  detail.hidden = false;
  document.querySelector('#more').classList.add('has-detail');
  if (replay) void detail.offsetWidth;
  detail.querySelectorAll('.rd-thumb img').forEach(img => {
    if (!img.complete) img.addEventListener('load', brushDeck, { once: true });
  });
  requestAnimationFrame(() => { detail.classList.add('is-open', 'open'); brushDeck(); });

}
function closeDetail() {
  opened = -1;
  deckIdx = -1;
  detail.classList.remove('is-open', 'open');
  detail.hidden = true;
  setActive(-1);
  document.querySelector('#more').classList.remove('has-detail');
}

cards.forEach((card, i) => {
  card.tabIndex = -1; card.dataset.idx = i;
  card.setAttribute('aria-controls', 'more-detail'); card.setAttribute('aria-expanded', 'false');
  card.addEventListener('pointerenter', () => { hovered = i; card.classList.add('is-hover'); });
  card.addEventListener('pointerleave', () => { if (hovered === i) hovered = -1; card.classList.remove('is-hover'); });
});
function openItem(i) { if (deckIdx === i) closeDetail(); else openDetail(i); }
  /* ── drift pauses while the pointer / focus is on the shelf or the deck
     is open (rAF keeps running: it still eases lifts + the soft snap) ── */
  let paused = false;
  stage.addEventListener('pointerenter', () => { paused = true; });
  stage.addEventListener('pointerleave', () => { paused = false; });
  root.addEventListener('focusin', () => { paused = true; });
  root.addEventListener('focusout', (e) => { if (!root.contains(e.relatedTarget)) paused = false; });

  /* ── navigation: trackpad scroll, click-to-open, keyboard, drag ── */
  // Horizontal two-finger scroll feeds the eased target 1:1 in pixels, so the
  // shelf tracks the fingers and glides out on the lerp's own momentum.
  // Vertical deltas are left alone so the page still scrolls; preventDefault
  // stops the browser's back/forward swipe while over the stage.
  stage.addEventListener('wheel', (e) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    e.preventDefault();
    target += e.deltaX / STEP;
    lastInput = performance.now();
  }, { passive: false });

  let dragMoved = false;
  track.addEventListener('click', (e) => {
    const card = e.target.closest('.reel-card');
    if (!card || dragMoved) return;
    openItem(+card.dataset.idx);                    // click any card → open it
  });

  stage.tabIndex = 0;
  stage.setAttribute('role', 'group');
  stage.setAttribute('aria-label', '其他项目 — 左右方向键浏览，回车打开');
  stage.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); target = Math.max(0, Math.round(target) - 1); lastInput = performance.now(); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); target = Math.min(N - 1, Math.round(target) + 1); lastInput = performance.now(); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openItem(Math.max(0, Math.min(N - 1, Math.round(target)))); }
  });

  // drag: the strip follows the finger 1:1; release adds a fling from the
  // finger's last velocity, and the lerp + soft snap ease it to rest.
  let dragStartX = 0, startTarget = 0, lastDX = 0, lastMoveT = 0, dragVel = 0;
  stage.addEventListener('pointerdown', (e) => {
    if (e.button && e.button !== 0) return;
    dragging = true; dragMoved = false; dragStartX = e.clientX;
    startTarget = target; dragVel = 0; lastDX = 0; lastMoveT = performance.now();
    // NOTE: no pointer capture yet — capturing here would retarget the click
    // to the stage and card clicks would never land. Capture on first real move.
  });
  stage.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = e.clientX - dragStartX;
    if (!dragMoved && Math.abs(dx) > 6) {
      dragMoved = true;
      stage.classList.add('is-drag');
      try { stage.setPointerCapture(e.pointerId); } catch (err) {}
    }
    if (!dragMoved) return;
    const now = performance.now();
    dragVel = (dx - lastDX) / Math.max(1, now - lastMoveT);   // px per ms
    lastDX = dx; lastMoveT = now;
    target = startTarget - dx / STEP;
    lastInput = now;
  });
  function endDrag() {
    if (!dragging) return;
    dragging = false; stage.classList.remove('is-drag');
    if (dragMoved) target -= (dragVel * 160) / STEP;          // fling momentum
    lastInput = performance.now();
    setTimeout(() => { dragMoved = false; }, 0);    // clear after the click fires
  }
  window.addEventListener('pointerup', endDrag);
  stage.addEventListener('pointercancel', endDrag);

  /* ── go ── */
  render();
  function updateShelfActivity() {
    if (shelfNearby && !document.hidden) {
      if (animationFrame) return;
      brushShelf();
      lastT = performance.now();
      animationFrame = requestAnimationFrame(tick);
    } else {
      cancelAnimationFrame(animationFrame);
      animationFrame = 0;
    }
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      shelfNearby = entry.isIntersecting;
      updateShelfActivity();
    }, {rootMargin: '250px 0px'}).observe(stage);
  } else {
    shelfNearby = true;
    updateShelfActivity();
  }
  document.addEventListener('visibilitychange', updateShelfActivity);
/* tiles lightbox — click a work tile to view the image in place (reference behaviour) */
const tlBox = document.querySelector('#tiles-lightbox');
const tlImg = document.querySelector('#tiles-lightbox-img');
if (tlBox && tlImg) {
  const tlPrev = tlBox.querySelector('.tl-prev');
  const tlNext = tlBox.querySelector('.tl-next');
  const positionArrows = () => {
    const rect = tlImg.getBoundingClientRect();
    if (tlPrev) tlPrev.style.left = Math.max(8, rect.left - tlPrev.offsetWidth - 12) + 'px';
    if (tlNext) tlNext.style.right = Math.max(8, window.innerWidth - rect.right - tlNext.offsetWidth - 12) + 'px';
    [tlPrev, tlNext].forEach(button => { if (button) button.style.top = (rect.top + rect.height / 2) + 'px'; });
  };
  tlImg.addEventListener('load', positionArrows);
  window.addEventListener('resize', positionArrows);
  let tlList = [], tlIdx = -1;
  const closeTl = () => {
    tlBox.classList.remove('open');
    tlBox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };
  const showTl = (i) => {
    if (!tlList.length) return;
    tlIdx = (i + tlList.length) % tlList.length;
    tlImg.src = tlList[tlIdx].src;
    tlImg.alt = tlList[tlIdx].alt;
    const multi = tlList.length > 1;
    if (tlPrev) tlPrev.hidden = !multi;
    if (tlNext) tlNext.hidden = !multi;
    requestAnimationFrame(positionArrows);
  };
  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('.detail-tiles a, .rich-tiles a, .rich-block figure a');
    if (!a) return;
    e.preventDefault();
    const thumb = a.querySelector('img');
    const cur = thumb ? (thumb.currentSrc || thumb.src) : a.getAttribute('href');
    const cont = a.closest('.detail-tiles, .rich-tiles, .rich-block');
    const anchors = cont ? [...cont.querySelectorAll('a')] : [a];
    tlList = anchors.map((x) => { const im = x.querySelector('img'); return im ? { src: im.currentSrc || im.src, alt: im.alt } : null; }).filter(Boolean);
    let pos = tlList.findIndex((t) => t.src === cur);
    tlBox.classList.add('open');
    tlBox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    showTl(pos < 0 ? 0 : pos);
  });
  if (tlPrev) tlPrev.addEventListener('click', (e) => { e.stopPropagation(); showTl(tlIdx - 1); });
  if (tlNext) tlNext.addEventListener('click', (e) => { e.stopPropagation(); showTl(tlIdx + 1); });
  tlBox.addEventListener('click', closeTl);
  document.addEventListener('keydown', (e) => {
    if (!tlBox.classList.contains('open')) return;
    if (e.key === 'Escape') closeTl();
    else if (e.key === 'ArrowLeft') { e.preventDefault(); showTl(tlIdx - 1); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); showTl(tlIdx + 1); }
  });
}

