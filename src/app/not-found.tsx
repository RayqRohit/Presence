import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-[#f9f9f9] px-6 text-black">
      <main className="flex w-full max-w-[440px] flex-col items-start gap-6 animate-fade-up">
        <span className="rounded-full border border-black/[0.08] bg-white px-3.5 py-1 text-[13px] font-medium tracking-[-0.01em] text-black/60 shadow-[0_2px_8px_rgba(0,0,0,0.03)]">
          404
        </span>

        <div className="flex flex-col gap-2">
          <h1 className="text-[24px] font-medium leading-[1.35] tracking-[-0.02em] text-black sm:text-[28px]">
            Page not found.
          </h1>
          <p className="text-[16px] font-normal leading-[1.6] tracking-[-0.02em] text-black/55">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
        </div>

        <Link
          href="/"
          className="group inline-flex items-center gap-2 rounded-full bg-black px-5 py-2.5 text-[14px] font-medium tracking-[-0.02em] text-white selection:bg-white/25 selection:text-white transition-all duration-300 ease-out hover:opacity-85"
        >
          <span>Back to home</span>
          <svg
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            className="transition-transform duration-300 ease-out group-hover:translate-x-0.5"
          >
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </Link>
      </main>
    </div>
  );
}
