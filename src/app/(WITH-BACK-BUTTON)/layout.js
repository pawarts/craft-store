import Link from "next/link";
import style from "./style.module.scss";
import ButtonBack from "@/components/Buttons/ButtonBack";

const Layout = ({ children }) => {
    return (
        <div className={style["screen"]}>
            <ButtonBack />
            <div className={style["content"]}>{children}</div>
        </div>
    );
};

export default Layout;
