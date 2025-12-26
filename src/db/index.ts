import { drizzle } from "drizzle-orm/libsql";
import { env } from "@/env";
import * as authSchema from "./schema/auth";

export const db = drizzle({
    connection: {
        url: env.TURSO_DATABASE_URL,
        authToken: env.TURSO_AUTH_TOKEN,
    },
    // this is needed for the relation api to work
    // better auth uses the relations api
    // so added here, we do not use relations api in
    // the rest of the codebase
    schema: {
        ...authSchema,
    },
});
