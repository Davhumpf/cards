import Image from "next/image";

function IconMask({ name, className }: { name: "tag" | "plane" | "heart"; className?: string }) {
  return (
    <span
      className={className}
      style={{
        WebkitMaskImage: `url(/${name}.svg)`,
        maskImage: `url(/${name}.svg)`,
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
        WebkitMaskPosition: "center",
        maskPosition: "center",
        WebkitMaskSize: "contain",
        maskSize: "contain",
      }}
      aria-hidden="true"
    />
  );
}

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#e9e9ec] px-6 py-8">
      <main className="flex w-full max-w-4xl flex-col items-center justify-center gap-9 md:flex-row">
        <article className="flex h-[558px] w-[328px] flex-col rounded-[38px] border border-white bg-white p-3 shadow-[0_10px_22px_rgba(0,0,0,0.14)]">
          <div className="relative h-full w-full overflow-hidden rounded-[30px]">
            <Image src="/1.png" alt="New York" fill className="object-cover" priority />
            <div className="absolute inset-x-0 bottom-0 h-[125px] bg-black/4 backdrop-blur-sm" />
            <button
              aria-label="Favorite New York"
              className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/35 bg-white/10 text-white/90 backdrop-blur-md"
            >
              <IconMask name="heart" className="h-5 w-5 bg-white/90" />
            </button>

            <section className="absolute inset-x-0 bottom-0 z-10 px-5 pb-5">
              <h1 className="mb-1 text-[32px] leading-tight font-semibold text-white">New York</h1>
              <p className="mb-3 text-[14px] leading-none text-white/75">Economy</p>

              <div className="mb-3 flex items-center gap-5 text-[14px] font-semibold text-white/95">
                <span className="flex items-center gap-2.5">
                  <IconMask name="tag" className="h-4 w-4 bg-white/70" />
                  from $120
                </span>
                <span className="flex items-center gap-2.5">
                  <IconMask name="plane" className="h-4 w-4 bg-white/70" />
                  JFK
                </span>
              </div>

              <button className="flex h-11 w-full items-center justify-center rounded-full bg-white text-[14px] font-semibold text-zinc-900 shadow-[0_2px_6px_rgba(0,0,0,0.2)]">
                Search flight
              </button>
            </section>
          </div>
        </article>

        <article className="flex h-[558px] w-[328px] flex-col rounded-[38px] border border-white bg-white p-3 shadow-[0_10px_22px_rgba(0,0,0,0.14)]">
          <div className="relative h-[330px] w-full overflow-hidden rounded-[30px]">
            <Image src="/2.png" alt="San Francisco" fill className="object-cover" />
          </div>

          <section className="flex flex-1 flex-col justify-between gap-4 px-5 pt-5 pb-4">
            <div className="flex flex-col">
              <h1 className="text-[32px] leading-tight font-semibold text-zinc-900">San Francisco</h1>
              <p className="mt-1 text-[14px] leading-none text-zinc-400">Premium economy</p>
            </div>

            <div className="mt-1 flex items-center gap-5 text-[14px] font-semibold text-zinc-700">
              <span className="flex items-center gap-2.5">
                <IconMask name="tag" className="h-4 w-4 bg-zinc-300" />
                from $240
              </span>

              <span className="flex items-center gap-2.5">
                <IconMask name="plane" className="h-4 w-4 bg-zinc-300" />
                SFO
              </span>
            </div>

            <div className="mt-2 flex items-center gap-3">
              <button className="flex h-11 flex-1 items-center justify-center rounded-full bg-zinc-900 text-[14px] font-semibold text-white shadow-[0_2px_6px_rgba(0,0,0,0.28)]">
                Search flight
              </button>
              <button
                aria-label="Favorite San Francisco"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-zinc-200 text-rose-300"
              >
                <IconMask name="heart" className="h-5 w-5 bg-rose-300" />
              </button>
            </div>
          </section>
        </article>
      </main>
    </div>
  );
}
