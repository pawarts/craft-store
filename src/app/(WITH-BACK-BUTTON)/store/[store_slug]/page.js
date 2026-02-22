import Form from "@/components/FormComponents/Form";
import FormStep from "@/components/FormComponents/FormStepsScreen/FormStep";
import Input from "@/components/FormComponents/Input";

import style from "./style.module.scss";

const Page = async ({ params }) => {
    const { store_slug } = await params;
    return (
        <div className={style["wrapper"]}>
            <Form>
                <FormStep>
                    <Input title="Логін" name="login" />
                    <Input title="Пошта" name="email" />
                </FormStep>
            </Form>
        </div>
    );
};

export default Page;
