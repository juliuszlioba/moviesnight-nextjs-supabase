import { Skeleton } from "@/components/ui/skeleton";
import { TIERS, TIER_STYLES } from "@/lib/tiers";
import { cn } from "@/lib/utils";

const TITLE_WIDTHS = [
  "w-44 sm:w-64",
  "w-36 sm:w-52",
  "w-52 sm:w-72",
  "w-40 sm:w-56",
  "w-48 sm:w-60",
];

const QUOTE_WIDTHS = ["w-52", "w-64", "w-44", "w-60", "w-48"];

export function RecordsListSkeleton({ count = 5 }: { count?: number }) {
  return (
    <div
      role="status"
      aria-label="Loading items"
      className="divide-y-2 divide-dashed"
    >
      {Array.from({ length: count }, (_, i) => (
        <div key={i} aria-hidden="true" className="py-4 first:pt-0">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
            <div className="flex gap-4">
              <Skeleton className="aspect-2/3 w-36 shrink-0 rounded-lg" />
              <div className="flex w-full flex-col">
                <div className="pt-4">
                  <Skeleton
                    className={cn(
                      "h-7 sm:h-8",
                      TITLE_WIDTHS[i % TITLE_WIDTHS.length],
                    )}
                  />
                </div>
                <Skeleton className="mt-2 h-4 w-12" />
                <div className="mt-auto hidden items-center gap-2 pb-4 sm:flex">
                  <Skeleton
                    className={cn(
                      "h-5",
                      QUOTE_WIDTHS[i % QUOTE_WIDTHS.length],
                    )}
                  />
                </div>
              </div>
            </div>

            <div className="flex gap-1">
              {Array.from({ length: 5 }, (_, s) => (
                <Skeleton key={s} className="size-6 rounded-sm" />
              ))}
            </div>
          </div>
        </div>
      ))}
      <span className="sr-only">Loading…</span>
    </div>
  );
}

export function TmdbListSkeleton({
  searchQuery,
  count = 5,
}: {
  searchQuery?: string;
  count?: number;
}) {
  return (
    <div role="status" aria-label="Loading search results" className="space-y-2">
      <div className="border-b-2 border-dashed border-muted pb-4">
        Search for: <span className="font-semibold">{searchQuery}</span>
      </div>

      {Array.from({ length: count }, (_, i) => (
        <div
          key={i}
          aria-hidden="true"
          className="border-b-2 border-dashed border-muted py-4 first:pt-0 last:border-none"
        >
          <div className="flex items-center justify-between gap-3 md:gap-6">
            <div className="flex min-w-0 gap-3">
              <Skeleton className="h-36 w-24 shrink-0 rounded-md" />
              <div className="flex min-w-0 flex-col">
                <Skeleton
                  className={cn(
                    "mt-4 h-7",
                    TITLE_WIDTHS[i % TITLE_WIDTHS.length],
                  )}
                />
                <Skeleton className="mt-2 h-4 w-24" />
                <Skeleton className="mt-4 h-9 w-36 rounded-md" />
              </div>
            </div>
            <Skeleton className="h-9 w-28 shrink-0 rounded-md" />
          </div>
        </div>
      ))}
      <span className="sr-only">Loading…</span>
    </div>
  );
}

export function AnimeSortListSkeleton({ count = 8 }: { count?: number }) {
  return (
    <>
      <div className="flex items-baseline justify-between gap-4">
        <h1 className="text-balance">Sort Anime List</h1>
        <Skeleton aria-hidden="true" className="h-4 w-48 sm:w-72" />
      </div>
      <ol
        role="status"
        aria-label="Loading anime list"
        className="divide-y-2 divide-dashed"
      >
        {Array.from({ length: count }, (_, i) => (
          <li
            key={i}
            aria-hidden="true"
            className="flex items-center gap-4 px-2 py-3"
          >
            <Skeleton className="h-5 w-5 shrink-0 rounded-sm" />
            <Skeleton className="h-24 w-16 shrink-0 rounded-lg" />
            <div className="min-w-0 flex-1 space-y-2">
              <Skeleton
                className={cn("h-6", TITLE_WIDTHS[i % TITLE_WIDTHS.length])}
              />
              <Skeleton className="h-4 w-12" />
            </div>
          </li>
        ))}
        <li className="sr-only">Loading…</li>
      </ol>
    </>
  );
}

const TIER_SKELETON_COUNTS = [5, 5, 4, 3, 2];

export function AnimeTierListSkeleton() {
  return (
    <>
      <div className="flex items-baseline justify-between gap-4">
        <h1 className="text-balance">Anime Tier List</h1>
        <Skeleton aria-hidden="true" className="h-4 w-16" />
      </div>
      <div
        role="status"
        aria-label="Loading anime tier list"
        className="flex flex-col gap-6 sm:gap-8"
      >
        {TIERS.map((tier, tierIndex) => {
          const cardCount =
            TIER_SKELETON_COUNTS[tierIndex % TIER_SKELETON_COUNTS.length];
          return (
            <section
              key={tier}
              aria-hidden="true"
              className="flex gap-3 sm:gap-6"
            >
              <div
                className={cn(
                  "w-14 shrink-0 rounded-2xl shadow-lg sm:w-20",
                  TIER_STYLES[tier],
                )}
              >
                <div className="sticky top-4 flex flex-col items-center gap-1 py-4 sm:py-6">
                  <span className="text-3xl leading-none font-bold sm:text-5xl">
                    {tier}
                  </span>
                  <span className="text-[10px] font-semibold tracking-widest uppercase opacity-90 sm:text-sm">
                    Tier
                  </span>
                  <span className="my-1 h-px w-6 bg-current opacity-60 sm:w-10" />
                  <span className="h-4 w-5 rounded-sm bg-current opacity-30 motion-safe:animate-pulse" />
                </div>
              </div>
              <div className="grid min-w-0 flex-1 grid-cols-2 content-start gap-x-3 gap-y-5 sm:grid-cols-4 sm:gap-x-4 sm:gap-y-6 lg:grid-cols-5">
                {Array.from({ length: cardCount }, (_, i) => (
                  <div key={i} className="flex flex-col gap-2">
                    <Skeleton className="aspect-2/3 w-full rounded-lg" />
                    <div className="flex items-center gap-0.5 px-0.5">
                      {Array.from({ length: 5 }, (_, s) => (
                        <Skeleton
                          key={s}
                          className="size-3.5 rounded-sm sm:size-4"
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
        <span className="sr-only">Loading…</span>
      </div>
    </>
  );
}
