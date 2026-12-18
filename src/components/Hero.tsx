import { ArrowDownRight, ArrowUpRight, Check, Sparkles } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="hero-section" id="beranda">
      <div className="hero-grid">
        <div className="hero-copy">
          <div className="eyebrow">
            <Sparkles size={14} />
            <span>SUSU KAMBING ETAWA · 6 REMPAH PILIHAN</span>
          </div>
          <h1>
            Jeda sejenak.
            <br />
            <em>Seduh hangat.</em>
          </h1>
          <p className="hero-description">
            Creamy susu kambing Etawa berpadu dengan kunyit, jahe merah, kayu
            manis, kapulaga, habbatussauda, dan chamomile. Cukup seduh satu
            saset dengan 150 ml air hangat—teman praktis untuk jeda pagi atau
            penutup hari.
          </p>
          <div className="hero-actions">
            <a href="#katalog" className="button button-primary">
              Temukan Paketmu <ArrowUpRight size={16} />
            </a>
            <a href="#kandungan" className="text-link">
              Kenali 7 Bahan <ArrowDownRight size={16} />
            </a>
          </div>
          <div className="hero-highlights" aria-label="Keunggulan Zoi Golden Milk">
            <span><Check size={14} /> 7 bahan pilihan</span>
            <span><Check size={14} /> Praktis diseduh</span>
            <span><Check size={14} /> Mulai 5 saset</span>
          </div>
        </div>

        <div className="hero-art">
          <Image
            alt="Zoi Golden Milk disajikan hangat bersama rempah pilihan"
            className="hero-photo"
            fill
            priority
            sizes="(max-width: 680px) calc(100vw - 36px), 48vw"
            src="/images/zoi-golden-milk-hero.jpeg"
          />
          <div className="hero-offer-card">
            <span className="hero-offer-kicker">PAKET FAVORIT · 10 SASET</span>
            <strong>Beli 5, gratis 5</strong>
            <span>Estimasi Rp69.950</span>
            <a href="#katalog">
              Lihat detail paket <ArrowUpRight size={14} />
            </a>
          </div>
          <div className="art-caption">
            <span>DIRACIK DARI 7 BAHAN PILIHAN</span>
            <span>SIAP SEDUH</span>
          </div>
        </div>
      </div>
      <div className="hero-bottom">
        <span>WAKTU JEDA, DENGAN CARA YANG LEBIH MUDAH</span>
        <span className="hero-bottom-center">Satu saset · 150 ml air hangat</span>
        <a href="#penyajian">Cara menyeduh <ArrowDownRight size={14} /></a>
      </div>
    </section>
  );
}
