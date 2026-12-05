export default function PlanTable({ img, title, description, goal, menu, included }) {
    return (
        <article className="group flex h-full flex-col border border-apple-heading/25 border-t-4 border-t-apple-heading bg-apple-cream p-5 transition-colors duration-200 hover:border-apple-heading">
            <div className="mb-4 border-b border-apple-heading/25 pb-3 text-center">
                <h3 className="mt-1 text-2xl font-extrabold tracking-tight text-apple-heading lg:text-3xl">
                    {title}
                </h3>
            </div>

            <div className="mb-4 overflow-hidden border border-apple-heading/20 bg-neutral-300">
                <img
                    src={img}
                    alt={title}
                    className="aspect-4/3 w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
                />
            </div>

            <p className="mb-4 text-sm leading-relaxed text-apple-body sm:text-base">
                {description}
            </p>

            <div className="mt-auto flex flex-col divide-y divide-apple-heading/15 border-t border-apple-heading/25">
                <div className="py-3">
                    <h4 className="mb-1 text-xs font-bold uppercase tracking-widest text-apple-red">
                        Goal
                    </h4>
                    <p className="text-sm leading-relaxed text-apple-body">{goal}</p>
                </div>
                <div className="py-3">
                    <h4 className="mb-1 text-xs font-bold uppercase tracking-widest text-apple-red">
                        Sample Menu
                    </h4>
                    <p className="text-sm leading-relaxed text-apple-body">{menu}</p>
                </div>
                <div className="pt-3">
                    <h4 className="mb-2 text-xs font-bold uppercase tracking-widest text-apple-red">
                        Include
                    </h4>
                    <ul className="space-y-1.5 text-sm leading-snug text-apple-body">
                        {included.map((item) => (
                            <li key={item} className="flex items-start gap-2">
                                <span aria-hidden="true" className="mt-0.5 font-bold text-apple-heading">
                                    —
                                </span>
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </article>
    );
}

export function PlanTableSkeleton({ className = "" }) {
    return (
        <article className={`flex h-full flex-col border border-apple-heading/20 border-t-4 border-t-apple-heading/40 bg-apple-cream p-5 animate-pulse ${className}`}>
            <div className="mb-4 flex flex-col items-center border-b border-apple-heading/20 pb-3">
                <div className="h-3 w-28 bg-neutral-300" />
                <div className="mt-2 h-8 w-3/4 bg-neutral-300" />
            </div>

            <div className="mb-4 aspect-4/3 w-full border border-apple-heading/15 bg-neutral-300" />

            <div className="mb-4 space-y-2">
                <div className="h-4 w-full bg-neutral-200" />
                <div className="h-4 w-5/6 bg-neutral-200" />
                <div className="h-4 w-4/6 bg-neutral-200" />
            </div>

            <div className="mt-auto flex flex-col divide-y divide-apple-heading/15 border-t border-apple-heading/20">
                <div className="py-3 space-y-2">
                    <div className="h-3 w-14 bg-neutral-300" />
                    <div className="h-4 w-full bg-neutral-200" />
                    <div className="h-4 w-4/5 bg-neutral-200" />
                </div>
                <div className="py-3 space-y-2">
                    <div className="h-3 w-24 bg-neutral-300" />
                    <div className="h-4 w-full bg-neutral-200" />
                    <div className="h-4 w-3/4 bg-neutral-200" />
                </div>
                <div className="pt-3 space-y-2">
                    <div className="h-3 w-16 bg-neutral-300" />
                    <div className="space-y-2 pt-1">
                        <div className="h-3.5 w-5/6 bg-neutral-200" />
                        <div className="h-3.5 w-4/5 bg-neutral-200" />
                        <div className="h-3.5 w-3/4 bg-neutral-200" />
                    </div>
                </div>
            </div>
        </article>
    );
}