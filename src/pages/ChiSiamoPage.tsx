import { useState } from "react";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { Reveal } from "../components/Reveal";
import { TeamContact } from "../components/TeamContact";
import { FacebookIcon, InstagramIcon, TikTokIcon, YoutubeIcon } from "../components/SocialIcons";
import { brand, contact } from "../data/content";

const mapQuery = encodeURIComponent(`${contact.address}, ${contact.cap} Pratola Serra, ${contact.city}`);
const mapEmbedSrc = `https://maps.google.com/maps?q=${mapQuery}&t=h&z=17&output=embed`;

const socials = [
  { icon: InstagramIcon, href: contact.socials.instagram, label: "Instagram" },
  { icon: FacebookIcon, href: contact.socials.facebook, label: "Facebook" },
  { icon: TikTokIcon, href: "#", label: "TikTok" },
  { icon: YoutubeIcon, href: contact.socials.youtube, label: "YouTube" },
];

export function ChiSiamoPage() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    // TODO: integrate real newsletter service (Mailchimp/Resend audience/etc.)
    setSubscribed(true);
    setEmail("");
  }

  return (
    <main className="pt-24 lg:pt-32">
      {/* Sezione 1 — Storia */}
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-2 lg:px-10 lg:py-24">
        <Reveal variant="fade-left">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-teal-glow">Chi siamo</p>
          <h1 className="text-balance font-display text-3xl font-bold text-offwhite sm:text-4xl">
            La nostra storia
          </h1>
          <p className="mt-6 text-base leading-relaxed text-muted">
            Elite Nutrition Center nasce dalla passione per il benessere reale. In un mondo pieno di soluzioni
            improvvisate, offriamo percorsi professionali e personalizzati per chi vuole risultati concreti.
          </p>
        </Reveal>
        <Reveal variant="fade-right">
          <div className="aspect-[4/3] overflow-hidden rounded-3xl border border-white/10">
            <img src={brand.logo} alt={brand.name} className="h-full w-full bg-navy-panel object-contain p-16" />
          </div>
        </Reveal>
      </section>

      {/* Team (contenuto reale esistente, promosso da sezione home a questa pagina) */}
      <TeamContact />

      {/* Sezione 2 — Contatti */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
        <Reveal variant="fade-up" className="mb-10 text-center">
          <h2 className="font-display text-2xl font-bold text-offwhite sm:text-3xl">Contatti</h2>
        </Reveal>
        <div className="grid gap-8 lg:grid-cols-2">
          <Reveal variant="fade-left" className="rounded-2xl border border-gold/25 bg-white/[0.04] p-6">
            <div className="space-y-4 text-sm text-muted">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0 text-gold" />
                <span>
                  {contact.address}, {contact.cap} Pratola Serra (AV)
                </span>
              </div>
              <div className="flex items-start gap-3">
                <Mail size={18} className="mt-0.5 shrink-0 text-gold" />
                <a href={`mailto:${contact.email}`} className="hover:text-gold">
                  {contact.email}
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Phone size={18} className="mt-0.5 shrink-0 text-gold" />
                <a href={contact.phoneHref} className="hover:text-gold">
                  {contact.phone}
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Clock size={18} className="mt-0.5 shrink-0 text-gold" />
                <div>
                  <p>Lun–Ven: 09:00 – 13:00 | 15:00 – 19:00</p>
                  <p>Sab: 09:00 – 13:00</p>
                  <p>Dom: Chiuso</p>
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal variant="fade-right" className="overflow-hidden rounded-2xl border border-gold/25">
            <iframe
              title="Mappa Elite Nutrition Center"
              src={mapEmbedSrc}
              className="h-72 w-full border-0 lg:h-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </Reveal>
        </div>
      </section>

      {/* Sezione 3 — Social */}
      <section className="mx-auto max-w-7xl px-6 py-16 text-center lg:px-10">
        <Reveal variant="fade-up">
          <div className="flex justify-center gap-4">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 text-gold transition-colors hover:bg-gold hover:text-navy-deep"
              >
                <Icon size={20} />
              </a>
            ))}
          </div>
        </Reveal>
      </section>

      {/* Sezione 4 — Newsletter */}
      <section className="mx-auto max-w-2xl px-6 py-16 text-center lg:px-10 lg:py-24">
        <Reveal variant="scale-in">
          <h2 className="font-display text-2xl font-bold text-offwhite">Ricevi consigli esclusivi e offerte riservate</h2>
          {subscribed ? (
            <p className="mt-6 text-sm text-teal-glow">Iscrizione confermata, grazie!</p>
          ) : (
            <form onSubmit={handleSubscribe} className="mt-6 flex flex-col gap-3 sm:flex-row">
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="La tua email"
                className="flex-1 rounded-full border border-white/15 bg-navy-panel/60 px-5 py-3 text-sm text-offwhite placeholder:text-muted"
              />
              <button
                type="submit"
                className="rounded-full bg-gold px-6 py-3 font-sans text-sm font-semibold text-navy-deep hover:bg-gold-glow"
              >
                Iscriviti
              </button>
            </form>
          )}
        </Reveal>
      </section>
    </main>
  );
}
