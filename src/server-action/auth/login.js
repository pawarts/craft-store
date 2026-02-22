"use server";

import { prisma } from "@/utils/prisma";

const LoginServerAction = async (data) => {
    const user = await prisma.user.findUnique({ where: data });

    if (!user) return null;

    return {
        id: `${user.id}`,
        username: user.username,
        password: user.password,
    };

    if (user) {
        return { status: true, message: "Вітаю вас в магазині :)" };
    }

    return { status: false, message: "Акаунт не знайдено" };
};

export default LoginServerAction;
