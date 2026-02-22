import Form from "@/components/FormComponents/Form";
import { SignOut } from "./action";
import FormStep from "@/components/FormComponents/FormStepsScreen/FormStep";

import style from "./style.module.scss";

const Page = () => {
    return (
        <div className={style.container}>
            <Form submitAction={SignOut} submitButtonTitle="Вийти" />
        </div>
    );
};

export default Page;
