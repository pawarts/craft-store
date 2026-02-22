"use client";

import FormStepScreen from "../FormStepsScreen";

import React, { useState, createContext, useContext } from "react";
import StepButton from "../StepButton";

import style from "./style.module.scss";

const FormStepContext = createContext();
export const useFormStepContext = () => useContext(FormStepContext);

const Form = (props) => {
    const { children, submitAction, submitButtonTitle } = props;

    const [step, setStep] = useState(0);
    const [screenCount, setScreenCount] = useState(0);

    return (
        <FormStepContext.Provider value={step}>
            <form
                /* onSubmit={(event) => {
                    event.preventDefault();
                    const formData = new FormData(event.target);
                    const data = Object.fromEntries(formData);

                    return submitAction ? submitAction(data): console.warn("have not submit function");
                }} */
                action={submitAction ? submitAction : undefined}
                className={style["form-wrapper"]}>
                <FormStepScreen setScreenCount={setScreenCount}>
                    {children}
                </FormStepScreen>
                <StepButton
                    step={step}
                    setStep={setStep}
                    screenCount={screenCount}
                    submitButtonTitle={submitButtonTitle}
                />
            </form>
        </FormStepContext.Provider>
    );
};

export default Form;
