import { CalendarCheck, Check, Mic, QrCode } from 'lucide-react';
import { COUNTRIES, type CountryCode } from '@/lib/countries';

/**
 * Coded product UI for the hero (no stock photos): a QR table menu on a phone plus a Voice
 * Receptionist booking card. Prices use the visitor's country currency. Illustrative only,
 * so the whole figure is described once for assistive tech and the pieces are hidden.
 */
export function ProductCollage({ country }: { country: CountryCode }) {
  const { locale, currency } = COUNTRIES[country];
  const money = (n: number) => new Intl.NumberFormat(locale, { style: 'currency', currency }).format(n);

  return (
    <figure
      role="img"
      aria-label="Illustrative examples of Scalric products: a QR table menu with pay at table, and an AI voice receptionist booking a 9:30 am appointment."
      className="relative mx-auto h-[28rem] w-full max-w-[22rem]"
    >
      {/* Phone: Order Online */}
      <div aria-hidden className="absolute right-0 top-0 w-[14.5rem] rounded-[2rem] border-[6px] border-ink-900 bg-white p-4 text-ink-900 shadow-[0_30px_70px_-25px_rgb(0_0_0/0.7)]">
        <div className="mb-3 flex items-center justify-between text-[0.7rem] font-bold text-ink-500">
          <span className="flex items-center gap-1.5">
            <QrCode className="size-3.5 text-brand-600" /> Table 12
          </span>
          <span>Order Online</span>
        </div>
        <ul className="space-y-2.5 text-[0.78rem]">
          {[
            { n: 'Sourdough loaf', note: 'Contains gluten', p: 6.5 },
            { n: 'Almond croissant', note: 'Contains nuts', p: 4.2 },
            { n: 'Flat white', note: 'Dairy', p: 3.8 },
          ].map((i) => (
            <li key={i.n} className="flex items-start justify-between gap-2 rounded-lg bg-surface px-2.5 py-2">
              <span>
                <b className="block leading-tight">{i.n}</b>
                <span className="text-[0.65rem] text-ink-500">{i.note}</span>
              </span>
              <b className="tabular-nums">{money(i.p)}</b>
            </li>
          ))}
        </ul>
        <div className="mt-3 rounded-lg bg-brand-600 py-2.5 text-center text-[0.75rem] font-bold text-white">
          View cart, pay at table
        </div>
      </div>

      {/* Card: Voice Receptionist */}
      <div aria-hidden className="absolute bottom-0 left-0 w-[15rem] rounded-2xl bg-white p-4 text-ink-900 shadow-[0_30px_70px_-25px_rgb(0_0_0/0.7)]">
        <div className="mb-2.5 flex items-center gap-2 text-[0.7rem] font-bold text-ink-500">
          <span className="grid size-6 place-items-center rounded-full bg-brand-600 text-white">
            <Mic className="size-3.5" />
          </span>
          Voice Receptionist · 9:12 pm
        </div>
        <p className="rounded-xl rounded-tl-sm bg-surface p-2.5 text-[0.76rem] leading-snug">
          <b>Caller:</b> I have a toothache. Can I come in tomorrow?
        </p>
        <p className="mt-2 flex items-center gap-2 rounded-xl bg-brand-50 p-2.5 text-[0.76rem] font-bold text-brand-700">
          <CalendarCheck className="size-4 shrink-0" /> Booked: tomorrow, 9:30 am
          <Check className="ml-auto size-4 shrink-0" />
        </p>
      </div>
    </figure>
  );
}
