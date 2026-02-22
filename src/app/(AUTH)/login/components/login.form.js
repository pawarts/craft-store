"use client";

import Input from "@/components/FormComponents/Input";
import { Submit } from "./action";
import Form from "@/components/FormComponents/Form";
import FormStep from "@/components/FormComponents/FormStepsScreen/FormStep";
const LoginForm = (props) => {
    return (
        <Form
            submitAction={Submit}
            submitButtonTitle="Увійти"
            /* onSubmit={sendFormData} */
        >
            <FormStep>
                <Input name="username" title="Логін" />
                <Input name="password" title="Пароль" type="password" />
            </FormStep>
        </Form>
    );
};

export default LoginForm;
