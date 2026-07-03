import { Suspense } from "react";
import { HeroBackground } from "@/components/HeroBackground";
import { signIn } from "@/lib/auth";

type SearchParams = Promise<{ callbackUrl?: string | string[] }>;

function safeRedirectTo(callbackUrl: string | string[] | undefined) {
  const value = Array.isArray(callbackUrl) ? callbackUrl[0] : callbackUrl;
  if (!value || !value.startsWith("/") || value.startsWith("//")) return "/";

  try {
    const parsed = new URL(value, "http://localhost");
    if (parsed.origin !== "http://localhost") return "/";
    return `${parsed.pathname}${parsed.search}${parsed.hash}`;
  } catch {
    return "/";
  }
}

async function SignInContent({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const { callbackUrl } = await searchParams;
  const redirectTo = safeRedirectTo(callbackUrl);

  return (
    <div className="jf-home">
      <section className="jf-hero">
        <HeroBackground />
        <div className="jf-hero-content">
          <div className="jf-hero-big">
            SIGN
            <br />
            <span className="jf-yr">IN</span>
          </div>
          <p className="jf-hero-tagline">
            Use your @pdsb.net Google account.
          </p>
          <form
            className="jf-hero-actions"
            action={async () => {
              "use server";
              await signIn("google", { redirectTo });
            }}
          >
            <button type="submit" className="jf-btn-white">
              Continue with Google →
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}

export default function SignInPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-2xl px-4 py-16 text-sm text-zinc-500">
          Loading...
        </div>
      }
    >
      <SignInContent searchParams={searchParams} />
    </Suspense>
  );
}
