"use client";
import { useViewScreen } from "./utils/viewScreen";

import React from "react";

import style from "./style.module.scss";
import { useFormStepContext } from "../../Form";

const FormStep = ({ children, first = false }) => {
    const step = useFormStepContext();

    return (
        <div
            className={style["signup_step"]}
            style={useViewScreen(first, step)}>
            {children}
        </div>
    );
};

export default FormStep;
