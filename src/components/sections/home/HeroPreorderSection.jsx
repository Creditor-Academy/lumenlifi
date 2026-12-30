import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import PreorderLink from '../../common/PreorderLink';

const inter = { fontFamily: 'var(--font-inter, Inter), ui-sans-serif, system-ui, sans-serif' };

export default function HeroPreorderSection() {
  return (
    <section
      id="hero-preorder"
      className="relative w-full bg-[#EBF5FF] px-4 py-12 sm:px-8 sm:py-16 lg:py-20"
      aria-label="Lumen LiFi: WiFi 7 and LiFi"
    >
      <div className="mx-auto max-w-[1520px]">
        <div className="overflow-hidden rounded-2xl border border-[#0D2240]/8 bg-white shadow-[0_20px_60px_rgba(13,34,64,0.08)] sm:rounded-3xl">
          <Image
            src="/images/hero/wifiandlifi.webp"
            alt="Lumen LiFi Wireless: WiFi 7 and LiFi connected together for one seamless experience"
            width={1920}
            height={1080}
            sizes="(max-width: 1520px) 100vw, 1520px"
            className="h-auto w-full"
          />
        </div>

        <div className="mt-8 flex justify-center sm:mt-10">
          <PreorderLink
            className="inline-flex min-h-[3.25rem] items-center justify-center gap-2 rounded-full bg-[#0D2240] px-8 text-base !font-normal !text-white transition-opacity hover:opacity-90"
            style={inter}
          >
            Pre order now
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
          </PreorderLink>
        </div>
      </div>
    </section>
  );
}
