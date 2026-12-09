import Image from "next/image";
import { RecordEditForm } from "./record-edit";
import { fetchAnilistAnime } from "@/lib/anilist";
import { notFound } from "next/navigation";
import { readRecord } from "@/lib/records";
import { toInt } from "radash";

// import type { User } from '@supabase/supabase-js'

export default async function RecordItemShort({
  year,
  slug,
  // auth = null,
}: {
  year: string;
  slug: string;
  // auth?: User | null
}) {
  const { record } = await readRecord({
    slug: slug,
    year: toInt(year),
  });

  if (!record) {
    notFound();
  }

  const anilistMedia = await fetchAnilistAnime(record.anilistid);

  return (
    <div>
      <div className="flex pb-4">
				<div>
					{record?.poster && (
						<Image
							src={`https://image.tmdb.org/t/p/w154${record.poster}`}
							alt={record?.title || 'poster'}
							width={154}
							height={231}
							className="aspect-2/3 w-12.5 shrink-0 overflow-hidden rounded-md border-2 border-gray-900 bg-gray-800 object-cover"
							unoptimized={true}
						/>
					)}
				</div>
				<div className="px-2 py-2">
					<h1 className="flex items-start justify-between gap-2 text-2xl md:justify-start font-light">
						{record?.title}
					</h1>
					<p className="text-sm text-gray-400">{record?.year && record.year}</p>
				</div>
			</div>

      <RecordEditForm record={record} anilistMedia={anilistMedia} />
    </div>
  );
}
