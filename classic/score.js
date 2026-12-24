const DAY = 24 * 60 * 60 * 1000;

export function daysSince(dateText, now = Date.now()) {
  return Math.floor((now - new Date(dateText).getTime()) / DAY);
}

// Share of items that pass a test, from 0 to 1. null means "no data".
export function share(items, test) {
  if (items.length === 0) return null;
  return items.filter(test).length / items.length;
}

export function activityPoints(days) {
  if (days <= 7) return 20;
  if (days <= 30) return 14;
  if (days <= 90) return 8;
  return 0;
}

export function scoreRepo({ archived, replyRate, mergeRate, daysSincePush }) {
  if (archived) return { score: 0, verdict: "Archived" };

  // No data gets half marks: we can't praise it or blame it.
  const reply = (replyRate ?? 0.5) * 40;
  const merge = (mergeRate ?? 0.5) * 40;
  const score = Math.round(reply + merge + activityPoints(daysSincePush));

  let verdict = "Risky";
  if (score >= 70) verdict = "Healthy";
  else if (score >= 40) verdict = "Mixed";

  return { score, verdict };
}

// Turn three raw GitHub answers into one summary.
export function summarise(repo, issues, pulls, now = Date.now()) {
  const oldIssues = issues
    .filter((issue) => !issue.pull_request)
    .filter((issue) => daysSince(issue.created_at, now) >= 7);

  const facts = {
    archived: repo.archived,
    replyRate: share(oldIssues, (issue) => issue.comments > 0),
    mergeRate: share(pulls, (pull) => pull.merged_at !== null),
    daysSincePush: daysSince(repo.pushed_at, now),
  };

  return { ...facts, ...scoreRepo(facts) };
}
