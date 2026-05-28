const STORAGE_KEY = "kanbanflow-state";

export const saveState = (state) => {
    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(state)
    );
};

export const loadState = () => {
    const savedState = localStorage.getItem(STORAGE_KEY);

    return savedState
        ? JSON.parse(savedState)
        : null;
};
