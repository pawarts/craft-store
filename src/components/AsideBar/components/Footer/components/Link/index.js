import Link from "next/link";
import style from "./style.module.scss";
import bl_style from "../button_link.module.scss";

const FooterLink = (props) => {
    const { href, title } = props;

    return (
        <Link className={bl_style["button-link"]} href={href}>
            {title}
        </Link>
    );
};

export default FooterLink;
