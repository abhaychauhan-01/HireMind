import { SignIn } from "@clerk/nextjs";

export const metadata = {
  title: "Sign In",
};

export default function SignInPage() {
  return (
    <div className="w-full max-w-md rounded-[2rem] border border-white/10 bg-card/75 p-3 shadow-2xl shadow-black/20 backdrop-blur-sm">
      <SignIn
        routing="path"
        path="/auth/sign-in"
        signUpUrl="/auth/sign-up"
        fallbackRedirectUrl="/"
        appearance={{
          elements: {
            rootBox: "w-full",
            card: "w-full rounded-[1.5rem] border border-white/10 bg-transparent shadow-none",
          },
        }}
      />
    </div>
  );
}
