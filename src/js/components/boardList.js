import { Board } from "./board";
import { qs } from "../utils/dom";

export const renderBoards = (boards) => {
  const container = qs("#boards-container");

  if (!boards.length) {
    container.innerHTML = `
      <p class="empty-state">
        No boards created yet.
      </p>
    `;

    return;
  }

  container.innerHTML = boards
    .map((board) => Board(board))
    .join("");
};
