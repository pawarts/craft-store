import InputLabel from "../InputLabel";
import style from "./style.module.scss";

const TextArea = (props) => {
    const { title, name } = props;

    return (
        <div>
            <InputLabel title={title} name={name} />
            <textarea
                className={style["textarea"]}
                id={name}
                name={name}></textarea>
        </div>
    );
};

export default TextArea;
