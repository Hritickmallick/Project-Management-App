import { renderTaskList } from "./taskList";

export const Column = ({
    boardId,
    column,
}) => {
    return `
    <section
      class="column"
      data-column-id="${column.id}"
      data-board-id="${boardId}"
    >

      <header class="column-header">
        <h3>${column.title}</h3>
      </header>

      <div class="task-list">
        ${renderTaskList(column.tasks)}
      </div>

      <form class="task-form">

        <input
          type="text"
          class="task-input"
          placeholder="Add task"
          required
        />

        <button type="submit">
          Add
        </button>

      </form>

    </section>
  `;
};
