import Form from "@/components/FormComponents/Form";
import style from "./style.module.scss";
import Input from "@/components/FormComponents/Input";
import FormStep from "@/components/FormComponents/FormStepsScreen/FormStep";
import { sumbitForm } from "./submitForm";

const Page = async ({ params }) => {
    const { product_slug } = await params;

    return (
        <div className={style["screen"]}>
            <Form submitAction={sumbitForm} submitButtonTitle="Купити">
                <FormStep>
                    <Input title="egeg" name="rrgrg"/>
                    <Input name="eegrgrg"/>
                </FormStep>
            </Form>
        </div>
    );
};

export default Page;
