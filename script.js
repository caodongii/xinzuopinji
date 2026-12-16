const dialog = document.querySelector('#preview-dialog');
const title = document.querySelector('#preview-title');
const previewCopy = document.querySelector('#preview-copy');

const emailLink = document.querySelector('#email-link');
const emailToast = document.querySelector('#email-toast');
let emailToastTimer;
const showEmailToast = (message) => {
  window.clearTimeout(emailToastTimer);
  emailToast.textContent = message;
  emailToast.hidden = false;
  emailToastTimer = window.setTimeout(() => { emailToast.hidden = true; }, 3000);
};

const copyTextFallback = (value) => {
  const field = document.createElement('textarea');
  field.value = value;
  field.style.cssText = 'position:fixed;opacity:0;pointer-events:none';
  document.body.appendChild(field);
  try {
    field.select();
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    field.remove();
  }
};

const copyText = async (value) => {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(value);
      return true;
    }
  } catch {}
  return copyTextFallback(value);
};

emailLink.addEventListener('click', () => {
  const email = emailLink.getAttribute('href').slice('mailto:'.length);
  copyText(email).then((copied) => showEmailToast(copied ? '邮箱已复制成功' : '复制失败，请手动复制邮箱地址'));
});

const wechatContact = document.querySelector('#wechat-contact');
const wechatButton = document.querySelector('#wechat-button');
const wechatCopy = document.querySelector('#wechat-copy');
const wechatCard = document.querySelector('#wechat-card');
let wechatPinned = false;
const setWechatOpen = (open) => {
  wechatContact.classList.toggle('is-open', open);
  wechatButton.setAttribute('aria-expanded', String(open));
  wechatCard.setAttribute('aria-hidden', String(!open));
};
wechatContact.addEventListener('pointerenter', (event) => {
  if (event.pointerType === 'mouse') setWechatOpen(true);
});
wechatContact.addEventListener('pointerleave', () => {
  if (!wechatPinned) setWechatOpen(false);
});
wechatContact.addEventListener('focusin', () => setWechatOpen(true));
wechatContact.addEventListener('focusout', (event) => {
  if (!wechatPinned && !wechatContact.contains(event.relatedTarget)) setWechatOpen(false);
});
const copyWechatPhone = () => {
  wechatPinned = true;
  setWechatOpen(true);
  const phone = wechatButton.dataset.phone;
  if (!phone) return;
  copyText(phone).then((copied) => showEmailToast(copied ? '手机号已复制成功' : '复制失败，请手动复制手机号'));
};
wechatButton.addEventListener('click', copyWechatPhone);
wechatCopy.addEventListener('click', copyWechatPhone);
document.addEventListener('pointerdown', (event) => {
  if (!wechatContact.contains(event.target)) {
    wechatPinned = false;
    setWechatOpen(false);
  }
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    wechatPinned = false;
    setWechatOpen(false);
  }
});

const catHead = document.querySelector('#cat-head-hotspot');
const catSpeech = document.querySelector('#cat-speech');
const catSpeechText = document.querySelector('#cat-speech-text');
const catMessages = [
  '喵',
  '哈喽，我叫淦淦👋',
  '想我啦～',
  '想我就多摸摸我',
  '咕 —— 噜 —— 咕 —— 噜',
  '噜…… 噜…… 噜……',
  '呜呜噜噜',
  '咕隆隆',
];
const catResetAfter = 210000;
let catMessageIndex = -1;
let lastPetAt = 0;

const showNextCatMessage = () => {
  const now = Date.now();
  catMessageIndex = catMessageIndex < 0 || now - lastPetAt >= catResetAfter
    ? 0
    : Math.min(catMessageIndex + 1, catMessages.length - 1);
  lastPetAt = now;
  catSpeechText.textContent = catMessages[catMessageIndex];
  catSpeech.classList.add('is-visible');
  catSpeech.setAttribute('aria-hidden', 'false');
};
const hideCatMessage = () => {
  catSpeech.classList.remove('is-visible');
  catSpeech.setAttribute('aria-hidden', 'true');
};

