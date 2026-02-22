"use client"

import style from "./style.module.scss";
import { useRouter } from "next/navigation";

const ButtonBack = (props) => {
    const router = useRouter();

    return (
        <button className={style["button-back"]} onClick={() => router.back()}>
            Повернутись назад
        </button>
    );
};

export default ButtonBack;
