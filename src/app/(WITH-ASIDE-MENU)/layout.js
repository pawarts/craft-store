import AsideBar from "@/components/AsideBar";
import style from "./layout-style.module.scss";

const Layout = async ({ children }) => {
    return (
        <div style={{ display: "flex" }}>
            <AsideBar />
            <div className={style["main-content"]}>{children}</div>
        </div>
    );
};

export default Layout;
