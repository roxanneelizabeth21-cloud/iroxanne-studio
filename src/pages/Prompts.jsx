import { useEffect, useState } from 'react';
import { ArrowRight, Check, Copy } from 'lucide-react';
import SiteNav from '@/components/home/SiteNav';
import SiteFooter from '@/components/home/SiteFooter';

const BASE44_AFFILIATE_URL = 'https://base44.pxf.io/c/7768369/2049275/25619?trafcat=lp';

// Newest first. Each episode or video adds one entry here.
const PROMPTS = [
  {
    id: 'salon-booking',
    title: 'Salon booking app',
    from: "From Penny's salon, Sunday Studio",
    prompt: `Build a booking app for a small hair salon called [Salon Name].

Clients can:
- Browse services with price and length
- Pick a stylist and an open time
- Book, reschedule or cancel from "My Appointments"

The owner can:
- See today's appointments on one dashboard
- Manage services, stylists, work hours and days off
- See each client's visit history

Send each client an email reminder the day before, with a link to cancel or reschedule.

Warm, clean design. Works well on phones.`,
  },
];

function PromptCard({ item }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(item.prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: the text stays selectable below */
    }
  }

  return (
    <article id={item.id} className="rounded-2xl border border-[#203d39]/15 bg-card p-5 md:p-6 scroll-mt-24">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl">{item.title}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{item.from}</p>
        </div>
        <button
          type="button"
          onClick={copy}
          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#203d39] px-5 text-sm font-semibold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
          {copied ? 'Copied' : 'Copy prompt'}
        </button>
      </div>
      <pre className="mt-4 whitespace-pre-wrap rounded-xl border border-[#203d39]/10 bg-[#f4f1e8] p-4 text-[14.5px] leading-relaxed text-[#203d39]" style={{ fontFamily: "'Inter', sans-serif" }}>
        {item.prompt}
      </pre>
    </article>
  );
}

export default function Prompts() {
  useEffect(() => {
    document.title = 'Free App Prompts | iRoxanne Studio';
  }, []);

  return (
    <div className="studio-public min-h-screen bg-background text-foreground">
      <SiteNav />
      <main className="pt-[72px]">
        <section className="bg-[#e6eee5] text-[#203d39]">
          <div className="mx-auto max-w-3xl px-5 md:px-8 py-8">
            <p className="text-sm tracking-widest text-[#756130]">FREE PROMPTS</p>
            <h1 className="font-display text-4xl md:text-5xl mt-3">Build it yourself, or let me build it for you.</h1>
            <p className="mt-4 max-w-xl leading-relaxed text-[#4f665f]">
              These are the prompts behind the apps in my videos. Copy one, paste it into Base44, and make it your own.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-3xl px-5 md:px-8 py-8 space-y-6">
          <div className="rounded-2xl border border-[#203d39]/15 p-5 md:p-6">
            <h2 className="font-display text-2xl">How to use a prompt</h2>
            <ol className="mt-3 list-decimal space-y-1 pl-5 text-[15.5px] leading-relaxed text-muted-foreground">
              <li>Copy the prompt below.</li>
              <li>Open Base44, the platform I build on, and start a new app.</li>
              <li>Paste the prompt, swap in your business name, and let it build.</li>
            </ol>
            <a
              href={BASE44_AFFILIATE_URL}
              target="_blank"
              rel="sponsored noopener noreferrer"
              className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full border border-[#203d39] px-5 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              Try Base44 free<span className="sr-only"> (opens in a new tab)</span> <ArrowRight className="h-4 w-4" />
            </a>
            <p className="mt-3 text-sm text-muted-foreground">
              Disclosure: this is an affiliate link. I may earn a commission if you sign up, at no cost to you. You are welcome to sign up without it.
            </p>
          </div>

          {PROMPTS.map((item) => <PromptCard key={item.id} item={item} />)}

          <div className="rounded-2xl bg-[#e6eee5] p-6 text-[#203d39]">
            <h2 className="font-display text-2xl">Rather have it built for you?</h2>
            <p className="mt-2 leading-relaxed text-[#4f665f]">
              I build custom apps for small businesses, in your brand and around how you actually work.
            </p>
            <a href="/quote" className="mt-4 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#E9D5A5] text-[#302634] px-7 font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4">
              Get your quote <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
