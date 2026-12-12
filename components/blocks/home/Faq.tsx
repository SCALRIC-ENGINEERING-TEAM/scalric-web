import { FaqBlock } from '@/components/blocks/shared/FaqBlock';
import { HOME_FAQ } from '@/lib/site/home-content';
import type { CountryCode } from '@/lib/countries';

/** Block 12. The home page's common questions. */
export function Faq({ country }: { country: CountryCode }) {
  return (
    <FaqBlock
      country={country}
      id="faq"
      eyebrow={HOME_FAQ.eyebrow}
      title="Questions owners"
      highlight="ask before they start"
      intro={HOME_FAQ.intro}
      items={HOME_FAQ.items}
      help={HOME_FAQ.help}
    />
  );
}
