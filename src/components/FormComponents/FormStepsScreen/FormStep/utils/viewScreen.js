"use client";

export const useViewScreen = (first, step) => {

    if (!first) return null;

    return {
        marginLeft: `calc(${-step} * var(--form-step-screen-width))`,
    };
};
