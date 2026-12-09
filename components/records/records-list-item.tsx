"use client";

import { MessageCircle, ThumbsUp } from "lucide-react";

import { Button } from "../ui/button";
import { Database } from "@/lib/database.types";
import Image from "next/image";
import Link from "next/link";
import { StarRating } from "../StarRating";
import { TierBadge } from "../TierBadge";
import { useEffect, useId, useRef, useState } from "react";

export default function RecordListItem({
  record,
  listBadge = true,
  preload = false,
}: {
  record: Database["public"]["Tables"]["records"]["Row"];
  listBadge?: boolean;
  /** Preload the poster (first rows, likely the LCP image) */
  preload?: boolean;
}) {
  const [reviewOpen, setOpenReview] = useState(false);
  const reviewId = useId();
  const reviewRef = useRef<HTMLDivElement>(null);

  // Sync React state when browser Find-in-Page reveals a hidden="until-found" review
  useEffect(() => {
    const el = reviewRef.current;
    if (!el) return;
    const onBeforeMatch = () => setOpenReview(true);
    el.addEventListener("beforematch", onBeforeMatch);
    return () => el.removeEventListener("beforematch", onBeforeMatch);
  }, []);

  if (!record) return null;

  return (
    <>
      <div className="py-4 first:pt-0">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
          <div className="flex gap-4">
            <div className="relative flex shrink-0 flex-col">
              {record.poster ? (
                <Image
                  src={`https://image.tmdb.org/t/p/w185${record.poster}`}
                  alt={record.title || "poster"}
                  width={185}
                  height={278}
                  className="aspect-2/3 w-36 shrink-0 overflow-hidden rounded-lg bg-muted object-cover"
                  unoptimized={true}
                  preload={preload}
                  fetchPriority={preload ? "high" : undefined}
                />
              ) : (
                <div className="aspect-2/3 w-36 shrink-0 rounded-lg bg-muted" />
              )}
              <TierBadge tier={record.tier} />

              {listBadge && (record.sort_order_movie || record.sort_order_series) && (
                <div className="absolute bottom-3 -left-2 -rotate-6">
                  <span className="rounded-md p-1.5 text-white flex items-center bg-yellow-400 shadow-yellow-500/50 shadow-lg">
                    <ThumbsUp strokeWidth={2} className="text-background" />
                  </span>
                </div>
              )}
            </div>
            <div className="flex w-full flex-col">
              <div className="flex items-start justify-between gap-2 pt-4 sm:justify-start">
                <Link
                  href={`/${record.mediatype}/${record.year}/${record.slug}`}
                  className="-ml-1 rounded-md px-1.5 py-0.5 focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                >
                  <h2 className="text-xl sm:text-2xl font-light">
                    {record.title}
                  </h2>
                </Link>
              </div>
              <p className="text-sm text-gray-400">{record.year}</p>

              {(record.recommendation || record.review) && (
                <div className="mt-auto hidden items-center gap-2 pb-4 sm:flex">
                  {record.recommendation && (
                    <p className={`quote`}>{record.recommendation}</p>
                  )}

                  {record.review && (
                    <Button
                      onClick={() => setOpenReview(!reviewOpen)}
                      aria-expanded={reviewOpen}
                      aria-controls={reviewId}
                      variant={"outline"}
                      className="gap-1"
                    >
                      <MessageCircle strokeWidth={2} className="h-6 w-6" />
                      More…
                    </Button>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-col">
            <StarRating rating={record.rating || 0} />
          </div>

          {(record.recommendation || record.review) && (
            <div
              className={`flex items-center justify-between gap-2 pt-2 sm:hidden`}
            >
              {record.recommendation && (
                <p className={`quote gap-2`}>{record.recommendation}</p>
              )}
              {record.review && (
                <Button
                  onClick={() => setOpenReview(!reviewOpen)}
                  aria-expanded={reviewOpen}
                  aria-controls={reviewId}
                  variant={"ghost"}
                >
                  <MessageCircle strokeWidth={2} className="h-6 w-6" />
                  More…
                </Button>
              )}
            </div>
          )}
        </div>
        {record.review && (
          <div
            ref={reviewRef}
            id={reviewId}
            {...(!reviewOpen
              ? ({ hidden: "until-found" } as Record<string, unknown>)
              : {})}
          >
            <p className="review-panel mt-4 block whitespace-pre-line break-words rounded-md bg-muted px-4 py-3">
              {record.review}
            </p>
          </div>
        )}
      </div>
    </>
  );
}
