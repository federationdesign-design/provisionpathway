import type { Metadata } from 'next';
import Band from '../../components/Band';
import ClosingCta from '../../components/ClosingCta';
import ServiceCards from '../../components/ServiceCards';
import ServiceDetail from '../../components/ServiceDetail';
import { closingCta } from '../../content/homepage';
import { services, servicesIntro, servicesLabels, servicesMeta } from '../../content/services';

export const metadata: Metadata = {
  title: servicesMeta.title,
  description: servicesMeta.description,
  alternates: { canonical: '/services' },
};

// All three services on one page: the introduction, a card for each linking
// to its section, each service in full, then the closing call to action.
export default function ServicesPage() {
  return (
    <main>
      <Band
        as="h1"
        headline={servicesIntro.headline}
        paragraphs={servicesIntro.paragraphs}
        ruleAbove
        wideText
      />
      <ServiceCards
        heading={servicesLabels.cardsHeading}
        linkLabel={servicesLabels.cardLink}
        services={services}
      />
      {services.map((service, i) => (
        <ServiceDetail
          service={service}
          labels={servicesLabels}
          tinted={i % 2 === 1}
          key={service.id}
        />
      ))}
      <ClosingCta headline={closingCta.headline} />
    </main>
  );
}
