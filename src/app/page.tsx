import { OrganizationSwitcher, UserButton } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default async function Home() {
  const { isAuthenticated, redirectToSignIn, orgId } = await auth();

  if (!isAuthenticated) return redirectToSignIn();

  if (!orgId) {
    return redirect("/org-selection");
  }

  return (
    <section className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background">
      <h1 className="text-2xl font-semibold">Welcome to Voice Clone App</h1>
      <div className="flex items-center gap-4">
        <OrganizationSwitcher />
        <UserButton />
      </div>
    </section>
  );
}
