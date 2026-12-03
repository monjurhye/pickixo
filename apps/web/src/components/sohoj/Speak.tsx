'use client';

/**
 * Reads text aloud with the browser's own Bangla voice (Web Speech API).
 * Recorded narration packs come later; this keeps every 🔊 working now.
 * Highlights the element with id `target` while it reads.
 */
export function speak(text: string, target?: string) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window) || !text) return;
  window.speechSynthesis.cancel();
  document.querySelectorAll('.sp-reading').forEach((el) => el.classList.remove('sp-reading'));
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'bn-BD';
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
