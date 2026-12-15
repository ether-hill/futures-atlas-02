import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { ADMIN_HOME, safeNext } from "@/lib/admin-session";
import { ogFor } from "@/lib/og";

type Search = Promise<{ next?: string; error?: string }>;

/**
 * A private link shared outside still gets unfurled, and what the unfurler
 * sees is this form. So the form carries the Open Graph card of the page the
 * link leads to, where that page has one, and the site default otherwise.
 */
export async function generateMetadata({ searchParams }: { searchParams: Search }): Promise<Metadata> {
  const { next } = await searchParams;
  const card = ogFor(safeNext(next ?? ADMIN_HOME).split("?")[0]);
  return {
    title: "Sign in. Futures Atlas",
    robots: { index: false, follow: false },
    ...(card && {
      openGraph: { title: card.title, description: card.description, images: [{ url: card.image, width: 1200, height: 630 }] },
      twitter: { card: "summary_large_image", title: card.title, description: card.description, images: [card.image] },
    }),
  };
}

const fieldCls =
  "w-full rounded-[3px] border border-ink/25 bg-surface px-4 py-3 text-[13px] leading-[1.5] text-ink placeholder:text-faint focus:border-accent";
const labelCls = "font-mono text-[10.5px] uppercase tracking-[0.14em] text-graphite";

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Search;
}) {
  const { next, error } = await searchParams;
  const target = safeNext(next ?? ADMIN_HOME);

  return (
    <section className="flex min-h-[70svh] items-center py-[clamp(48px,8vw,110px)]">
      <Container>
        <form
          method="POST"
          action="/api/admin/login"
          className="mx-auto flex w-full max-w-[440px] flex-col gap-5 border border-ink bg-panel p-[clamp(28px,4vw,44px)]"
        >
          <div>
            <p className="eyebrow mb-4">Editors</p>
            <p className="text-[clamp(20px,2.4vw,28px)] font-extrabold leading-tight text-ink">
              This page is private
            </p>
            <p className="mt-2 text-[12px] leading-[1.6] text-graphite">
              Sign in with your editor password to see it. Your password is who
              you are, so there is no username to enter.
            </p>
          </div>

          <input type="hidden" name="next" value={target} />

          <label className="flex flex-col gap-1.5">
            <span className={labelCls}>Password</span>
            <input
              type="password"
              name="password"
              required
              autoFocus
              autoComplete="current-password"
              className={fieldCls}
            />
          </label>

          {error && (
            <p
              role="alert"
              className="text-[12px] leading-[1.6] text-accent-deep"
            >
              Incorrect password.
            </p>
          )}

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2.5 self-start rounded-[2px] bg-accent px-7 py-3.5 font-mono text-[12.5px] uppercase tracking-[0.1em] text-paper transition-colors hover:bg-accent-press"
          >
            Sign in <span className="text-[14px]">→</span>
          </button>
        </form>
      </Container>
    </section>
  );
}
