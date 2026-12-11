// node apps/blog/check.mjs  — run before every commit to the blog.
import { loadApps, loadPosts, todayBd } from './lib/rules.mjs';

const apps = await loadApps();
const { posts, errors } = loadPosts(apps);
if (errors.length) {
  console.error(`✗ ${errors.length} problem(s):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
const today = todayBd();
const live = posts.filter((p) => p.published <= today);
console.log(`✓ ${posts.length} post(s) pass; ${live.length} live as of ${today} (Asia/Dhaka)`);
