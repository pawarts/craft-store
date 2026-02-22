import PageTitle from "@/components/PageTitle";

import style from "./style.module.scss";
import BottomText from "@/components/Auth/BottomText";

const Layout = ({ children }) => {
    return (
        <div className={style["auth-screen"]}>
            <p></p>
            <PageTitle />
            {children}
            <BottomText />
        </div>
    );
};

export default Layout;
