"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Check, X } from "lucide-react";
import Image from "next/image";
import { ingredients, products, whatsappUrl } from "@/data/products";

type Product = (typeof products)[number];

export default function CatalogSection() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  useEffect(() => {
    if (!selectedProduct) return;
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedProduct(null);
    };
    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [selectedProduct]);

  return (
    <section className="section catalog-section" id="katalog">
      <div className="catalog-heading">
        <div>
          <span className="section-kicker">PILIHAN PAKET ZOI</span>
          <h2>Temukan teman<br /><em>hangatmu.</em></h2>
        </div>
        <p>
          Kenali pilihan paket sesuai kebutuhan. Ini adalah katalog informasi
          produk; untuk ketersediaan terbaru, silakan hubungi kami.
        </p>
      </div>
      <div className="catalog-grid">
        {products.map((product) => (
          <article className={`product-card tone-${product.tone}`} key={product.id}>
            <div className="product-card-visual">
              <Image
                alt={product.imageAlt}
                className="product-card-image"
                height={250}
                sizes="(max-width: 680px) calc(100vw - 44px), (max-width: 900px) 30vw, 360px"
                src={product.image}
                width={405}
              />
              {product.badge && <span className="product-badge">{product.badge}</span>}
              <span className="visual-count">{product.sachets} SASET</span>
            </div>
            <div className="product-card-content">
              <span className="product-overline">{product.subtitle}</span>
              <h3>{product.name}</h3>
              <p>{product.description}</p>
              <div className="product-meta">
                <span>ISI KEMASAN</span>
                <strong>{product.netWeight}</strong>
              </div>
              <div className="product-price-row">
                <div>
                  <span>ESTIMASI HARGA</span>
                  <strong>{product.price}</strong>
                </div>
                {product.saving && <span className="saving-tag">{product.saving}</span>}
              </div>
              <button
                type="button"
                className="product-detail-button"
                onClick={() => setSelectedProduct(product)}
              >
                Detail Produk <ArrowUpRight size={16} />
              </button>
              <a className="product-contact-link" href={whatsappUrl} target="_blank" rel="noreferrer">
                Tanya Stok (WA) <ArrowUpRight size={14} />
              </a>
              <div className="marketplace-links">
                <a href="#" aria-label="Lihat di Shopee">Shopee ↗</a>
                <span />
                <a href="#" aria-label="Lihat di Tokopedia">Tokopedia ↗</a>
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="catalog-footnote">
        <span>* Harga merupakan estimasi dan dapat berubah.</span>
        <span>Berat bersih per saset dan nilai gizi mengikuti informasi pada label kemasan resmi.</span>
      </div>

      {selectedProduct && (
        <div
          className="modal-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedProduct(null);
          }}
        >
          <section
            aria-labelledby="modal-title"
            aria-modal="true"
            className="product-modal"
            role="dialog"
          >
            <button
              aria-label="Tutup detail produk"
              className="modal-close"
              onClick={() => setSelectedProduct(null)}
              type="button"
            >
              <X size={20} />
            </button>
            <span className="section-kicker">DETAIL PRODUK · {selectedProduct.sachets} SASSET</span>
            <h2 id="modal-title">{selectedProduct.name}</h2>
            <p className="modal-description">{selectedProduct.description}</p>
            <div className="modal-detail-row">
              <span>Isi paket</span>
              <strong>{selectedProduct.netWeight}</strong>
            </div>
            <div className="modal-detail-row">
              <span>Estimasi harga</span>
              <strong>{selectedProduct.price}</strong>
            </div>
            <div className="modal-composition">
              <h3>Komposisi utama</h3>
              <div className="composition-chips">
                {ingredients.map((ingredient) => (
                  <span key={ingredient.name}><Check size={13} /> {ingredient.name}</span>
                ))}
              </div>
            </div>
            <p className="nutrition-note">
              Informasi nilai gizi dan berat bersih terperinci tersedia pada
              label kemasan resmi. Periksa label sebelum konsumsi, terutama
              apabila memiliki alergi atau pantangan bahan tertentu.
            </p>
            <a className="button button-primary modal-cta" href={whatsappUrl} target="_blank" rel="noreferrer">
              Tanya detail &amp; stok via WhatsApp <ArrowUpRight size={16} />
            </a>
          </section>
        </div>
      )}
    </section>
  );
}
