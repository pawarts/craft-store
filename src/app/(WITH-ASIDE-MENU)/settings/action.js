"use server";

import { signOut } from "@/utils/auth";

export const SignOut = async () => {
    await signOut({redirectTo: "/"});
};
