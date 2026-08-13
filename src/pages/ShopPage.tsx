import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Reveal } from "../components/Reveal";
import { Shop } from "../components/Shop";

export function ShopPage() {
  return (
    <main className="pt-24 lg:pt-32">
      <div className="mx-auto max-w-7xl px-6 pt-8 lg:px-10">
        <Reveal variant="fade-up">
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted hover:text-teal-glow">
            <ArrowLeft size={16} /> Torna alla home
          </Link>
        </Reveal>
      </div>
      <Shop />
    </main>
  );
}
