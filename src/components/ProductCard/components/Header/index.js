import Link from "next/link";
import Avatar from "@/components/Avatar";

import style from "./style.module.scss";

const Header = ({ store_logo, store_name, slug }) => {
    return (
        <Link href={`store/${slug}`} className={style["header"]}>
            <Avatar image={store_logo} alt={store_name} size={30} />
            <p className={style["store-name"]}>{store_name}</p>
        </Link>
    );
};

export default Header;
