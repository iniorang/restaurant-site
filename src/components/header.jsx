import useParallax from "../hook/useParallax";

export function HeaderWithoutBG({
  lead,
  title,
  titleId,
  titleColor = "text-apple-heading",
  align = "text-left",
  className = "",
}) {
  return (
    <div className={`flex flex-col ${className}`}>
      <h2
        id={titleId}
        className={`font-display text-4xl font-bold tracking-tight leading-[1.1] md:text-5xl ${align} ${titleColor}`}
      >
        {title}
      </h2>
      <div className="mt-4 flex h-0.5 w-24 overflow-hidden rounded-full" aria-hidden="true">
        <span className="w-1/2 bg-apple-red" />
        <span className="w-1/2 bg-leaf" />
      </div>
      {lead && (
        <p className={`mt-4 max-w-2xl text-base leading-relaxed text-apple-body md:text-lg ${align}`}>
          {lead}
        </p>
      )}
    </div>
  );
}

export function HeaderWithBG({
  lead,
  title,
  backgroundImageUrl,
  titleId,
}) {
  const bgRef = useParallax(0.3);

  return (
    <section
      className="relative flex min-h-[64vh] items-end overflow-hidden bg-seed-bg"
      aria-labelledby={titleId}
    >
      <img
        ref={bgRef}
        src={backgroundImageUrl}
        alt=""
        className="pointer-events-none absolute inset-0 h-[125%] w-full object-cover will-change-transform"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-seed-bg/92 via-seed-bg/50 to-seed-bg/25" />

      <div className="relative mx-auto w-full max-w-6xl px-6 pb-14 pt-36 md:px-10 md:pb-16">
        <h1
          id={titleId}
          className="font-display max-w-3xl text-4xl font-bold tracking-tight leading-[1.06] text-white sm:text-5xl md:text-6xl"
        >
          {title}
        </h1>
        {lead && (
          <p className="mt-4 max-w-xl text-base leading-relaxed text-seed-body md:text-lg">
            {lead}
          </p>
        )}
      </div>

      <div className="absolute inset-x-0 bottom-0 flex h-1" aria-hidden="true">
        <span className="w-1/2 bg-apple-red" />
        <span className="w-1/2 bg-leaf" />
      </div>
    </section>
  );
}
