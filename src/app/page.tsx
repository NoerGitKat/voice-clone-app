import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default async function Home() {
  const { isAuthenticated, redirectToSignIn, orgId } = await auth();

  if (!isAuthenticated) return redirectToSignIn();

  if (!orgId) {
    return redirect("/org-selection");
  }

  return (
    <section>
      <h1>Hello</h1>
    </section>
  );
}
