import { store } from "./state/store";
import {
  saveState,
  loadState,
} from "./state/persistence";
import { addBoard } from "./state/actions";
import { renderBoards } from "./components/boardList";
import { qs } from "./utils/dom";
import { addTask } from "./state/actions";

const initializeApp = () => {
  const savedState = loadState();

  if (savedState) {
    store.setState(savedState);
  }

  render();

  setupEventListeners();

  store.subscribe((state) => {
    // console.log(state);
    saveState(state);
    render();
  });
};

const render = () => {
  const state = store.getState();

  renderBoards(state.boards);
};

const setupEventListeners = () => {
  const boardForm = qs("#board-form");

  boardForm.addEventListener(
    "submit",
    handleBoardSubmit
  );

  document.addEventListener(
    "submit",
    handleTaskSubmit
  );
};

const handleBoardSubmit = (event) => {
  event.preventDefault();

  const input = qs("#board-title");

  const title = input.value.trim();

  if (!title) {
    return;
  }

  addBoard(title);

  input.value = "";
};

const handleTaskSubmit = (event) => {
  console.log(event.target);  
  if (
    !event.target.classList.contains(
      "task-form"
    )
  ) {
    return;
  }

  event.preventDefault();

  const form = event.target;

  const input =
    form.querySelector(".task-input");

  const title = input.value.trim();

  if (!title) {
    return;
  }

  const columnElement =
    form.closest(".column");

  const boardId =
    columnElement.dataset.boardId;

  const columnId =
    columnElement.dataset.columnId;

  addTask({
    boardId,
    columnId,
    title,
  });

  input.value = "";
};

initializeApp();
