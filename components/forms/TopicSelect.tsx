'use client';

import {
  Boxes,
  Briefcase,
  Handshake,
  LifeBuoy,
  MessageCircle,
  Newspaper,
  ShieldCheck,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import { SelectBox } from '@/components/forms/SelectBox';
import { CONTACT_TOPICS, type ContactTopic } from '@/lib/api-client/contact';

const LOOK: Record<ContactTopic, { Icon: LucideIcon; hint: string }> = {
  products: { Icon: Boxes, hint: 'Which product fits, pricing or a demo' },
  services: { Icon: Wrench, hint: 'Custom builds, integration and AI advice' },
  support: { Icon: LifeBuoy, hint: 'Help with an account you already have' },
  partnership: { Icon: Handshake, hint: 'Technology, reseller or referral ideas' },
  media: { Icon: Newspaper, hint: 'Press questions and brand files' },
  security: { Icon: ShieldCheck, hint: 'Report a weakness privately' },
  careers: { Icon: Briefcase, hint: 'Roles, hiring and applications' },
  other: { Icon: MessageCircle, hint: 'Anything that does not fit above' },
};

const OPTIONS = CONTACT_TOPICS.map(({ value, label }) => {
  const { Icon, hint } = LOOK[value];
  return { value, label, hint, visual: <Icon className="size-5" strokeWidth={1.75} /> };
});

/** The contact form's topic dropdown. */
export function TopicSelect(props: {
  id: string;
  labelId: string;
  value: string;
  onChange: (value: string) => void;
  invalid: boolean;
  describedBy?: string;
}) {
  return (
    <SelectBox
      {...props}
      name="topic"
      options={OPTIONS}
      placeholder="Choose a topic"
      placeholderVisual={<MessageCircle className="size-5" strokeWidth={1.75} />}
      required
    />
  );
}
