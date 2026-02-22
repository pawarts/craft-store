"use client";

import { useState } from "react";
import style from "./style.module.scss";
import InputLabel from "../InputLabel";

const Input = (props) => {
    const { title, name, placeholder, pattern, type } = props;

    const [value, setValue] = useState("");

    const changeInput = (event) => {
        let value = event.target.value;
        return setValue(value);
    };

    return (
        <div className={style["form-input"]}>
            <input
                className={style["input"]}
                id={name}
                name={name}
                type={type || "text"}
                placeholder={placeholder || ""}
                pattern={pattern || null}
                value={value}
                onChange={(event) => changeInput(event)}
            />
            <InputLabel title={title} name={name} />
        </div>
    );
};

export default Input;
