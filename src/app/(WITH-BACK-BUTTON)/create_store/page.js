import Form from "@/components/FormComponents/Form";
import style from "./style.module.scss";
import s from "./submit";
import FormStepScreen from "@/components/FormComponents/FormStepsScreen";
import FormStep from "@/components/FormComponents/FormStepsScreen/FormStep";
import Input from "@/components/FormComponents/Input";
import TextArea from "@/components/FormComponents/TextArea";

const Page = (props) => {
    return (
        <div className={style["form"]}>
            <Form submitButtonTitle="Створити" submitAction={s}>
                <FormStep first={true}>
                    <Input title="Назва магазину" name="store_name" />
                    <Input title="Унікальний ідентифікатор" name="store_slug" />
                </FormStep>
                <FormStep>
                    <TextArea title="Опис магазину" name="store_description" />
                </FormStep>
            </Form>
        </div>
    );
};

export default Page;
