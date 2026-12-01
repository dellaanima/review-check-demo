// diff에서 사람이 직접 읽을 곳만 골라 알려 준다.
// 사용법: node scripts/review-check.mjs <기준 커밋> <대상 커밋> <요청 범위 파일,...>
//
// review-rules.json은 규칙의 배열이다. 규칙 하나는 이렇게 쓴다.
//   question     걸렸을 때 리뷰어에게 보여 줄 말
//   paths        이 경로로 시작하는 파일이 바뀌면 걸린다
//   code         새로 들어간 줄에 이 글자가 있으면 걸린다
//   existingOnly true면, 원래 있던 줄을 고치거나 지운 곳만 걸린다 (새로 더한 곳은 넘어간다)
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const [base, head, scopeArg = ""] = process.argv.slice(2);
const scope = scopeArg.split(",").filter(Boolean);
const rules = JSON.parse(readFileSync("review-rules.json", "utf8"));
const diff = execFileSync("git", ["diff", "--unified=0", base, head], { encoding: "utf8" });

const hits = [];
let file, hunk;
for (const text of diff.split("\n")) {
  if (text.startsWith("--- a/")) { file = text.slice(6); continue; }
  if (text.startsWith("+++ b/")) { file = text.slice(6); continue; }
  const m = text.match(/^@@ -\d+(?:,(\d+))? \+(\d+)(?:,(\d+))?/);
  if (m) {
    const removed = Number(m[1] ?? 1), start = Number(m[2]), added = Number(m[3] ?? 1);
    const where = added ? `${file}:${start}-${start + added - 1}` : `${file}:${start} (지운 줄)`;
    hunk = { where, why: new Set(), removed };
    if (scope.length && !scope.includes(file)) hunk.why.add("요청 범위 밖 파일");
    for (const r of rules) {
      if (r.existingOnly && !removed) continue;
      if (r.paths?.some((p) => file.startsWith(p))) hunk.why.add(r.question);
    }
    hits.push(hunk);
    continue;
  }
  if (!hunk || !text.startsWith("+") || text.startsWith("+++")) continue;
  for (const r of rules) {
    if (r.existingOnly && !hunk.removed) continue;
    if (r.code?.some((c) => text.includes(c))) hunk.why.add(r.question);
  }
}
const flagged = hits.filter((h) => h.why.size > 0);
console.log(`바뀐 곳 ${hits.length}군데 가운데 사람이 읽을 곳 ${flagged.length}군데`);
for (const h of flagged) console.log(`- ${h.where}: ${[...h.why].join(", ")}`);
