import Link from "next/link";
import Image from "next/image";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { SignInForm } from "./SignInForm";
import { SpreadDemo } from "./SpreadDemo";
import { DemoResultProvider } from "./DemoResultContext";
import { SampleRequestCard } from "./SampleRequestCard";
import { FoodOnlyBadge } from "@/components/FoodOnlyBadge";
import { Logo } from "@/components/Logo";
import { GlazedChickenPlate } from "@/components/GlazedChickenPlate";
import { HandoffScene } from "@/components/HandoffScene";
import { BoardPreview } from "@/components/BoardPreview";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { DemoViewToggle } from "@/components/DemoViewToggle";
import { Node } from "@/components/Node";
import {
  MenuIcon,
  PriceIcon,
  HoursIcon,
  AreaIcon,
  RequestsIcon,
  MicIcon,
  UtensilsIcon,
  ShareIcon,
} from "@/components/ControlIcons";

export default async function LandingPage({
  searchParams,
}: {
  searchParams: Promise<{ code?: string; error?: string }>;
}) {
  const params = await searchParams;

  if (params.code) {
    redirect(`/auth/callback?code=${encodeURIComponent(params.code)}`);
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <DemoResultProvider>
      <main className="mx-auto w-full max-w-[1120px] px-5 py-10 lg:py-12">
        {/* ---------- Top nav ---------- */}
        <nav className="flex items-center justify-between">
          <Logo size={20} />
          <div className="flex items-center gap-5">
            <Link
              href="#how-it-works"
              className="hidden text-sm font-semibold text-ink hover:text-hot sm:inline"
            >
              How it works
            </Link>
            {user ? (
              <Link href="/board" className="btn-secondary px-4 py-2 text-sm">
                Go to your board
              </Link>
            ) : (
              <Link href="#try-it" className="btn-secondary px-4 py-2 text-sm">
                Try the demo
              </Link>
            )}
          </div>
        </nav>

        {/* ---------- Hero ---------- */}
        <div className="mt-6 overflow-hidden rounded-card border border-line2 bg-surface p-6 lg:mt-8 lg:p-8">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-10">
            <div>
              <SectionEyebrow>Creator-owned delivery</SectionEyebrow>

              <h1 className="mt-3 font-display text-5xl font-extrabold leading-[1.04] lg:text-6xl">
                One favorite.
                <br />
                Your price.
                <br />
                <span className="text-hot">Delivered by you.</span>
              </h1>

              <p className="mt-5 max-w-[42ch] text-lg leading-relaxed text-ink/80">
                Turn the restaurant order you always recommend into a
                delivery you run for your own followers. You choose your
                area, your hours, and every request you accept.
              </p>

              <div id="signup" className="mt-6 max-w-[420px]">
                {user ? (
                  <Link href="/board" className="btn-primary w-full">
                    Go to your board
                  </Link>
                ) : (
                  <>
                    <SignInForm />
                    <p className="mt-2 text-xs text-soft">
                      We&rsquo;ll email you a sign-in link. No password
                      needed.
                    </p>
                  </>
                )}
                {params.error && (
                  <p className="mt-3 rounded-input bg-tomato-tint p-3 text-sm text-hot">
                    {params.error}
                  </p>
                )}
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2">
                <div className="inline-flex items-center rounded-full bg-tomato-tint px-3 py-1.5 text-xs font-semibold text-hot">
                  Food only · No drinks or cold items
                </div>
                <div className="inline-flex items-center rounded-full bg-herb/15 px-3 py-1.5 text-xs font-semibold text-herb">
                  Free to build · $12 to activate, share &amp; accept requests
                </div>
              </div>

              <Link
                href="/example"
                className="mt-4 inline-block text-sm font-semibold text-soft hover:text-ink hover:underline"
              >
                See an example →
              </Link>
            </div>

            <div className="relative mx-auto w-full max-w-[480px]">
              <div className="relative h-72 w-full overflow-hidden rounded-card shadow-sm sm:h-[26rem]">
                <Image
                  src="/images/hero-handoff.jpg"
                  alt="A creator handing off a food delivery to a smiling customer at their door"
                  fill
                  priority
                  sizes="(min-width: 1024px) 480px, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3 rounded-input bg-surface/95 p-3 shadow-sm backdrop-blur sm:right-auto sm:max-w-[280px]">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-tomato-tint text-hot">
                  <AreaIcon size={16} />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold">
                    From a creator you follow
                  </p>
                  <p className="truncate text-xs text-soft">
                    Delivering their own favorite nearby
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ---------- Founder provenance ---------- */}
        <div className="mt-8 flex items-center justify-between gap-3 border-y border-line2 py-4 text-sm">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-herb/15 text-herb">
              <MicIcon size={16} />
            </span>
            <span className="text-soft">
              Heard on{" "}
              <span className="font-semibold text-ink">
                The Chip Mahoney Show
              </span>
            </span>
          </div>
          <Link
            href="https://x.com/chipmahoney"
            className="shrink-0 font-semibold text-hot hover:underline"
          >
            Visit the show →
          </Link>
        </div>

        {/* ---------- Not another gig app ---------- */}
        <section className="mt-10 lg:mt-14">
          <div className="rounded-card border border-line2 bg-surface p-6 lg:p-8">
            <SectionEyebrow>Not another gig app</SectionEyebrow>
            <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight lg:text-4xl">
              No algorithm. No markup.{" "}
              <span className="text-hot">No skimmed tips.</span>
            </h2>
            <p className="mt-4 max-w-[60ch] text-[15px] text-soft">
              Delivery apps decide your rate, your route, and your
              customer. On Spread, there&rsquo;s no algorithm &mdash; just
              your own favorite item, your own price, and your own
              customers, who already found you because they trust you.
            </p>
            <Link
              href="/why"
              className="mt-4 inline-block text-sm font-semibold text-hot hover:underline"
            >
              See exactly what&rsquo;s broken about the apps →
            </Link>
          </div>
        </section>

        {/* ---------- How it works ---------- */}
        <section id="how-it-works" className="mt-10 scroll-mt-10 lg:mt-14">
          <div className="max-w-[640px]">
            <SectionEyebrow>How it works</SectionEyebrow>
            <h2 className="mt-3 font-display text-4xl font-extrabold leading-tight lg:text-5xl">
              One restaurant.
              <br />
              <span className="text-hot">One favorite.</span>
            </h2>
            <p className="mt-4 text-[17px] text-soft">
              Start with one item you&rsquo;d recommend anyway, from one
              restaurant near you &mdash; a complete offer on its own.
            </p>
          </div>

          <div className="mt-8 flex flex-col items-stretch gap-4 sm:flex-row sm:items-center sm:gap-5">
            <div className="w-full sm:flex-1">
              <div className="relative h-48 w-full overflow-hidden rounded-card shadow-sm sm:h-52">
                <Image
                  src="/images/orange-chicken.jpg"
                  alt="A plate of orange glazed chicken with rice"
                  fill
                  sizes="(min-width: 640px) 45vw, 100vw"
                  className="object-cover"
                />
              </div>
              <p className="mt-3 font-display text-base font-bold">
                One favorite
              </p>
              <p className="text-sm text-soft">
                One restaurant, delivered by you
              </p>
            </div>

            <div className="flex shrink-0 justify-center">
              <Node size="lg" />
            </div>

            <div className="w-full sm:flex-1">
              <div className="relative h-48 w-full overflow-hidden rounded-card shadow-sm sm:h-52">
                <Image
                  src="/images/steak-fries.jpg"
                  alt="A plate of loaded steak fries"
                  fill
                  sizes="(min-width: 640px) 45vw, 100vw"
                  className="object-cover"
                />
              </div>
              <p className="mt-3 font-display text-base font-bold">
                A second favorite{" "}
                <span className="font-normal text-soft">(optional)</span>
              </p>
              <p className="text-sm text-soft">
                From another restaurant &mdash; together, a combo that
                doesn&rsquo;t exist anywhere else
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-3 sm:gap-8">
            <div className="flex gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-input border border-line2 text-hot">
                <UtensilsIcon size={16} />
              </span>
              <p className="text-sm text-soft">
                <span className="font-display font-bold text-ink">
                  Start with one item.
                </span>{" "}
                Delivered by you, your way.
              </p>
            </div>
            <div className="flex gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-input border border-line2 text-hot">
                <AreaIcon size={16} />
              </span>
              <p className="text-sm text-soft">
                <span className="font-display font-bold text-ink">
                  You control the flow.
                </span>{" "}
                Your area, your hours, every request you accept.
              </p>
            </div>
            <div className="flex gap-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-input border border-line2 text-hot">
                <ShareIcon size={16} />
              </span>
              <p className="text-sm text-soft">
                <span className="font-display font-bold text-ink">
                  Add a combo, charge more.
                </span>{" "}
                A second favorite makes something that doesn&rsquo;t exist
                anywhere else.
              </p>
            </div>
          </div>
        </section>

        {/* ---------- Creator story ---------- */}
        <section className="mt-10 lg:mt-14">
          <div className="lg:grid lg:grid-cols-2 lg:items-center lg:gap-16">
            <div>
              <h2 className="font-display text-2xl font-extrabold leading-tight lg:text-4xl">
                Something of your own. Starting around the corner.
              </h2>
              <p className="mt-4 text-[17px] text-soft">
                Jordan picked one favorite from a restaurant down the
                street, named it, and shared it with their followers.
                That&rsquo;s a complete start &mdash; delivered by them,
                priced by them.
              </p>
              <p className="mt-3 text-[15px] text-soft">
                One item is enough on its own. When it&rsquo;s worth it,
                combine up to three items across two restaurants into a
                combo that isn&rsquo;t sold anywhere else &mdash; many
                creators price that higher than either restaurant&rsquo;s
                meal alone, since there&rsquo;s nowhere else to get it.
                Either way, customers request the Spread exactly as
                published &mdash; a suggestion is never an obligation to
                add anything.
              </p>
            </div>

            <div className="mt-8 lg:mt-0">
              <div className="overflow-hidden rounded-card shadow-sm">
                <GlazedChickenPlate className="h-44 w-full sm:h-56" />
              </div>
              <p className="mb-2 mt-5 text-xs font-semibold uppercase tracking-wide text-soft">
                Example &mdash; not a real account
              </p>
              <BoardPreview
                handle="jordan_example"
                displayName="Jordan"
                initial="J"
                style="chicken"
                title="The Orange Glaze Favorite"
                restaurant="Sunny's Diner"
                item="Orange Glazed Chicken"
                price={13}
                area="Delivering around Eastside"
                hours="Fri–Sun, 5–8pm"
              />
            </div>
          </div>
        </section>

        {/* ---------- Interactive demo ---------- */}
        <section
          id="try-it"
          className="-mx-5 mt-10 scroll-mt-10 bg-tomato-tint px-5 py-8 lg:mt-14 lg:rounded-card lg:py-14"
        >
          <div className="mx-auto w-full max-w-[1120px]">
            <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-12">
              <div>
                <SectionEyebrow>Interactive demo</SectionEyebrow>
                <h2 className="mt-3 font-display text-4xl font-extrabold leading-tight lg:text-5xl">
                  One Spread.
                  <br />
                  <span className="text-hot">Two sides.</span>
                </h2>
              </div>
              <p className="text-[17px] text-soft">
                Try building a sample Spread as the creator. Then switch
                views to see the request a customer would send, and what
                you&rsquo;d do with it.
              </p>
            </div>

            <div className="mt-8">
              <DemoViewToggle
                creator={<SpreadDemo />}
                customer={
                  <div className="max-w-[480px]">
                    <p className="text-sm font-semibold text-ink">
                      What a customer&rsquo;s request looks like, and what
                      you&rsquo;d do next.
                    </p>
                    <SampleRequestCard />
                  </div>
                }
              />
            </div>
          </div>
        </section>

        {/* ---------- You control the flow ---------- */}
        <section className="-mx-5 mt-10 bg-herb px-5 py-7 text-bg lg:mt-14 lg:rounded-card">
          <div className="mx-auto flex w-full max-w-[1120px] flex-col gap-6 lg:flex-row lg:items-center lg:gap-10">
            <div className="h-40 overflow-hidden rounded-card shadow-sm lg:h-32 lg:w-[220px] lg:shrink-0">
              <HandoffScene className="h-full w-full" />
            </div>
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-8">
              <h2 className="shrink-0 font-display text-xl font-extrabold leading-tight lg:text-2xl">
                You control the flow.
              </h2>
              <div className="hidden h-8 w-px shrink-0 bg-bg/20 lg:block" />
              <div className="flex flex-wrap gap-x-6 gap-y-3">
                <span className="flex items-center gap-1.5 text-sm font-semibold">
                  <MenuIcon size={17} /> Your menu
                </span>
                <span className="flex items-center gap-1.5 text-sm font-semibold">
                  <PriceIcon size={17} /> Your price
                </span>
                <span className="flex items-center gap-1.5 text-sm font-semibold">
                  <HoursIcon size={17} /> Your hours
                </span>
                <span className="flex items-center gap-1.5 text-sm font-semibold">
                  <AreaIcon size={17} /> Your area
                </span>
                <span className="flex items-center gap-1.5 text-sm font-semibold">
                  <RequestsIcon size={17} /> Your requests
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Membership ---------- */}
        <section className="mx-auto mt-10 max-w-[640px] lg:mt-14">
          <div className="text-center">
            <SectionEyebrow>Membership</SectionEyebrow>
            <h2 className="mt-3 font-display text-2xl font-extrabold leading-tight lg:text-4xl">
              A membership, not a marketplace.
            </h2>
            <p className="mt-3 text-[15px] text-soft">
              Build your board for free. Activating membership turns on
              sharing and accepting requests.
            </p>
          </div>

          <div className="mt-8 card p-6 lg:p-8">
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="text-center sm:border-r sm:border-line2 sm:pr-6 sm:text-left">
                <p className="text-xs font-semibold uppercase tracking-wide text-soft">
                  First 3 months
                </p>
                <p className="mt-1 text-4xl font-extrabold text-hot">$12</p>
                <p className="mt-1 text-sm text-soft">total, not monthly</p>
              </div>
              <div className="text-center sm:pl-6 sm:text-left">
                <p className="text-xs font-semibold uppercase tracking-wide text-soft">
                  Month 4 onward
                </p>
                <p className="mt-1 text-4xl font-extrabold text-ink">$12</p>
                <p className="mt-1 text-sm text-soft">per month</p>
              </div>
            </div>
            <div className="mt-6 border-t border-line2 pt-5 text-center text-sm text-soft sm:text-left">
              No Spread commission on sales &mdash; ever. Separate
              payment-provider fees may apply.
            </div>
          </div>
        </section>

        {/* ---------- FAQ ---------- */}
        <section className="mx-auto mt-10 max-w-[640px] lg:mt-14">
          <h2 className="font-display text-2xl font-extrabold leading-tight lg:text-3xl">
            A few more things
          </h2>
          <div className="mt-5 flex flex-col gap-5">
            <div>
              <p className="font-bold">How do I get paid?</p>
              <p className="mt-1 text-[15px] text-soft">
                Customers pay you directly through your chosen payment
                method. You arrange payment and any refunds with your
                customer. Spread does not collect customer payments.
              </p>
            </div>
            <div>
              <p className="font-bold">What about refunds?</p>
              <p className="mt-1 text-[15px] text-soft">
                Refunds go straight back through Cash App or Venmo, worked
                out directly between you and your customer &mdash; the
                same way payment did.
              </p>
            </div>
            <div>
              <p className="font-bold">What counts as food only?</p>
              <p className="mt-1 text-[15px] text-soft">
                No drinks, ice cream, or other cold items &mdash; hot or
                freshly prepared food only. Spread flags likely drink or
                cold-item names when you list them, but it&rsquo;s a
                reminder, not an automatic check: keeping your listings
                food-only is on you as the creator.
              </p>
            </div>
          </div>
          <div className="mt-4">
            <FoodOnlyBadge />
          </div>
          <Link
            href="/why"
            className="mt-4 inline-block text-sm font-semibold text-hot hover:underline"
          >
            Curious why delivery needed this? →
          </Link>
        </section>

        {/* ---------- Closing ---------- */}
        <section className="mx-auto mt-10 max-w-[560px] text-center lg:mt-14">
          <h2 className="font-display text-3xl font-extrabold leading-tight lg:text-4xl">
            Your first Spread could be around the corner.
          </h2>
          <p className="mt-3 text-[15px] text-soft">
            Start with one favorite. Build at your own pace.
          </p>
          <Link href="#signup" className="btn-primary mt-6 w-full">
            Create your free board
          </Link>
        </section>
      </main>
    </DemoResultProvider>
  );
}
