import { auth } from "@/utils/auth";
import AsideNavigationButton from "./AsideNavigationButton/index";

import aside_buttons_config from "@/config/AsideNavigation/aside_navigation.config";

const Navigation = async (props) => {
    const session = await auth();

    const buttons = () => {
        if (!session) return aside_buttons_config["guest"].buttons;

        return aside_buttons_config["user"].buttons;
    };

    const button = buttons().map((item, index) => {
        return <AsideNavigationButton key={index} {...item} />;
    });

    return <nav>{button}</nav>;
};

export default Navigation;
