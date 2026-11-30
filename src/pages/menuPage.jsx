import { useEffect, useMemo, useState } from "react";
import { HeaderWithBG } from "../components/header";
import Card, { CardSkeleton } from "../components/card";
import { Button } from "../components/button";
import UseLoadJson from "../hook/useLoadJson";

const labelsMenu = {
  all: "All",
  main: "Main Course",
  side: "Side Dish",
  snack: "Snack",
  vegetable: "Vegetable",
  drink: "Drink",
  party: "Party Package",
};

const categories = [
  "all",
  "main",
  "side",
  "snack",
  "vegetable",
  "drink",
  "party",
];

export default function MenuPage() {
  const { data, loading, error, reload } = UseLoadJson();
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(8);

  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 767px)");
    const updateItemsPerPage = () => {
      setItemsPerPage(mobileQuery.matches ? 4 : 8);
    };

    updateItemsPerPage();
    mobileQuery.addEventListener("change", updateItemsPerPage);

    return () => mobileQuery.removeEventListener("change", updateItemsPerPage);
  }, []);

  const menuItems = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    return data
      .filter((item) => {
        const matchesCategory =
          selectedCategory === "all" || item.category === selectedCategory;
        const matchesSearch =
          !normalizedQuery ||
          item.name.toLowerCase().includes(normalizedQuery) ||
          item.desc.toLowerCase().includes(normalizedQuery);
        return matchesCategory && matchesSearch;
      })
      .map((item) => ({
        id: item.id,
        title: item.name,
        description: item.desc,
        imageUrl: item.pict,
        alt: item.alt,
        categoryLabel: labelsMenu[item.category],
      }));
  }, [data, selectedCategory, searchQuery]);

  const totalPages = Math.ceil(menuItems.length / itemsPerPage);
  const firstItemIndex = (currentPage - 1) * itemsPerPage;
  const visibleItems = menuItems.slice(
    firstItemIndex,
    firstItemIndex + itemsPerPage
  );

  const maxVisiblePages = 6;
  const visiblePageNumbers = useMemo(() => {
    if (totalPages <= maxVisiblePages) {
      return Array.from({ length: totalPages }, (_, index) => index + 1);
    }

    let startPage = Math.max(1, currentPage - 2);
    let endPage = startPage + maxVisiblePages - 1;

    if (endPage > totalPages) {
      endPage = totalPages;
      startPage = totalPages - maxVisiblePages + 1;
    }

    return Array.from(
      { length: endPage - startPage + 1 },
      (_, index) => startPage + index
    );
  }, [currentPage, totalPages]);

  const changeCategory = (category) => {
    setSelectedCategory(category);
    setCurrentPage(1);
  };

  const resetFilters = () => {
    setSelectedCategory("all");
    setSearchQuery("");
    setCurrentPage(1);
  };

  useEffect(() => {
    setCurrentPage((page) => Math.min(page, Math.max(totalPages, 1)));
  }, [totalPages]);

  const changePage = (page) => {
    setCurrentPage(Math.min(Math.max(page, 1), totalPages));
    document
      .getElementById("menu-section")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const errorMenu = error
    ? "Failed to load dishes. Please try again later."
    : null;

  return (
    <main className="bg-apple-cream text-apple-body">
      <HeaderWithBG
        title="Delicious Dishes"
        lead="Explore our full table of Indonesian heritage mains, sides, snacks, vegetables, drinks, and party packages."
        backgroundImageUrl="/assets/img/Perayaan/NasiBancaan.webp"
        titleId="menu-title"
      />

      <section
        id="menu-section"
        className="mx-auto max-w-6xl px-5 py-12 sm:px-8 md:py-16"
      >
        <div className="mb-8 flex flex-col gap-4 border-b border-apple-heading/12 pb-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="relative w-full md:max-w-sm">
              <i
                className="fi fi-rr-search pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-sm text-apple-body/60"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search dishes or ingredients..."
                aria-label="Search dishes"
                className="w-full rounded-xl border border-apple-heading/15 bg-apple-card/55 py-2.5 pl-10 pr-4 text-sm text-apple-heading placeholder:text-apple-body/60 focus:border-apple-red focus:bg-apple-cream focus:outline-none"
              />
            </div>

            {!loading && !errorMenu && (
              <p className="text-sm font-medium text-apple-body tabular-nums">
                Showing{" "}
                <span className="font-bold text-apple-heading">
                  {visibleItems.length}
                </span>{" "}
                of{" "}
                <span className="font-bold text-apple-heading">
                  {menuItems.length}
                </span>{" "}
                dishes
              </p>
            )}
          </div>

          <div
            className="flex gap-2 overflow-x-auto pb-1"
            role="group"
            aria-label="Filter menu by category"
          >
            {categories.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => changeCategory(category)}
                  aria-pressed={isActive}
                  className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? "bg-apple-red text-white"
                      : "border border-apple-heading/15 bg-apple-cream text-apple-heading hover:border-apple-red/40 hover:bg-apple-card"
                  }`}
                >
                  {labelsMenu[category]}
                </button>
              );
            })}
          </div>
        </div>

        {errorMenu ? (
          <div className="flex flex-col items-center gap-4 rounded-2xl border border-apple-heading/12 bg-apple-card/45 px-6 py-12 text-center">
            <p className="font-medium text-apple-red">{errorMenu}</p>
            <Button name="Try again" onClick={reload} />
          </div>
        ) : loading ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: itemsPerPage }).map((_, i) => (
              <CardSkeleton key={i} />
            ))}
          </div>
        ) : (
          <>
            {menuItems.length === 0 ? (
              <div className="flex flex-col items-center gap-4 rounded-2xl border border-apple-heading/12 bg-apple-card/45 px-6 py-14 text-center">
                <p className="font-display text-2xl font-bold text-apple-heading">
                  No matching dishes found
                </p>
                <p className="max-w-md text-sm text-apple-body">
                  Try clearing your search or switching back to all categories.
                </p>
                <Button
                  name="Reset filters"
                  variant="outlined"
                  onClick={resetFilters}
                />
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {visibleItems.map((item) => (
                  <Card
                    key={item.id}
                    title={item.title}
                    description={item.description}
                    imageUrl={item.imageUrl}
                    alt={item.alt}
                    badge={
                      selectedCategory === "all" ? item.categoryLabel : undefined
                    }
                    loadMode="eager"
                    descriptionClassName="line-clamp-4"
                  />
                ))}
              </div>
            )}

            {totalPages > 1 && (
              <nav
                className="mt-10 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2"
                aria-label="Menu pagination"
              >
                <button
                  type="button"
                  onClick={() => changePage(1)}
                  disabled={currentPage === 1}
                  aria-label="Go to first page"
                  title="First page"
                  className="flex h-9 min-w-8 items-center justify-center gap-1 rounded-xl border border-apple-heading/12 bg-apple-cream px-2 text-xs font-semibold text-apple-heading transition-colors hover:cursor-pointer hover:border-apple-red hover:bg-apple-red hover:text-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-apple-heading/12 disabled:hover:bg-apple-cream disabled:hover:text-apple-heading sm:h-10 sm:px-3 sm:text-sm"
                >
                  <i
                    className="fi fi-rr-angle-double-small-left flex items-center text-sm leading-none sm:text-base"
                    aria-hidden="true"
                  />
                  <span className="hidden md:inline">First</span>
                </button>

                <button
                  type="button"
                  onClick={() => changePage(currentPage - 1)}
                  disabled={currentPage === 1}
                  aria-label="Go to previous page"
                  title="Previous page"
                  className="flex h-9 min-w-8 items-center justify-center gap-1 rounded-xl border border-apple-heading/12 bg-apple-cream px-2 text-xs font-semibold text-apple-heading transition-colors hover:cursor-pointer hover:border-apple-red hover:bg-apple-red hover:text-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-apple-heading/12 disabled:hover:bg-apple-cream disabled:hover:text-apple-heading sm:h-10 sm:px-3 sm:text-sm"
                >
                  <i
                    className="fi fi-rr-angle-small-left flex items-center text-sm leading-none sm:text-base"
                    aria-hidden="true"
                  />
                  <span className="hidden md:inline">Prev</span>
                </button>

                {visiblePageNumbers.map((page) => (
                  <button
                    key={page}
                    type="button"
                    onClick={() => changePage(page)}
                    aria-current={currentPage === page ? "page" : undefined}
                    aria-label={`Go to page ${page}`}
                    className={`flex h-9 min-w-9 items-center justify-center rounded-xl px-2 text-xs font-bold tabular-nums transition-colors sm:h-10 sm:w-10 sm:text-sm ${
                      currentPage === page
                        ? "bg-apple-red text-white"
                        : "border border-apple-heading/12 bg-apple-cream text-apple-heading hover:cursor-pointer hover:border-apple-red hover:bg-apple-red hover:text-white"
                    }`}
                  >
                    {page}
                  </button>
                ))}

                <button
                  type="button"
                  onClick={() => changePage(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  aria-label="Go to next page"
                  title="Next page"
                  className="flex h-9 min-w-8 items-center justify-center gap-1 rounded-xl border border-apple-heading/12 bg-apple-cream px-2 text-xs font-semibold text-apple-heading transition-colors hover:cursor-pointer hover:border-apple-red hover:bg-apple-red hover:text-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-apple-heading/12 disabled:hover:bg-apple-cream disabled:hover:text-apple-heading sm:h-10 sm:px-3 sm:text-sm"
                >
                  <span className="hidden md:inline">Next</span>
                  <i
                    className="fi fi-rr-angle-small-right flex items-center text-sm leading-none sm:text-base"
                    aria-hidden="true"
                  />
                </button>

                <button
                  type="button"
                  onClick={() => changePage(totalPages)}
                  disabled={currentPage === totalPages}
                  aria-label="Go to last page"
                  title="Last page"
                  className="flex h-9 min-w-8 items-center justify-center gap-1 rounded-xl border border-apple-heading/12 bg-apple-cream px-2 text-xs font-semibold text-apple-heading transition-colors hover:cursor-pointer hover:border-apple-red hover:bg-apple-red hover:text-white disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-apple-heading/12 disabled:hover:bg-apple-cream disabled:hover:text-apple-heading sm:h-10 sm:px-3 sm:text-sm"
                >
                  <span className="hidden md:inline">Last</span>
                  <i
                    className="fi fi-rr-angle-double-small-right flex items-center text-sm leading-none sm:text-base"
                    aria-hidden="true"
                  />
                </button>
              </nav>
            )}
          </>
        )}
      </section>
    </main>
  );
}
