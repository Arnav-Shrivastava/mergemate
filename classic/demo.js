import { scoreRepo } from "./score.js";

const repos = [
  {
    name: "friendly/app",
    archived: false,
    replyRate: 0.9,
    mergeRate: 0.8,
    daysSincePush: 2,
  },
  {
    name: "quiet/lib",
    archived: false,
    replyRate: 0.3,
    mergeRate: 0.5,
    daysSincePush: 45,
  },
  {
    name: "brand-new/tool",
    archived: false,
    replyRate: null,
    mergeRate: null,
    daysSincePush: 1,
  },
  {
    name: "old/thing",
    archived: true,
    replyRate: 1,
    mergeRate: 1,
    daysSincePush: 400,
  },
];

const ranked = repos
  .map((repo) => ({ name: repo.name, ...scoreRepo(repo) }))
  .toSorted((a, b) => b.score - a.score);

for (const { name, score, verdict } of ranked) {
  console.log(`${name}: ${score} (${verdict})`);
}
