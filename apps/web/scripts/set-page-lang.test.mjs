// node scripts/set-page-lang.test.mjs
import assert from 'node:assert/strict';
import { detectLang, applyLang } from './set-page-lang.mjs';

const page = (main) =>
  `<!DOCTYPE html><html lang="en" class="x"><head>` +
  `<meta property="og:locale" content="en_US"/><title>Pickixo</title></head>` +
  `<body><header>Home Jobs Education Shop</header><main id="main">${main}</main>` +
  `<footer>Terms of service Privacy policy Refund policy</footer></body></html>`;

// A Bangla page: pay-scale style content with a few English words.
const bn = page('<h1>জাতীয় বেতনস্কেল ২০২৬</h1><p>গ্রেড-১০ এর মূল বেতন ৩২,০০০ টাকা থেকে শুরু। PDF</p>');
assert.equal(detectLang(bn), 'bn');
const out = applyLang(bn);
assert.match(out, /<html class="x" lang="bn"|<html lang="bn" class="x"/);
assert.match(out, /content="bn_BD"/);
assert.doesNotMatch(out, /lang="en"/);

// An English page with a Bangla tagline stays English.
const en = page('<h1>Useful software for Bangladesh</h1><p>Android and iOS apps, built with AI.</p><p>এআই দিয়ে তৈরি।</p>');
assert.equal(detectLang(en), 'en');
assert.equal(applyLang(en), en);

// Script contents (RSC payloads full of Latin) do not count.
const withScript = page('<p>প্রাথমিক গণিত অধ্যায়</p><script>self.__next_f.push([1,"aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"])</script>');
assert.equal(detectLang(withScript), 'bn');

console.log('set-page-lang: all checks pass');
