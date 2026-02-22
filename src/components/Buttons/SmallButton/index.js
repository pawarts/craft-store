import Link from "next/link";
import style from "./style.module.scss";

const SmallButton = (props) => {
    const { action, href, title, type } = props;

    if (href) {
        return (
            <Link href={href} className={style["small-button"]}>
                {title}
            </Link>
        );
    }

    const handleClick = () => {
        if (action && typeof action === "function") {
            return action();
        }

        return null;
    };

    return (
        <button
            className={style["small-button"]}
            onClick={handleClick}
            type={type || "button"}>
            {title}
        </button>
    );
};

export default SmallButton;
