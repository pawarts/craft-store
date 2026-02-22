import icons from "./icons";

export default function navigationMenuStoreSide (sideNavigationMode) {

  const {
    home,
    home_active,
    statistic,
    statistic_active,
    deliver,
    deliver_active,
    settings,
    settings_active
  } = icons;

    return [
        {
            icon: home,
            icon_active: home_active,
            title: "Головна",
            active_mode: sideNavigationMode,
            activate_mode: "store_main",
            to: "/main_store",
        },
        /* {
            icon: statistic,
            icon_active: statistic_active,
            title: "Статистика",
            active_mode: sideNavigationMode,
            activate_mode: "statistic",
            to: "/statistic",
        }, */
        {
            icon: deliver,
            icon_active: deliver_active,
            title: "Замовлення",
            active_mode: sideNavigationMode,
            activate_mode: "orders",
            to: "/orders",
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
};
