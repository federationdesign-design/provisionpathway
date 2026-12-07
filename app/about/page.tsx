import type { Metadata } from 'next';
import Band from '../../components/Band';
import ImageText from '../../components/ImageText';
import ClosingCta from '../../components/ClosingCta';
import { aboutIntro, aboutWhatWeDo, aboutMeta } from '../../content/about';
import { closingCta } from '../../content/homepage';

export const metadata: Metadata = {
  title: aboutMeta.title,
  description: aboutMeta.description,
};

export default function AboutPage() {
  return (
    <main>
      <Band
        as="h1"
        headline={aboutIntro.headline}
        paragraphs={aboutIntro.paragraphs}
        ruleAbove
        wideText
      />
      <ImageText
        heading={aboutWhatWeDo.heading}
        paragraphs={aboutWhatWeDo.paragraphs}
        image={aboutWhatWeDo.image}
        imageAlt={aboutWhatWeDo.imageAlt}
      />
      <ClosingCta headline={closingCta.headline} />
    </main>
  );
}
