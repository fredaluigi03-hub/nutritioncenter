import { Mail, Phone, MapPin, ExternalLink, Navigation } from "lucide-react";
import { Reveal } from "./Reveal";
import { brand, contact } from "../data/content";
import { FacebookIcon, InstagramIcon, YoutubeIcon } from "./SocialIcons";

const mapQuery = encodeURIComponent(`${contact.address}, ${contact.cap} Pratola Serra, ${contact.city}`);
const googleMapsDirections = `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`;
// embed satellite/ibrido reale di Google Maps — nessuna API key richiesta (stesso link
// "condividi mappa" gratuito che offre Google, non la Maps Embed API a pagamento)
const mapEmbedSrc = `https://maps.google.com/maps?q=${mapQuery}&t=h&z=17&output=embed`;

export function Footer() {
  return (
    <footer id="contatti" className="scroll-mt-24 border-t border-white/5 bg-navy-panel/60">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr]">
          <Reveal variant="fade-left">
            <div className="overflow-hidden rounded-3xl border border-white/10 shadow-[0_20px_60px_-20px_rgba(23,184,166,0.25)]">
              <div className="relative h-80 w-full sm:h-96">
                <iframe
                  title="Mappa Elite Nutrition Center"
                  src={mapEmbedSrc}
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                {/* card indirizzo in stile brand, sovrapposta alla mappa */}
                <div className="absolute left-4 top-4 max-w-[calc(100%-2rem)] rounded-xl border border-white/10 bg-navy-deep/90 p-3.5 backdrop-blur-sm sm:max-w-xs">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-display text-sm font-semibold text-offwhite">{brand.name}</p>
                      <p className="mt-0.5 text-xs text-muted">
                        {contact.address}, {contact.cap} Pratola Serra (AV)
                      </p>
                    </div>
                    <a
                      href={googleMapsDirections}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Indicazioni"
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-teal text-navy-deep transition-colors hover:bg-teal-glow"
                    >
                      <Navigation size={14} />
                    </a>
                  </div>
                </div>
              </div>
              <div className="flex items-center justify-between border-t border-white/10 bg-navy-panel px-5 py-3">
                <p className="text-xs text-muted">Via degli Emigrati, 1 — Pratola Serra (AV)</p>
                <a
                  href={googleMapsDirections}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-teal/15 px-3.5 py-1.5 font-sans text-xs font-medium text-teal-glow transition-colors hover:bg-teal hover:text-navy-deep"
                >
                  Apri in Google Maps <ExternalLink size={12} />
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal variant="fade-right">
            <div className="flex items-center gap-3">
              <img src={brand.logo} alt={brand.name} className="h-9 w-auto" />
              <span className="font-display text-base font-semibold text-offwhite">{brand.name}</span>
            </div>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0 text-teal-glow" />
                <p className="text-sm text-muted">
                  {contact.address}
                  <br />
                  Pratola Serra, {contact.cap}
                  <br />
                  {contact.city}
                </p>
              </div>
              <div className="flex items-start gap-3">
                <Phone size={18} className="mt-0.5 shrink-0 text-teal-glow" />
                <a href={contact.phoneHref} className="text-sm text-muted hover:text-teal-glow">
                  {contact.phone}
                </a>
              </div>
              <div className="flex items-start gap-3">
                <Mail size={18} className="mt-0.5 shrink-0 text-teal-glow" />
                <a href={`mailto:${contact.email}`} className="text-sm text-muted hover:text-teal-glow">
                  {contact.email}
                </a>
              </div>
              <div className="flex items-start gap-3">
                <span className="mt-0.5 font-mono text-xs text-teal-glow">ⓘ</span>
                <p className="font-mono text-xs text-muted">
                  {contact.piva}
                  <br />
                  {contact.aa}
                </p>
              </div>
            </div>

            <div className="mt-8 flex gap-3">
              <a
                href={contact.socials.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-muted transition-colors hover:border-teal/50 hover:text-teal-glow"
              >
                <FacebookIcon size={18} />
              </a>
              <a
                href={contact.socials.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-muted transition-colors hover:border-teal/50 hover:text-teal-glow"
              >
                <InstagramIcon size={18} />
              </a>
              <a
                href={contact.socials.youtube}
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-muted transition-colors hover:border-teal/50 hover:text-teal-glow"
              >
                <YoutubeIcon size={18} />
              </a>
            </div>
          </Reveal>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 sm:flex-row">
          <p className="text-xs text-muted">© 2026 {brand.name}. Tutti i diritti riservati.</p>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            <a href={contact.legal.privacy} target="_blank" rel="noreferrer" className="text-xs text-muted hover:text-teal-glow">
              Privacy
            </a>
            <a href={contact.legal.cookie} target="_blank" rel="noreferrer" className="text-xs text-muted hover:text-teal-glow">
              Cookie Policy
            </a>
            <a href={contact.legal.condizioniGenerali} target="_blank" rel="noreferrer" className="text-xs text-muted hover:text-teal-glow">
              Condizioni generali d'uso
            </a>
            <a href={contact.legal.condizioniVendita} target="_blank" rel="noreferrer" className="text-xs text-muted hover:text-teal-glow">
              Termini e condizioni
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
