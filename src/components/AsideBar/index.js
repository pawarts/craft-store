import style from "./style.module.scss";

import UserInfo from "../UserInfo";
import Navigation from "./components/Navigation";
import Footer from "./components/Footer";

const AsideBar = (props) => {
    return (
        <aside className={style["aside-bar"]}>
            <UserInfo />
            <Navigation />
            <Footer />
        </aside>
    );
};

export default AsideBar;
