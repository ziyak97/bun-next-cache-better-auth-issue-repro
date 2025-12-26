import { GoogleSignInButton } from "@/components/google-signin-button";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <GoogleSignInButton />
    </div>
  );
}
