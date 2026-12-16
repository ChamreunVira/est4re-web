import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ShieldCheck, SlidersHorizontal, Headphones } from 'lucide-react';
import { AppContainer } from '@/components/Container';
import { Button } from '@/components/ui/button';
import profile from '@/public/assets/ChamreunVira.png';

const STATS = [
  { label: 'Curated SKUs', value: '150+' },
  { label: 'Phnom Penh Delivery', value: 'Same-Day' },
  { label: 'Local Warranty', value: '100% Verified' },
];

const VALUES = [
  {
    step: '01',
    icon: SlidersHorizontal,
    title: 'Considered Curation',
    description: 'We don’t stock everything—only dependable, verified hardware that improves your daily workflows.',
  },
  {
    step: '02',
    icon: ShieldCheck,
    title: 'Honest Transparency',
    description: 'Accurate stock levels, honest specs, and clear pricing with no hidden checkout fees.',
  },
  {
    step: '03',
    icon: Headphones,
    title: 'Customer-First Support',
    description:
      'Local assistance right here in Phnom Penh, with straightforward return policies and real human replies.',
  },
];

export default function AboutPage() {
  return (
    <main className="min-h-[75vh] py-12 sm:py-20">
      <AppContainer>
        {/* Hero Section */}
        <section className="grid items-center gap-12 md:grid-cols-12 lg:gap-16">
          <div className="max-w-xl space-y-6 md:col-span-7">
            <div className="inline-flex items-center gap-2 border-l-2 border-[#C8102E] pl-3">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C8102E]">About eStore</span>
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl md:text-5xl/tight">
              Thoughtful technology, curated for everyday clarity.
            </h1>

            <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
              eStore was created out of a desire for a cleaner, more reliable shopping experience. We offer a tight,
              considered collection of gear for creators, engineers, and everyday tech enthusiasts across Cambodia.
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <Button asChild size="lg" className="rounded-md bg-[#C8102E] font-semibold hover:bg-[#a50d26]">
                <Link href="/products" className="gap-2">
                  Browse Catalog <ArrowRight size={16} />
                </Link>
              </Button>
              <Button
                variant="outline"
                size="lg"
                asChild
                className="rounded-md border-slate-300 text-slate-800 hover:border-[#C8102E] hover:bg-red-50 hover:text-[#C8102E]"
              >
                <Link href="/contact">Get in Touch</Link>
              </Button>
            </div>

            {/* Key Metrics Strip */}
            <dl className="grid grid-cols-3 gap-4 border-t border-slate-200 pt-6">
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <dd className="text-lg font-extrabold tracking-tight text-slate-950 sm:text-xl">{stat.value}</dd>
                  <dt className="mt-0.5 text-xs text-slate-500">{stat.label}</dt>
                </div>
              ))}
            </dl>
          </div>

          {/* Image Frame */}
          <div className="md:col-span-5">
            <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-md border border-slate-200 bg-slate-50 p-6 sm:p-10">
              {/* Subtle architectural grid lines */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-position-[2rem_2rem] opacity-40"
              />
              <Image
                src={profile}
                alt="eStore featured hardware showcase"
                width={600}
                height={600}
                className="relative z-10 h-auto w-full max-w-sm object-contain transition-transform duration-300 hover:scale-[1.02]"
                priority
              />
            </div>
          </div>
        </section>

        {/* Guiding Principles */}
        <section className="mt-20 border-t border-slate-200 pt-16 sm:mt-28">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-xl">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C8102E]">Our Principles</span>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                Less noise. More dependable essentials.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-slate-500">
              Technology should seamlessly support you. Here is the promise we stand by every time you place an order.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="group relative flex flex-col justify-between rounded-md border border-slate-200 bg-white p-6 transition-colors hover:border-[#C8102E]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex size-10 items-center justify-center rounded-sm border border-red-100 bg-red-50 text-[#C8102E]">
                        <Icon className="size-5" />
                      </div>
                      <span className="font-mono text-xs font-semibold text-slate-400 group-hover:text-[#C8102E]">
                        {val.step}
                      </span>
                    </div>
                    <h3 className="mt-5 text-base font-bold text-slate-900">{val.title}</h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">{val.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </AppContainer>
    </main>
  );
}
