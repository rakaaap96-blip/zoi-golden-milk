import { ArrowUpRight, Camera } from "lucide-react";
import { whatsappUrl } from "@/data/products";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-brand">
          <a className="brand brand-light" href="#beranda">
            <strong>zoi</strong>
          </a>
          <p>Temukan hangatnya jeda di setiap cangkir.</p>
        </div>
        <div className="footer-column">
          <span>JELAJAHI</span>
          <a href="#manfaat">Manfaat</a>
          <a href="#kandungan">Kandungan</a>
          <a href="#katalog">Katalog paket</a>
          <a href="#faq">FAQ</a>
        </div>
        <div className="footer-column">
          <span>HUBUNGI KAMI</span>
          <a href={whatsappUrl} target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight size={13} /></a>
          <a href="#" target="_blank" rel="noreferrer">Shopee <ArrowUpRight size={13} /></a>
          <a href="#" target="_blank" rel="noreferrer">Tokopedia <ArrowUpRight size={13} /></a>
          <a href="#" target="_blank" rel="noreferrer">Instagram <Camera size={13} /></a>
        </div>
        <div className="footer-note">
          <span>SEBUAH CATATAN</span>
          <p>
            Zoi Golden Milk merupakan minuman herbal pendukung kesehatan, bukan
            obat medis. Produk ini tidak ditujukan untuk menggantikan saran,
            diagnosis, maupun pengobatan dari tenaga kesehatan.
          </p>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© Zoi Golden Milk</span>
        <span>DIRACIK DENGAN HATI · DINIKMATI DENGAN TENANG</span>
        <a href="#beranda">Kembali ke atas ↑</a>
      </div>
    </footer>
  );
}
