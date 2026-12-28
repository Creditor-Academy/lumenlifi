import Head from 'next/head';
import Header from '../../components/common/Header';
import PageMeta from '../../components/seo/PageMeta';
import Footer from '../../components/common/Footer';
import WhatIsLiFiHero from '../../components/sections/what-is-lifi/WhatIsLiFiHero';
import HowLiFiWorksSection from '../../components/sections/what-is-lifi/HowLiFiWorksSection';
import WhatIsLiFiGuide, { whatIsLiFiFaqs } from '../../components/sections/what-is-lifi/WhatIsLiFiGuide';
import FinalCTASection from '../../components/sections/home/FinalCTASection';
import { faqSchema } from '../../lib/schema';


export default function WhatIsLiFiPage() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-white antialiased font-sans text-[#0D2240]">
      <PageMeta
        title="What Is LiFi? | Light Fidelity Technology Explained | Lumen LiFi"
        description="Learn what LiFi (Light Fidelity) is, how it sends data using light, and how it compares to Wi-Fi in speed, security and reliability."
        path="/what-is-lifi"
        image="/images/about/about_L.webp"
        crumbs={[
          { name: 'Home', path: '/' },
          { name: 'What is LiFi', path: '/what-is-lifi' },
        ]}
        jsonLd={faqSchema(whatIsLiFiFaqs)}
      />
      <Head>
        <meta
          name="keywords"
          content="what is LiFi, light fidelity, LiFi vs Wi-Fi, how LiFi works, visible light communication, VLC, LumenFi, Lumen LiFi"
        />
      </Head>

      <Header />

      <main className="flex-grow">
        <WhatIsLiFiHero />
        <HowLiFiWorksSection />
        <WhatIsLiFiGuide />
        <FinalCTASection />
      </main>

      <Footer />
    </div>
  );
}
