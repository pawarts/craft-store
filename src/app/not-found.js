import Link from "next/link";
import style from "./(_main-styles)/not-found.module.scss";

const NotFound = (props) => {
    return (
        <div className={style["not-found"]}>
            <div className={style["not-found__container"]}>
                <p className={style["not-found__container-title"]}>
                    <b>404</b> | Сторінки не знайдено
                </p>
                <Link href="/" className={style["not-found__container-link"]}>
                    Повернутись на головну
                </Link>
            </div>
        </div>
    );
};

export default NotFound;
