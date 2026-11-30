import { useNavigate } from "react-router-dom";
import { Button } from "./button";

export default function PlanTable({
  img,
  title,
  description,
  goal,
  menu,
  included,
}) {
  const navigate = useNavigate();

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-apple-heading/12 bg-apple-cream transition-colors duration-300 hover:border-apple-red/35">
      <div className="aspect-[16/10] w-full overflow-hidden bg-apple-card">
        <img
          src={img}
          alt={title}
          className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-2xl font-bold tracking-tight text-apple-heading sm:text-3xl">
          {title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-apple-body">
          {description}
        </p>

        <dl className="mt-5 divide-y divide-apple-heading/12 border-y border-apple-heading/12 text-sm">
          <div className="py-3">
            <dt className="text-xs font-semibold uppercase tracking-wider text-apple-green">
              Goal
            </dt>
            <dd className="mt-1 font-medium text-apple-heading">{goal}</dd>
          </div>
          <div className="py-3">
            <dt className="text-xs font-semibold uppercase tracking-wider text-apple-red">
              Sample Menu
            </dt>
            <dd className="mt-1 text-apple-body">{menu}</dd>
          </div>
        </dl>

        <div className="mt-5 flex-1">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-apple-heading/75">
            Included
          </h4>
          <ul className="mt-2.5 space-y-2 text-sm text-apple-body">
            {included.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <i
                  className="fi fi-rr-check mt-0.5 flex shrink-0 items-center text-xs text-apple-green"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 pt-2">
          <Button
            name="Ask About This Plan"
            variant="outlined"
            className="w-full"
            onClick={() => navigate("/#contact-us")}
          />
        </div>
      </div>
    </article>
  );
}
