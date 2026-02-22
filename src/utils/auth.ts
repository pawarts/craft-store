import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";

import LoginServerAction from "@/server-action/auth/login";

export const { handlers, signIn, signOut, auth } = NextAuth({
    providers: [
        Credentials({
            credentials: {
                username: {},
                password: { type: "password" },
            },
            authorize: async (credentials) => {
                try {
                    const { username, password } = credentials || {};
                    const user = await LoginServerAction({
                        username,
                        password,
                    });

                    if (!user) return null;
                    return {
                        id: user.id,
                        name: user.username,
                    };
                } catch (error) {
                    console.error("Error in authorize function:", error);
                    return null;
                }
            },
        }),
    ],
    session: {
        strategy: "jwt",
    },
    callbacks: {
        jwt({ token, user }) {
            if (user) {
                // User is available during sign-in
                token.id = user.id;
                token.username = user.name;
            }
            return token;
        },
        session({ session, token }) {
            session.user.id = token.id as string;
            session.user.name = token.name as string;
            return session;
        },
    },
});
