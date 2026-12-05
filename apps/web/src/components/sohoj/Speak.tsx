'use client';

/**
 * Reads text aloud with the device's own Bangla voice (Web Speech API).
 * Highlights the element with id `target` while it reads.
 *
 * Many computers (most Macs and Windows PCs, and iPhones) have no Bangla
 * voice at all. There the button would do nothing, which looks broken, so we
 * say why instead and point to a phone, which usually has one.
 */
const BANGLA = ['bn-bd', 'bn-in', 'bn'];

function banglaVoice(): SpeechSynthesisVoice | null {
  const voices = window.speechSynthesis.getVoices();
  for (const loc of BANGLA) {
    const v = voices.find((x) => x.lang?.replace('_', '-').toLowerCase().startsWith(loc));
    if (v) return v;
  }
  return null;
}

/** getVoices() is often empty until `voiceschanged` fires, so wait briefly. */
function whenVoicesReady(): Promise<void> {
  if (window.speechSynthesis.getVoices().length) return Promise.resolve();
  return new Promise((resolve) => {
    const done = () => { window.speechSynthesis.removeEventListener('voiceschanged', done); resolve(); };
    window.speechSynthesis.addEventListener('voiceschanged', done);
    setTimeout(done, 1200);
  });
}

let noteTimer: ReturnType<typeof setTimeout> | undefined;

function showNoVoiceNote() {
  let el = document.getElementById('sp-novoice');
  if (!el) {
    el = document.createElement('div');
    el.id = 'sp-novoice';
    el.className = 'sp-novoice';
    el.setAttribute('role', 'status');
    document.body.appendChild(el);
  }
  el.innerHTML =
    '<strong>এই ডিভাইসে বাংলা ভয়েস নেই, তাই শোনা যাচ্ছে না।</strong>' +
    '<span>শুনতে চাইলে Android মোবাইলের Chrome-এ এই পেজটি খুলুন।</span>';
  el.classList.add('sp-novoice-show');
  clearTimeout(noteTimer);
  noteTimer = setTimeout(() => el?.classList.remove('sp-novoice-show'), 6000);
}

export async function speak(text: string, target?: string) {
  if (typeof window === 'undefined' || !text) return;
  if (!('speechSynthesis' in window)) { showNoVoiceNote(); return; }
  window.speechSynthesis.cancel();
  document.querySelectorAll('.sp-reading').forEach((el) => el.classList.remove('sp-reading'));
  await whenVoicesReady();
  const voice = banglaVoice();
  if (!voice) { showNoVoiceNote(); return; }
  const u = new SpeechSynthesisUtterance(text);
  u.voice = voice;
  u.lang = voice.lang;
  u.rate = 0.9;
  const el = target ? document.getElementById(target) : null;
  if (el) {
    el.classList.add('sp-reading');
    u.onend = () => el.classList.remove('sp-reading');
  }
  window.speechSynthesis.speak(u);
}

export function Speak({ text, target, label = 'শোনো', className = 'sp-spk' }:
  { text: string; target?: string; label?: string; className?: string }) {
  if (!text) return null;
  return (
    <button type="button" className={className} aria-label={label} title={label}
            onClick={() => speak(text, target)}>
      🔊
    </button>
  );
}

export function ListenAll({ text }: { text: string }) {
  return (
    <button type="button" className="sp-listen" onClick={() => speak(text)}>
      🔊 পুরো অধ্যায় শোনো
    </button>
  );
}
