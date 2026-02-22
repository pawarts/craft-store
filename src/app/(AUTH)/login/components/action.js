"use server";

import { redirect } from "next/navigation";

import { signIn } from "@/utils/auth";
import { AuthError } from "next-auth";

const SIGNIN_ERROR_URL = "/error";

export const Submit = async (formData) => {
    try {
        const data = Object.fromEntries(formData.entries());
        await signIn("credentials", { ...data, redirectTo: "/" });
    } catch (error) {
        if (error instanceof AuthError) {
            console.error("Authentication error:", AuthError);
            redirect("/login");
        }
        throw error;
    }
};
