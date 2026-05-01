import Image from "next/image";
import { FileText, Sparkles } from "lucide-react";
import { imageAssets } from "@/lib/constants";

export function HeroVisual() {
  return (
    <div className="relative min-h-[520px] overflow-hidden rounded-[2rem] border border-ink/10 bg-white p-4 shadow-soft">
      <div className="grid h-full min-h-[488px] gap-4 md:grid-cols-[0.92fr_1.08fr]">
        <div className="relative overflow-hidden rounded-[1.5rem] bg-ink">
          <Image
            src={imageAssets.familyPhoto}
            alt="Black-and-white family photograph used as an old photo restoration example"
            fill
            className="object-cover opacity-80 grayscale"
            sizes="(min-width: 1024px) 360px, 100vw"
            priority
          />
          <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-ink/82 p-4 text-white backdrop-blur">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-parchment">
              Before
            </p>
            <p className="mt-1 text-sm text-white/78">
              Fading, scratches, and low contrast.
            </p>
          </div>
        </div>

        <div className="grid gap-4">
          <div className="relative overflow-hidden rounded-[1.5rem] bg-moss">
            <Image
              src={imageAssets.familyPhoto}
              alt="Enhanced family photograph preview representing restored photo work"
              fill
              className="object-cover contrast-125 saturate-150 sepia-[0.25]"
              sizes="(min-width: 1024px) 420px, 100vw"
              priority
            />
            <div className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-white/92 px-3 py-2 text-xs font-semibold text-ink shadow-soft">
              <Sparkles aria-hidden="true" className="h-4 w-4 text-brass" />
              Restored preview
            </div>
          </div>

          <div className="rounded-[1.5rem] border border-ink/10 bg-paper p-5">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-white">
                <FileText aria-hidden="true" className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-semibold text-ink">Document cleanup</p>
                <p className="text-sm text-ink/62">OCR, transcription, searchable PDF</p>
              </div>
            </div>
            <div className="mt-5 rounded-2xl bg-white p-4 font-serif text-lg leading-8 text-ink shadow-sm">
              <p>Dear family,</p>
              <p className="mt-2 text-ink/76">
                The original letter has been converted into readable digital text...
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

