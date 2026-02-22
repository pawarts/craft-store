import { page_text } from "@/config/page_text.config.js"

export const getPageTitle = (page) => {
    return page_text[page]?.title || ""
}