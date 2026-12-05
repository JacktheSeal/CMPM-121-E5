import type { Puzzle } from "../core/mod.ts";
import { hasCrate } from "../core/mod.ts";

export function GoalTracker({ puzzle }: { puzzle: Puzzle }) {
  const goals = puzzle.layout.goals;

  return (
    <dl className="goals">
      <dt>Goals</dt>
      <dd>
        {goals.filter((goal) => hasCrate(puzzle, goal)).length} of{" "}
        {goals.length}
      </dd>
    </dl>
  );
}
