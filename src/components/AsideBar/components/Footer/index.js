import style from "./style.module.scss";
import FooterLink from "./components/Link";
import { auth } from "@/utils/auth";

import aside_buttons_config from "@/config/AsideNavigation/aside_navigation.config";

const Footer = async (props) => {
    const session = await auth();

    const footer_content = () => {
        if (!session) return aside_buttons_config["guest"].footer;

        return aside_buttons_config["user"].footer;
    } 

    const {href, title} = footer_content();

    return (
        <div className={style["footer-aside"]}>
            <FooterLink href={href} title={title}/>
        </div>
    );
};

export default Footer;
