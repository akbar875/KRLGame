const sha256 = /^[a-f0-9]{64}$/;

export function assertDistributionRights(files, approvals) {
  const byFile = new Map();
  for (const approval of approvals) {
    if (byFile.has(approval.file) || !sha256.test(approval.sha256 ?? '') ||
        approval.web !== true || approval.repository !== true || !approval.evidence?.trim()) {
      throw new Error(`Invalid distribution approval: ${approval.file}`);
    }
    byFile.set(approval.file, approval);
  }

  const blocked = files.filter(file => byFile.get(file.file)?.sha256 !== file.sha256);
  if (blocked.length) {
    throw new Error(`Distribution approval missing or stale for ${blocked.length} asset(s): ` +
      blocked.slice(0, 8).map(file => file.file).join(', '));
  }
}
