import Image from "next/image";
import { AboutProfile } from "@/components/about-profile";

function PortraitSticker() {
  return (
    <figure className="w-full max-w-64 justify-self-center">
      <Image
        src="/images/portrait-sticker.png"
        alt="Black-and-white portrait, smiling, printed on a round peeling sticker"
        width={524}
        height={537}
        priority
        sizes="(min-width: 1024px) 256px, 40vw"
        className="h-auto w-full -rotate-3 drop-shadow-[6px_8px_0_rgba(0,0,0,0.65)]"
      />
    </figure>
  );
}

export function Introduction() {
  return (
    <div className="grid grid-cols-[minmax(0,2fr)_minmax(0,5fr)] items-start gap-4 sm:gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,3fr)]">
      <PortraitSticker />
      <AboutProfile />
    </div>
  );
}
