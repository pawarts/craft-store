import SmallButton from "@/components/Buttons/SmallButton";
import style from "./style.module.scss";

const Footer = (props) => {
    const { slug } = props;

    return (
        <div className={style["footer"]}>
            <SmallButton
                action={() => console.log("Add to Cart clicked")}
                href={`/buy/${slug}/`}
                title="Купити"
            />
        </div>
    );
};

export default Footer;
