import { type Controller } from "./controllers.ts";
import {
  type Direction,
  type Position,
  type SessionState,
} from "../core/mod.ts";

export function moveToClickedTile(
  session: SessionState,
  clickedPosition: Position,
): Direction | undefined {
  const playerPos = session.puzzle.player;
  for (const direction of ["up", "down", "left", "right"] as Direction[]) {
    const nextPos = {
      x: playerPos.x +
        (direction === "left" ? -1 : direction === "right" ? 1 : 0),
      y: playerPos.y + (direction === "up" ? -1 : direction === "down" ? 1 : 0),
    };
    if (nextPos.x === clickedPosition.x && nextPos.y === clickedPosition.y) {
      return direction;
    }
  }
  return undefined;
  // Implementation for moving to the clicked tile
}

export const clickToMove: Controller = {
  label: "Click a Neighboring Tile",
  attach(session, board) {
    const stop = board.onTileClick((clickedPosition) => {
      const direction = moveToClickedTile(
        session.getState(),
        clickedPosition,
      );

      if (direction) {
        session.dispatch({ kind: "move", direction });
      }
    });
    // Implementation for click-to-move controller
    return stop;
  },
};
