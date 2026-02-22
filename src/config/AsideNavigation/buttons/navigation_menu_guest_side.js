import icons from "./icons";

export default function navigationMenuGuestSide (sideNavigationMode) {
    const { home, home_active } = icons;
    return [
        {
            icon: home,
            icon_active: home_active,
            title: "Головна",
            active_mode: sideNavigationMode,
            activate_mode: "main",
            to: "/",
        },
    ];
};
