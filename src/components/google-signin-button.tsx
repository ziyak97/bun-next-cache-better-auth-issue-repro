"use client";

import { useState } from "react";
import { authClient } from "@/lib/auth-client";

export const GoogleSignInButton: React.FC = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSignIn = async () => {
        try {
            setIsLoading(true);
            setError(null);

            await authClient.signIn.social({
                provider: "google",
            });

        } catch (err) {
            console.error("Failed to sign in with Google:", err);
            setError("Failed to sign in. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div>
            <button
                type="button"
                onClick={handleSignIn}
                disabled={isLoading}
                className="w-full border border-accent bg-brand py-6 font-bold text-lg text-text-primary shadow-lg transition-all duration-200 hover:shadow-xl disabled:opacity-50"
            >

                {isLoading ? "Signing in..." : "Enter the Hiive"}
            </button>
            {error && <p className="mt-2 text-red-600 text-sm">{error}</p>}
        </div>
    );
};
