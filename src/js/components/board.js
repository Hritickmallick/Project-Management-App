import { Column } from "./column";

export const Board = (board) => {
  return `
    <article class="board-card">

      <header class="board-header">
        <h2>${board.title}</h2>
      </header>

      <div class="columns-wrapper">

        ${board.columns
      .map((column) =>
        Column({
          boardId: board.id,
          column,
        })
      )
      .join("")}

      </div>

    </article>
  `;
};
