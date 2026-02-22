"use client";

import React, { useEffect } from "react";
import style from "./style.module.scss";

const FormStepScreen = (props) => {
    const { children, setScreenCount } = props;

    const screen_count = React.Children.count(children) || 1;

    
    useEffect(() => {
        setScreenCount(screen_count);
    }, [screen_count]);

    return <div className={style["step-screen"]}>{children}</div>;
};

export default FormStepScreen;
