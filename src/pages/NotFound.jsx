import { useNavigate } from "react-router-dom";
import { Button } from "../components/button";

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-apple-cream px-6 pb-16 pt-28 text-apple-body">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-center gap-10 md:flex-row md:gap-16">
        <div className="flex w-full max-w-sm justify-center md:max-w-md">
          <img
            src="/assets/ilust/notfound.svg"
            alt="Page not found"
            className="h-auto max-h-80 w-full object-contain"
          />
        </div>

        <div className="flex max-w-md flex-col items-center text-center md:items-start md:text-left">
          <h1 className="font-display mb-3 text-3xl font-bold tracking-tight text-apple-heading sm:text-4xl lg:text-5xl">
            Nothing Interesting Here
          </h1>

          <p className="mb-8 text-base leading-relaxed sm:text-lg">
            Looks like you stumbled upon an empty room. Let&apos;s get you back to where the feast begins.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 md:justify-start">
            <Button
              name="Back to Main"
              variant="solid"
              onClick={() => navigate("/")}
            />
            <Button
              name="Explore Menu"
              variant="outlined"
              onClick={() => navigate("/menu")}
            />
          </div>
        </div>
      </div>
    </main>
  );
}
