// Repo rules that must never break again. Run: node tools/check-rules.mjs
// Add a rule here after any mistake worth preventing.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const tracked = execFileSync('git', ['ls-files', '-z'], { encoding: 'utf8' }).split('\0').filter(Boolean);
const deploy = readFileSync('.github/workflows/pages.yml', 'utf8');
const served = deploy.match(/PUBLIC="([^"]+)"/)?.[1].trim().split(/\s+/);
if (!served?.length) { console.error("Can't read the PUBLIC list in pages.yml. Fix: update the pattern in tools/check-rules.mjs."); process.exit(1); }
const isText = (f) => /\.(html|js|mjs|css|json|xml|txt|svg|webmanifest|md)$/.test(f) || f === 'CNAME';
const publicFiles = tracked.filter((f) => served.includes(f.split('/')[0]));
const problems = [];
const eachLine = (f, fn) => readFileSync(f, 'utf8').split('\n').forEach((line, i) => fn(line, i + 1));

// Rule 1: the league's private name never appears on the public site (file names or contents)
const NAME = /feet[-_ ]?pics/i;
const NAME_FIX = 'Fix: say "Fantasy Football" and link to /projects/fantasy-football/ instead.';
for (const f of publicFiles) {
  if (NAME.test(f)) problems.push(`${f}: private league name in a file name. ${NAME_FIX}`);
  if (isText(f)) eachLine(f, (l, n) => { if (NAME.test(l)) problems.push(`${f}:${n}: private league name. ${NAME_FIX}`); });
}

// Rule 2: members' saved data is read and written only in shared/store.js
// Rule 3: no new file may use the Supabase client; these are the ones that already do
const CLIENT_OK = new Set(['shared/store.js', 'shared/auth.js', 'shared/ai.js', 'shared/app-shell.js', 'admin/admin.js', 'contrail/gmail.js']);
const TABLES = /\.from\s*\(\s*['"`](app_records|app_docs)['"`]|\/rest\/v1\/(app_records|app_docs)/;
const CLIENT = /createClient\s*\(|otwAuth\.db|\bauth\.db\b|\bdb\.(from|rpc|auth|storage|channel|functions)\b|supabase\.co\/(rest|auth|storage)/;
for (const f of publicFiles.filter((p) => /\.(js|mjs|html)$/.test(p) && !p.startsWith('shared/vendor/'))) {
  eachLine(f, (l, n) => {
    if (/^\s*(\/\/|\*)/.test(l)) return;
    if (f !== 'shared/store.js' && TABLES.test(l)) problems.push(`${f}:${n}: reads or writes saved data directly. Fix: add a method to shared/store.js and call that.`);
    else if (!CLIENT_OK.has(f) && CLIENT.test(l)) problems.push(`${f}:${n}: uses the Supabase client. Fix: go through shared/store.js, or add the file to CLIENT_OK after a security review.`);
  });
}

if (problems.length) { problems.forEach((p) => console.error(process.env.GITHUB_ACTIONS ? `::error::${p}` : `FAIL  ${p}`)); process.exit(1); }
console.log(`Repo rules pass (${publicFiles.length} public files checked)`);
