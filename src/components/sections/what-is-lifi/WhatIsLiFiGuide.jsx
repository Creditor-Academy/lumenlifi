import Link from 'next/link';

const geist = { fontFamily: 'var(--font-geist-sans), Geist Sans, sans-serif' };
const inter = { fontFamily: 'var(--font-inter, Inter), ui-sans-serif, system-ui, sans-serif' };

const linkClass =
  '!font-normal text-[var(--lumen-cyan)] underline decoration-[var(--lumen-cyan)]/40 underline-offset-[3px] transition-colors hover:text-[#EBF5FF]';

export const whatIsLiFiFaqs = [
  {
    q: 'What does LiFi stand for?',
    a: 'LiFi stands for Light Fidelity.',
  },
  {
    q: 'Is LiFi the same as WiFi?',
    a: 'No. WiFi uses radio waves. LiFi uses light. They work differently and are designed to complement each other.',
  },
  {
    q: 'Does LiFi work through walls?',
    a: 'No. Light does not pass through walls, so a LiFi signal stays in the room where the light is.',
  },
  {
    q: 'Do I need a special receiver?',
    a: 'Yes. LiFi needs a compatible receiver on the device. Devices without one keep using WiFi.',
  },
  {
    q: 'Can LiFi replace my WiFi?',
    a: 'Not on its own. LiFi works room by room, so Lumen LiFi pairs it with WiFi 7 for the rest of the home.',
  },
];

const readingLinks = [
  {
    href: '/blogs/how-does-a-light-bulb-send-internet-data',
    label: 'How does a light bulb send internet data?',
  },
  {
    href: '/blogs/lifi-myths-debunked',
    label: 'LiFi myths debunked',
  },
  {
    href: '/blogs/lifi-use-cases-gaming-streaming-controlled-connectivity',
    label: 'LiFi use cases: gaming, streaming and private rooms',
  },
  {
    href: '/blogs/wifi-7-and-lifi-in-one-lamp-how-it-works',
    label: 'WiFi 7 and LiFi in one lamp',
  },
];

function GuideHeading({ children }) {
  return (
    <h2
      className="!m-0 !text-[clamp(2rem,4.5vw,3.25rem)] !font-normal leading-[1.1] tracking-[-0.03em] text-[#EBF5FF]"
      style={geist}
    >
      {children}
    </h2>
  );
}

function GuideText({ children, className = '' }) {
  return (
    <p
      className={`!m-0 !text-sm !font-normal leading-relaxed text-white/70 sm:!text-base ${className}`}
      style={inter}
    >
      {children}
    </p>
  );
}

export default function WhatIsLiFiGuide() {
  return (
    <section
      id="lifi-guide"
      className="relative w-full overflow-hidden border-t border-white/10 py-16 sm:py-20 lg:py-24"
      style={{ backgroundColor: '#0D2240' }}
    >
      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="mx-auto flex max-w-3xl flex-col gap-14 sm:gap-16">
          <div>
            <GuideHeading>LiFi in plain words</GuideHeading>
            <GuideText className="!mt-4">
              LiFi, short for Light Fidelity, sends data with light. An LED light switches on and off
              far faster than the eye can see. A small receiver on your device reads those changes and
              turns them back into data. To you, the light just looks steady.
            </GuideText>
          </div>

          <div>
            <GuideHeading>LiFi and WiFi: two lanes, one home</GuideHeading>
            <GuideText className="!mt-4">
              WiFi uses radio waves and covers the whole home, because radio signals pass through walls.
              LiFi uses light and works room by room, because light does not pass through walls. Lumen
              LiFi pairs them: WiFi for the whole home, and LiFi for the room where you want a steadier,
              more private connection.
            </GuideText>
            <GuideText className="!mt-4">
              Keep reading:{' '}
              <span className="mt-3 flex flex-col items-start gap-2.5">
                {readingLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    prefetch={false}
                    className={linkClass}
                    style={inter}
                  >
                    {item.label}
                  </Link>
                ))}
              </span>
            </GuideText>
          </div>

          <div>
            <GuideHeading>What you need to use LiFi</GuideHeading>
            <GuideText className="!mt-4">
              You need a LiFi light, such as the{' '}
              <Link href="/lifi-lamp" prefetch={false} className={linkClass} style={inter}>
                LiFi Lamp
              </Link>, and a compatible receiver on your device. The light needs a clear line to the receiver.
              Devices without a receiver keep using WiFi 7 from the Lamp.
            </GuideText>
          </div>

          <div>
            <GuideHeading>Where LiFi fits best</GuideHeading>
            <GuideText className="!mt-4">
              LiFi suits a single room where you want a steady, uncongested connection and your devices
              stay put for a while: a home office, a gaming setup, a media room or a bedroom.
            </GuideText>
          </div>

          <div>
            <GuideHeading>Frequently asked questions</GuideHeading>
            <div className="mt-8 flex flex-col gap-8">
              {whatIsLiFiFaqs.map((item) => (
                <div key={item.q}>
                  <h3
                    className="!m-0 !text-[clamp(1.35rem,2.5vw,1.75rem)] !font-normal leading-snug tracking-[-0.02em] text-[#EBF5FF]"
                    style={geist}
                  >
                    {item.q}
                  </h3>
                  <GuideText className="!mt-3">{item.a}</GuideText>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
