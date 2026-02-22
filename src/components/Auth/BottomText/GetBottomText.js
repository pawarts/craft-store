
import { page_text } from "@/config/page_text.config.js"

export const getBottomText = (page) => {
    return page_text[page]?.bottom_text || ""
}