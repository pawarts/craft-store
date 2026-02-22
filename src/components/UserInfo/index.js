import style from "./style.module.scss";

import Avatar from "../Avatar";

const Header = () => {
    const data = {
        avatar: "https://f003.backblazeb2.com/file/CraftStoreImage/images/user/1758034733171.webp",
        login: "John Doe",
        slug: "john_doe",
    };

    return (
        <div className={style["header"]}>
            <Avatar image={data.avatar} alt={data.login} />
            <div className={style["user-info"]}>
                <h5 className={style["login"]}>{data.login}</h5>
                <h6 className={style["slug"]}>@{data.slug}</h6>
            </div>
        </div>
    );
};

export default Header;
