"use server";

import { redirect } from "next/navigation";
import { prisma } from "../../utils/prisma";

const Register = async (data) => {
    const user = {
        username: "mr_andrew",
        password: "FuckWorld!1808",
        first_name: "Андрій",
        last_name: "Рикачевський",
        email: "yurap@mail.com",
        gender: "male",
        phone_number: "+380675050337",
        is_first_login: true,
    };


    console.log(user)

    /* try {
        await prisma.user.create({ data: user });

        return redirect("/");
    } catch (error) {
        console.error(error);
        return { status: false, message: "Oh shit we go here again" };
    } */
};

export default Register;
