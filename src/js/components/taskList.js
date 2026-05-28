import { Task } from "./task";

export const renderTaskList = (tasks) => {
    return tasks
        .map((task) => Task(task))
        .join("");
};
