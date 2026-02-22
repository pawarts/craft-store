import guest_buttons from "./buttons/navigation_menu_guest_side"
import user_buttons from "./buttons/navigation_menu_user_side"
import store_buttons from "./buttons/navigation_menu_store_side"

const aside_navigation_config = {
    guest: {
        buttons: guest_buttons(),
        footer: {
            href: "/login",
            title: "Увійти"
        }
    },
    user: {
        buttons: user_buttons(),
        footer: {
            href: "/create_store",
            title: "Створити магазин"
        }
    },
    store: {
        buttons: store_buttons(),
        footer: {}
    }
}

export default aside_navigation_config;