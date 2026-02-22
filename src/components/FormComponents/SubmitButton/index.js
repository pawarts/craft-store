
import style from "./style.module.scss";

const SumbitButton = (props) => {
    const { title } = props;

    return (
        <button
            className={style["submit-button"]}
            type="submit">
            {title || "title undefined"}
        </button>
    );
};

export default SumbitButton;
