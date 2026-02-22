import icons from "./icons";

export default function navigationMenuUserSide(sideNavigationMode) {
    const {
        home,
        home_active,
        ic_save,
        history_active,
        deliver,
        deliver_active,
        settings,
        settings_active,
    } = icons;
    return [
        {
            icon: home,
            icon_active: home_active,
            title: "Головна",
            active_mode: sideNavigationMode,
            activate_mode: "main",
            to: "/",
        },
        {
            icon: ic_save,
            icon_active: history_active,
            title: "Збережене",
            active_mode: sideNavigationMode,
            activate_mode: "ic_save",
            to: "/history",
        },
        {
            icon: deliver,
            icon_active: deliver_active,
            title: "Замовлення",
            active_mode: sideNavigationMode,
            activate_mode: "orders",
            to: "/user/orders",
        },
        {
            icon: settings,
            icon_active: settings_active,
            title: "Налаштування",
            active_mode: sideNavigationMode,
            activate_mode: "settings",
            to: "/settings",
        },
    ];
}
