import { getSession } from "@/actions/auth";
import { connection } from "next/server";

export default async function NotWorkingPage() {
    await connection();
    // i think enabling cacheComponents is the issue
    // happens with betterauth getSession
    const _session = await getSession();
    return (
        <div>
            <h1>Not Working</h1>
        </div>
    );
}