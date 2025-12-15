import { PAGES } from "@/app/config/pages.config";
import type { ITweet } from "@/src/shared/types/tweet.interface";
import Image from "next/image";
import Link from "next/link";

interface Props {
  tweet: ITweet;
}

export function Tweet({ tweet }: Props) {
  return (
    <div className="border-white/10 rounded-xl p-4 bg-black text-white shadow-md">
      <div className="flex item-center gap-3 mb-2">
        <Image src="/x-logo.svg" alt="X-Logo" width={24} height={24} />
        <Link href={PAGES.PROFILE(tweet.author)} className="font-semibold">
          @{tweet.author}
        </Link>
      </div>
      <p className="text-white/90">{tweet.text}</p>
    </div>
  );
}