catHead.addEventListener('pointerenter', (event) => {
  if (event.pointerType === 'mouse' || event.pointerType === 'pen') showNextCatMessage();
});
catHead.addEventListener('pointerleave', (event) => {
  if (event.pointerType !== 'touch') hideCatMessage();
});
catHead.addEventListener('click', (event) => {
  if (event.detail === 0 || !window.matchMedia('(hover:hover) and (pointer:fine)').matches) showNextCatMessage();
});
document.addEventListener('pointerdown', (event) => {
  if (!catHead.contains(event.target)) hideCatMessage();
});

const heroTitle = document.querySelector('#hero-title');
const typeLine = heroTitle.querySelector('[data-type]');
const titlePhrases = ['丁佳伟', '用户体验设计', '宠物爱好者', '爱音乐和科幻电影', '享受雨天'];
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const welcomeCue = document.querySelector('.hero-welcome');
let welcomeReady = false;
let welcomeShown = false;
const updateWelcomeCue = () => {
  if (!welcomeReady) return;
  if (!welcomeShown && window.scrollY <= 40) {
    welcomeShown = true;
    welcomeCue.classList.add('is-in');
    welcomeCue.classList.remove('is-out');
  } else if (welcomeShown && window.scrollY > 160) {
    welcomeShown = false;
    welcomeCue.classList.remove('is-in');
    welcomeCue.classList.add('is-out');
  }
};
window.setTimeout(() => {
  welcomeReady = true;
  updateWelcomeCue();
}, 1000);
window.addEventListener('scroll', updateWelcomeCue, { passive: true });
let typingTimer;
let phraseIndex = 0;

const showStaticTitle = () => {
  window.clearTimeout(typingTimer);
  typeLine.textContent = titlePhrases[0];
  typeLine.classList.remove('is-current');
  heroTitle.setAttribute('aria-label', titlePhrases[0]);
  heroTitle.classList.add('is-ready');
  heroTitle.classList.remove('is-typing', 'is-long');
};

const typePhrase = () => {
  const characters = Array.from(titlePhrases[phraseIndex]);
  let count = 0;
  typeLine.textContent = '';
  typeLine.classList.add('is-current');
  heroTitle.classList.add('is-ready', 'is-typing');
  heroTitle.classList.toggle('is-long', characters.length > 6);
  heroTitle.setAttribute('aria-label', titlePhrases[phraseIndex]);

  const erase = () => {
    typeLine.textContent = characters.slice(0, --count).join('');
    if (count > 0) typingTimer = window.setTimeout(erase, 70);
    else {
      phraseIndex = (phraseIndex + 1) % titlePhrases.length;
      typingTimer = window.setTimeout(typePhrase, 360);
    }
  };

  const type = () => {
    typeLine.textContent = characters.slice(0, ++count).join('');
    if (count < characters.length) typingTimer = window.setTimeout(type, 140);
    else typingTimer = window.setTimeout(erase, 2200);
  };
  type();
};

const startTyping = () => {
  window.clearTimeout(typingTimer);
  phraseIndex = 0;
  typeLine.textContent = '';
  heroTitle.classList.add('is-ready', 'is-typing');
  typingTimer = window.setTimeout(typePhrase, 350);
};

if (motionPreference.matches) showStaticTitle();
else startTyping();
motionPreference.addEventListener('change', (event) => {
  if (event.matches) showStaticTitle();
  else startTyping();
});

document.querySelector('#footer-wechat').addEventListener('click', () => {
  copyText(wechatButton.dataset.phone).then((copied) => showEmailToast(copied ? '微信手机号已复制成功' : '复制失败，请手动复制 13469531062'));
});
document.querySelector('#music-shortcut').addEventListener('click', () => {
  title.textContent = '音乐';
  previewCopy.textContent = '背景音乐待补充。';
  dialog.showModal();
});
document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) {
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  }
});
dialog.addEventListener('close', () => {
  document.querySelectorAll('.site-nav [aria-expanded="true"]').forEach((button) => button.setAttribute('aria-expanded', 'false'));
});
