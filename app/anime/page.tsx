import { ArrowUpDown, Rows3 } from "lucide-react";
import Header from "../header";
import Link from "next/link";
import RecordsListAnime from "@/components/records/records-list-top-anime";
import { buttonVariants } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/server";
import { parsePage } from "@/lib/config";
import { RecordsListSkeleton } from "@/components/records/records-list-skeleton";
import { Suspense } from "react";

export default async function AnimePage({
  searchParams,
}: {
  searchParams?: Promise<{
    page?: string;
  }>;
}) {
  const { page } = (await searchParams) || {};
  const currentPage = parsePage(page);

  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  const user = data?.claims;

  return (
    <div>
      <Header />
      <main id="main-content" className="flex flex-col space-y-4 mb-auto">
        <div className="flex items-center justify-between gap-4">
          <h1 className="text-balance">Finished Anime in Order of Interest</h1>
          <div className="flex shrink-0 items-center gap-2">
            <Link
              href="/anime/tier"
              className={buttonVariants({ variant: "outline", size: "sm" })}
            >
              <Rows3 strokeWidth={2} />
              Tier List
            </Link>
            {user && (
              <Link
                href="/anime/sort"
                className={buttonVariants({ variant: "outline", size: "sm" })}
              >
                <ArrowUpDown strokeWidth={2} />
                Sort
              </Link>
            )}
          </div>
        </div>
        <Suspense key={currentPage} fallback={<RecordsListSkeleton />}>
          <RecordsListAnime currentPage={currentPage} />
        </Suspense>
      </main>
    </div>
  );
}
