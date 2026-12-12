import { SectionHeading, SectionWash } from '@/components/ui/SectionHeading';
import Link from 'next/link';
import {
  ArrowRight,
  CalendarCheck,
  Check,
  FileText,
  PhoneCall,
  Repeat,
  type LucideIcon,
} from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { localHref } from '@/lib/countries/href';
import type { CountryCode } from '@/lib/countries';
import { CapabilityScene, type SceneStep } from './CapabilityScene';
import { CapabilityTabs } from './CapabilityTabs';

interface Capability {
  id: string;
  tab: string;
  Icon: LucideIcon;
  /** H3. Written around what people search for, in plain words. */
  title: string;
  text: string;
  points: string[];
  link: { label: string; href: string };
  steps: SceneStep[];
  panel: string;
}

const ROWS: Capability[] = [
  {
    id: 'bookings',
    tab: 'Bookings',
    Icon: CalendarCheck,
    title: 'Online booking software that keeps your calendar full',
    text: 'Take appointments, classes and reservations online, day and night. Customers, payments and messages sit in one record, so there are fewer double bookings and fewer no-shows to chase.',
    points: [
      'Online booking and scheduling, 24 hours a day',
      'Calendar, records and payments in one place',
      'Built around the terms and workflows of your industry',
    ],
    link: { label: 'Explore Scalric Clinic', href: '/products/healthcare-medical/scalric-clinic/' },
    steps: [
      {
        slug: 'scalric-clinic',
        industry: 'heart-pulse',
        photo: 'industries/healthcare-medical',
        headline: 'Your day, in order',
        line: 'Every chair, patient and treatment plan on one calendar.',
        action: 'Open calendar',
        prompt: 'Show me this week’s appointments',
        chip: 'Booking confirmed',
      },
      {
        slug: 'lesson-scheduler',
        industry: 'graduation-cap',
        photo: 'featured/scalric-academy',
        headline: 'Lessons sorted',
        line: 'Weekly slots and make-up credits without the phone calls.',
        action: 'View timetable',
        prompt: 'Move Tuesday’s lessons to the afternoon',
        chip: 'Timetable updated',
      },
      {
        slug: 'reservations-and-tables',
        industry: 'utensils-crossed',
        photo: 'industries/restaurants-food',
        headline: 'Table for tonight',
        line: 'Bookings with deposits that cut no-shows.',
        action: 'Reserve a table',
        prompt: 'Hold a table for six at eight tonight',
        chip: 'Table reserved',
      },
    ],
    panel: 'from-teal-50 via-white to-sky-50',
  },
  {
    id: 'retention',
    tab: 'Reminders',
    Icon: Repeat,
    title: 'Automatic appointment reminders that bring customers back',
    text: 'Send reminders, recalls and follow-ups on schedule by text and email, then see who came back. Customer retention without writing every message by hand.',
    points: [
      'Reminders and recalls that run on their own',
      'A waitlist that refills cancelled slots',
      'Reports on which messages worked',
    ],
    link: { label: 'Explore Patient Engage', href: '/products/healthcare-medical/patient-engage/' },
    steps: [
      {
        slug: 'patient-engage',
        industry: 'heart-pulse',
        photo: 'featured/voice-receptionist',
        headline: 'Time for a check-up',
        line: 'Recalls and reminders that keep your chairs full.',
        action: 'Book a visit',
        prompt: 'Remind everyone who missed a visit this month',
        chip: 'Reminders sent',
      },
      {
        slug: 'retention-ai',
        industry: 'dumbbell',
        photo: 'featured/retention-ai',
        headline: 'We miss you',
        line: 'At-risk members flagged, with a personal check-in ready.',
        action: 'Send check-in',
        prompt: 'Which members have stopped coming?',
        chip: 'Check-in drafted',
      },
      {
        slug: 'member-app',
        industry: 'dumbbell',
        photo: 'problems/members',
        headline: 'Your next class',
        line: 'Booking, check-in and streaks in your own branded app.',
        action: 'Claim free class',
        prompt: 'Offer a free class to members who left',
        chip: 'Offer scheduled',
      },
    ],
    panel: 'from-orange-50 via-white to-amber-50',
  },
  {
    id: 'calls',
    tab: 'AI receptionist',
    Icon: PhoneCall,
    title: 'An AI receptionist that answers every call, day and night',
    text: 'Voice Receptionist picks up, answers common questions from your own information and books the appointment. Missed calls stop turning into lost customers, and your team decides what it is allowed to say.',
    points: [
      'Answers calls around the clock',
      'Books straight into your calendar',
      'Hands over to your team when it should',
    ],
    link: {
      label: 'Explore Voice Receptionist',
      href: '/products/healthcare-medical/voice-receptionist/',
    },
    steps: [
      {
        slug: 'voice-receptionist',
        industry: 'heart-pulse',
        photo: 'problems/calls',
        headline: 'Every call answered',
        line: 'The caller is booked and gets a confirmation text.',
        action: 'See booking',
        prompt: 'Book the caller in for Thursday at 10',
        chip: 'Call answered',
      },
      {
        slug: 'care-assistant',
        industry: 'heart-pulse',
        photo: 'ai-scribe-clinician',
        headline: 'Aftercare, answered',
        line: 'Replies from your clinic protocols, with a nurse on call.',
        action: 'View reply',
        prompt: 'Answer the patient’s aftercare question',
        chip: 'Question answered',
      },
      {
        slug: 'custom-order-ai',
        industry: 'utensils-crossed',
        photo: 'featured/order-online',
        headline: 'Order captured',
        line: 'Messy messages become clean orders with a deposit.',
        action: 'Send deposit link',
        prompt: 'Take a catering order by phone',
        chip: 'Order taken',
      },
    ],
    panel: 'from-rose-50 via-white to-indigo-50',
  },
  {
    id: 'paperwork',
    tab: 'Paperwork',
    Icon: FileText,
    title: 'AI scribe and billing assistants that finish the paperwork',
    text: 'AI Scribe writes the visit note while the clinician talks. Claims and Billing AI suggests codes and flags errors before a claim is sent. A person reviews every draft before it is saved.',
    points: [
      'Clinical notes drafted during the visit',
      'Claim errors caught before submission',
      'Your team reviews and approves every draft',
    ],
    link: { label: 'Explore AI Scribe', href: '/products/healthcare-medical/ai-scribe/' },
    steps: [
      {
        slug: 'ai-scribe',
        industry: 'heart-pulse',
        photo: 'scribe/listen',
        headline: 'Visit note ready',
        line: 'Drafted while you talk. You review and sign.',
        action: 'Review note',
        prompt: 'Write the visit note from this consultation',
        chip: 'Note drafted',
      },
      {
        slug: 'claims-billing-ai',
        industry: 'heart-pulse',
        photo: 'scribe/sign',
        headline: 'Claim checked',
        line: 'Possible errors flagged before you submit.',
        action: 'Fix and submit',
        prompt: 'Check this claim before it is sent',
        chip: 'Claim checked',
      },
      {
        slug: 'class-planner-ai',
        industry: 'graduation-cap',
        photo: 'industries/education-training',
        headline: 'Lesson plan drafted',
        line: 'Plans and parent summaries for you to approve.',
        action: 'Approve plan',
        prompt: 'Plan next week’s fractions lesson',
        chip: 'Plan ready',
      },
    ],
    panel: 'from-indigo-50 via-white to-sky-50',
  },
];

