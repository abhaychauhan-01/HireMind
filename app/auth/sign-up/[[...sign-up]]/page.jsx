import { SignUp } from "@clerk/nextjs";

export const metadata = {
  title: "Sign Up",
};

export default function SignUpPage() {
  return (
    <div className="w-full max-w-md rounded-[2rem] border border-white/10 bg-card/75 p-3 shadow-2xl shadow-black/20 backdrop-blur-sm">
      <SignUp
        routing="path"
        path="/auth/sign-up"
        signInUrl="/auth/sign-in"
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
