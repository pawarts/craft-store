"use client";

import { useState, useContext, createContext } from "react";

import FormStepScreen from "@/components/FormComponents/FormStepsScreen";
import FormStep from "@/components/FormComponents/FormStepsScreen/FormStep";
import Input from "@/components/FormComponents/Input";

import StepButton from "@/components/FormComponents/StepButton/";

import { sendFormData } from "./signup_action";

import style from "./style.module.scss";
import Form from "@/components/FormComponents/Form";

const FormStepContext = createContext();
export const useFormStepContext = () => useContext(FormStepContext);

const SignupForm = (props) => {
    return (
        <Form submitAction={sendFormData} submitButtonTitle="Зареєструватись">
            <FormStep first={true}>
                <Input title="Логін" name="username" />
                <Input title="Пошта" name="email" />
            </FormStep>
            <FormStep>
                <Input title="Пароль" />
                <Input title="Повторіть пароль" />
            </FormStep>
            <FormStep>
                <Input title="Ім'я" name="name" />
                <Input title="Прізвище" name="surname" />
            </FormStep>
            <FormStep>
                <Input title="Дата народження" name="birthdate" type="date" />
                <Input
                    title="Номер телефону"
                    name="phone"
                    type="tel"
                    placeholder="+380 (__) ___-__-__"
                    pattern="^\\+380 \\(\\d{2}\\) \\d{3}-\\d{2}-\\d{2}$"
                />
            </FormStep>
        </Form>
    );
};

export default SignupForm;

/* 

*/
