import type { GithubIssue } from '../../github/github-client.interface';
import { WEIGHTS } from '../weights';
import type { SignalResult } from './signal-result.interface';

/**
 * Signal: Up-for-grabs label
 *
 * The "up-for-grabs" label marks an issue a maintainer has explicitly
 * handed to the community. Those are unblocked by definition, so they get
 * a small bonus (negative penalty) rather than a penalty.
 */
export function assessUpForGrabsSignal(issue: GithubIssue): SignalResult {
  const matched = issue.labels.filter(
    (label) => label.toLowerCase() === 'up-for-grabs',
  );

  if (matched.length === 0) {
    return { penalty: 0, reasons: [] };
  }

  return {
    penalty: WEIGHTS.upForGrabsBonus,
    reasons: [
      {
        code: 'UP_FOR_GRABS',
        severity: 'positive',
        params: { delta: -WEIGHTS.upForGrabsBonus, labels: matched },
      },
    ],
  };
}
