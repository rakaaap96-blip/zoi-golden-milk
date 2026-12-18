import {
  Flower2,
  Flame,
  Leaf,
  Milk,
  Moon,
  Sparkles,
  Sun,
} from "lucide-react";
import { ingredients } from "@/data/products";

const iconMap = {
  milk: Milk,
  sun: Sun,
  flame: Flame,
  sparkles: Sparkles,
  flower: Flower2,
  leaf: Leaf,
  moon: Moon,
} as const;

export default function Ingredients() {
  return (
    <section className="section ingredients-section" id="kandungan">
      <div className="ingredient-intro">
        <span className="section-kicker">DARI ALAM, DIRACIK SEIMBANG</span>
        <h2>Tujuh bahan.<br /><em>Satu rasa nyaman.</em></h2>
        <p>
          Setiap bahan punya karakter tersendiri. Bersama-sama, mereka
          membentuk racikan creamy, harum, dan hangat untuk dinikmati kapan saja.
        </p>
        <a className="text-link" href="#katalog">Temukan paket Zoi <span>↗</span></a>
        <div className="ingredient-orbit" aria-hidden="true">
          <span className="orbit-center">z</span>
          <span className="orbit-dot dot-a" />
          <span className="orbit-dot dot-b" />
          <span className="orbit-dot dot-c" />
          <span className="orbit-caption">7 GOOD THINGS<br />IN ONE CUP</span>
        </div>
      </div>
      <div className="ingredient-grid">
        {ingredients.map((ingredient, index) => {
          const Icon = iconMap[ingredient.icon];
          const layoutClass =
            index === 0
              ? " ingredient-card-featured"
              : index >= ingredients.length - 2
                ? " ingredient-card-wide"
                : "";
          return (
            <article
              className={`ingredient-card${layoutClass}`}
              key={ingredient.name}
            >
              <div className="ingredient-card-head">
                <span className="ingredient-index">0{index + 1}</span>
                <Icon size={21} strokeWidth={1.6} />
              </div>
              <span className="ingredient-category">{ingredient.category}</span>
              <h3>{ingredient.name}</h3>
              <p>{ingredient.description}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
