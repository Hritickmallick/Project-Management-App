let state = {
    boards: [],
};

const listeners = [];

export const store = {
    getState() {
        return structuredClone(state);
    },

    subscribe(callback) {
        // console.log(`Subscribing a new listener}`);
        listeners.push(callback);

        // console.log(listeners);

        return () => {
            const index = listeners.indexOf(callback);

            if (index > -1) {
                listeners.splice(index, 1);
            }
        };
    },

    setState(newState) {
        state = newState;
        // console.log(listeners);

        listeners.forEach((listener) => {
            listener(this.getState());
        });
    },
};
