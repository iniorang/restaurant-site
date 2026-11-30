import { useState } from "react";

export default function Card({
  title,
  description,
  imageUrl,
  alt = title,
  badge,
  className = "",
  loadMode = "lazy",
  imageClassName = "aspect-[4/3]",
  descriptionClassName = "line-clamp-3",
}) {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <article
      className={`group flex h-full flex-col overflow-hidden rounded-2xl border border-apple-heading/12 bg-apple-cream transition-colors duration-300 hover:border-apple-red/35 ${className}`}
    >
      <div
        className={`relative w-full overflow-hidden bg-apple-card ${imageClassName}`}
      >
        {!isLoaded && (
          <div className="absolute inset-0 animate-pulse bg-apple-heading/10" />
        )}
        <img
          src={imageUrl}
          alt={alt}
          loading={loadMode}
          decoding="async"
          onLoad={() => setIsLoaded(true)}
          className={`h-full w-full object-cover transition-all duration-500 group-hover:scale-[1.03] ${
            isLoaded ? "opacity-100" : "opacity-0"
          }`}
        />
        {badge && (
          <span className="absolute left-3 top-3 rounded-full border border-apple-heading/12 bg-apple-cream/92 px-3 py-1 text-xs font-semibold text-apple-heading backdrop-blur-sm">
            {badge}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-xl font-bold tracking-tight text-apple-heading transition-colors group-hover:text-apple-red">
          {title}
        </h3>
        <p className={`mt-2 text-sm leading-relaxed text-apple-body ${descriptionClassName}`}>
          {description}
        </p>
      </div>
    </article>
  );
}

export function CardSkeleton({ className = "", imageClassName = "aspect-[4/3]" }) {
  return (
    <article
      className={`flex h-full flex-col overflow-hidden rounded-2xl border border-apple-heading/10 bg-apple-cream animate-pulse ${className}`}
    >
      <div className={`w-full bg-apple-heading/10 ${imageClassName}`} />
      <div className="flex flex-1 flex-col p-5">
        <div className="h-6 w-3/4 rounded bg-apple-heading/12" />
        <div className="mt-3 space-y-2">
          <div className="h-3.5 w-full rounded bg-apple-heading/8" />
          <div className="h-3.5 w-5/6 rounded bg-apple-heading/8" />
        </div>
      </div>
    </article>
  );
}
