"use client";

import SmallButton from "@/components/Buttons/SmallButton";
import style from "./style.module.scss";
import SumbitButton from "../SubmitButton";

const StepButton = (props) => {
    const { step, setStep, screenCount, submitButtonTitle } = props;

    if (screenCount - 1 === step || screenCount === 1)
        return <SumbitButton title={submitButtonTitle} />;

    const previousPage = () => setStep(step - 1);
    const nextPage = () => {
        
        
        
        setStep(step + 1);}

    return (
        <div className={style["button-wrapper"]}>
            <button
                onClick={previousPage}
                type="button"
                className={style["button-previous"]}
                style={{ display: step > 0 ? "block" : "none" }}>
                Назад
            </button>
            <SmallButton action={nextPage} title="Наступна" />
        </div>
    );
};

export default StepButton;
