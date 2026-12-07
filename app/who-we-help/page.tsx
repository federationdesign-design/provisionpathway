import type { Metadata } from 'next';
import Band from '../../components/Band';
import ClosingCta from '../../components/ClosingCta';
import WhoItsFor from '../../components/WhoItsFor';
import YoungPersonProfile from '../../components/YoungPersonProfile';
import { closingCta } from '../../content/homepage';
import {
  commonBarriers,
  profile,
  whoItsFor,
  whoWeHelpIntro,
  whoWeHelpMeta,
} from '../../content/whoWeHelp';

export const metadata: Metadata = {
  title: whoWeHelpMeta.title,
  description: whoWeHelpMeta.description,
  alternates: { canonical: '/who-we-help' },
};

export default function WhoWeHelpPage() {
  return (
    <main>
      <Band
        as="h1"
        headline={whoWeHelpIntro.headline}
        paragraphs={whoWeHelpIntro.paragraphs}
        ruleAbove
        wideText
      />
      <WhoItsFor forWhom={whoItsFor} barriers={commonBarriers} />
      <YoungPersonProfile profile={profile} />
      <ClosingCta headline={closingCta.headline} />
    </main>
  );
}
