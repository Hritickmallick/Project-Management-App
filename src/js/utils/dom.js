export const qs = (selector) => {
    return document.querySelector(selector);
};

export const createElement = (
    tag,
    className = ""
) => {
    const element = document.createElement(tag);

    if (className) {
        element.className = className;
    }
    return element;
};
