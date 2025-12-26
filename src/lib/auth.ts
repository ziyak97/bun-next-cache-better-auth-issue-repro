import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { betterAuth } from "better-auth/minimal";
import {
    username as usernamePlugin,
} from "better-auth/plugins";
import { db } from "@/db";
import * as authSchema from "@/db/schema/auth";
import { env } from "@/env";

export const auth = betterAuth({
    database: drizzleAdapter(db, {
        provider: "sqlite",
        schema: {
            ...authSchema,
        },
    }),
    baseURL: env.BETTER_AUTH_URL,
    secret: env.BETTER_AUTH_SECRET,
    socialProviders: {
        google: {
            prompt: "select_account",
            clientId: env.GOOGLE_CLIENT_ID,
            clientSecret: env.GOOGLE_CLIENT_SECRET,
        },
    },
    session: {
        expiresIn: 60 * 60 * 24 * 120, // 120 days
        updateAge: 60 * 60 * 24, // 24 hours
    },
    advanced: {
        database: {
            generateId: () => crypto.randomUUID(),
        },
    },
    callbacks: {
        afterSignIn: {
            redirect: "/onboarding",
        },
    },
    plugins: [
        usernamePlugin(),
    ],
    experimental: {
        joins: true,
    },
});
