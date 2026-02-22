import style from "./style.module.scss";

const InputLabel = (props) => {
    const { title, name } = props;
    return (
        <label className={style["form-input-title"]} htmlFor={name}>
            {title || "Title undefined"}
        </label>
    );
};

export default InputLabel;