/**
 * Block 5b. Alternating feature rows under a pill bar (the layout Hostinger and Wix use).
 * Each row is an H3 written for a real search ("online booking software", "AI receptionist"),
 * with a short paragraph, three plain benefits and a link to the matching product page.
 * The picture on the other side rotates three product cards while a sample box types each request.
 */
export function Capabilities({ country }: { country: CountryCode }) {
  return (
    <section aria-labelledby="capabilities-h2" className="relative isolate bg-white py-12 lg:py-16">
      <SectionWash />
      <Container>
        <SectionHeading
          id="capabilities-h2"
          align="center"
          eyebrow="One platform"
          title="Booking software, reminders and AI assistants"
          highlight="in one platform"
          intro="Scalric brings appointment scheduling, customer follow-up and AI phone answering together for clinics, studios, gyms, hotels, trades and restaurants. Start with one product and add the next without moving your customers."
        />

        <CapabilityTabs tabs={ROWS.map((r) => ({ id: r.id, label: r.tab }))} />

        <div className="mt-14 space-y-20 lg:mt-20 lg:space-y-32">
          {ROWS.map((row, i) => (
            <div
              key={row.id}
              id={row.id}
              className="grid scroll-mt-40 grid-cols-[minmax(0,1fr)] items-center gap-10 lg:grid-cols-[repeat(2,minmax(0,1fr))] lg:gap-20"
            >
              <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
                <CapabilityScene steps={row.steps} panel={row.panel} />
              </div>
              <div className={i % 2 === 1 ? 'lg:order-1' : ''}>
                <span
                  aria-hidden
                  className="mb-6 grid size-12 place-items-center rounded-2xl bg-ink-950 text-white"
                >
                  <row.Icon className="size-6" strokeWidth={1.75} />
                </span>
                <h3 className="text-3xl leading-tight sm:text-4xl">{row.title}</h3>
                <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-700">{row.text}</p>
                <ul className="mt-6 max-w-xl space-y-3">
                  {row.points.map((p) => (
                    <li key={p} className="flex items-start gap-3 text-ink-900">
                      <span
                        aria-hidden
                        className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-600"
                      >
                        <Check className="size-3.5" strokeWidth={3} />
                      </span>
                      {p}
                    </li>
                  ))}
                </ul>
                <Link
                  href={localHref(country, row.link.href)}
                  className="group mt-9 flex max-w-xl items-center justify-between border-b border-ink-950/25 pb-5 text-xl font-semibold text-ink-950 transition-colors hover:border-brand-600 hover:text-brand-700"
                >
                  {row.link.label}
                  <ArrowRight
                    aria-hidden
                    className="size-6 transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
