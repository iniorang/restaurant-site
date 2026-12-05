import { useState } from "react";



export default function Card({
    title,
    description,
    imageUrl,
    alt = title,
    bodyColor = "bg-apple-card",
    className = "",
    loadMode = "lazy",
    imageClassName = "aspect-square",
    descriptionClassName = "line-clamp-3"
}) {
    const [isLoaded, setIsLoaded] = useState(false)
    return (
        <article className={`group flex h-full flex-col ${bodyColor} border border-apple-heading/25 border-t-2 border-t-apple-heading p-4 transition-colors duration-200 hover:border-apple-heading ${className}`}>
            <div className={`relative min-h-48 w-full overflow-hidden border border-apple-heading/20 bg-neutral-300 ${imageClassName}`}>
                {!isLoaded && (
                    <div className="absolute inset-0 animate-pulse bg-neutral-300" />
                )}
                <img
                    src={imageUrl}
                    alt={alt}
                    loading={loadMode}
                    decoding="async"
                    onLoad={() => setIsLoaded(true)}
                    className={`h-full w-full object-cover transition-all duration-500 group-hover:scale-[1.02] ${isLoaded ? "opacity-100" : "opacity-0"
                        }`}
                />
            </div>
            <div className="flex flex-1 flex-col pt-4">
                <h3 className="mb-2.5 border-b border-apple-heading/20 pb-2 text-2xl font-extrabold leading-snug tracking-tight text-apple-heading">
                    {title}
                </h3>
                <p className={`mb-2 text-base leading-relaxed text-apple-body ${descriptionClassName}`}>
                    {description}
                </p>
            </div>
        </article>
    )
}

export function CardSkeleton({ className = "", imageClassName = "aspect-square", bodyColor = "bg-apple-card" }) {
    return (
        <article className={`flex h-full flex-col ${bodyColor} border border-apple-heading/20 border-t-2 border-t-apple-heading/40 p-4 animate-pulse ${className}`}>
            <div className={`min-h-48 w-full border border-apple-heading/15 bg-neutral-300 ${imageClassName}`} />
            <div className="flex flex-1 flex-col pt-4">
                <div className="mb-3 h-7 w-3/4 bg-neutral-300" />
                <div className="space-y-2 border-t border-apple-heading/15 pt-3">
                    <div className="h-4 w-full bg-neutral-200" />
                    <div className="h-4 w-5/6 bg-neutral-200" />
                </div>
            </div>
        </article>
    );
}