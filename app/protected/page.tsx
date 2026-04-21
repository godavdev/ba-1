import { SignOutButton } from "./sign-out-button";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "../lib/auth";

const Page = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/login");
  }

  return (
    <div className="flex flex-col justify-center items-center h-screen w-screen gap-4">
      <h1 className="text-2xl font-bold">Protected Page</h1>
      <p>Welcome, {session.user.name || session.user.email}!</p>
      <p className="text-gray-600">Email: {session.user.email}</p>
      <SignOutButton />
    </div>
  );
};

export default Page;