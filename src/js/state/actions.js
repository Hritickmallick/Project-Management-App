import { store } from "./store";
import { generateId } from "../utils/uuid";

export const addBoard = (title) => {
    const currentState = store.getState();

    const newBoard = {
        id: generateId(),
        title,

        columns: [
            {
                id: generateId(),
                title: "Todo",
                tasks: [],
            },

            {
                id: generateId(),
                title: "In Progress",
                tasks: [],
            },

            {
                id: generateId(),
                title: "Done",
                tasks: [],
            },
        ],

        createdAt: Date.now(),
    };

    console.log(newBoard);
    console.log(currentState);

    store.setState({
        ...currentState,

        boards: [
            ...currentState.boards,
            newBoard,
        ],
    });
};

export const addTask = ({
    boardId,
    columnId,
    title,
}) => {
    const currentState = store.getState();

    const updatedBoards = currentState.boards.map(
        (board) => {
            if (board.id !== boardId) {
                return board;
            }

            return {
                ...board,

                columns: board.columns.map((column) => {
                    if (column.id !== columnId) {
                        return column;
                    }

                    return {
                        ...column,

                        tasks: [
                            ...column.tasks,

                            {
                                id: generateId(),
                                title,
                                completed: false,
                                createdAt: Date.now(),
                            },
                        ],
                    };
                }),
            };
        }
    );

    store.setState({
        ...currentState,
        boards: updatedBoards,
    });
};
