import { priceFormatter } from "@/utils/PriceFormater/PriceFormater";
import style from "./style.module.scss";


const Price = ({price}) => {

    const formattedPrice = priceFormatter(price);

    return (
        <span className={style["price"]}>{formattedPrice}</span>
    )
}

export default Price;