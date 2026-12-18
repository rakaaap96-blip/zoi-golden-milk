import { HeartHandshake, MoonStar, ShieldPlus } from "lucide-react";

const benefits = [
  {
    number: "01",
    title: "Kenyamanan sendi & tulang",
    copy: "Sajian hangat untuk melengkapi rutinitas merawat tubuh dan tetap aktif setiap hari.",
    icon: HeartHandshake,
    color: "benefit-amber",
  },
  {
    number: "02",
    title: "Daya tahan & pencernaan",
    copy: "Kombinasi bahan pilihan yang pas menjadi bagian dari gaya hidup seimbang.",
    icon: ShieldPlus,
    color: "benefit-green",
  },
  {
    number: "03",
    title: "Relaksasi & kualitas tidur",
    copy: "Aroma rempah dan chamomile menemani waktu jeda sebelum menutup hari.",
    icon: MoonStar,
    color: "benefit-rose",
  },
];

export default function Benefits() {
  return (
    <section className="section benefits-section" id="manfaat">
      <div className="section-heading">
        <div>
          <span className="section-kicker">KEBAIKAN DALAM SETIAP SEDUHAN</span>
          <h2>Ritual kecil,<br /><em>rasa yang berarti.</em></h2>
        </div>
        <p>
          Dibuat untuk menemani jeda di tengah hari yang sibuk. Nikmati
          kehangatan rempah sebagai bagian dari keseharian yang lebih mindful.
        </p>
      </div>
      <div className="benefit-grid">
        {benefits.map(({ number, title, copy, icon: Icon, color }) => (
          <article className="benefit-card" key={title}>
            <div className="benefit-card-top">
              <span className="card-number">{number} / ZOI</span>
              <span className={`benefit-icon ${color}`}><Icon size={20} strokeWidth={1.7} /></span>
            </div>
            <h3>{title}</h3>
            <p>{copy}</p>
            <span className="card-arrow" aria-hidden="true">↗</span>
          </article>
        ))}
      </div>
      <p className="health-note">
        * Zoi Golden Milk adalah minuman herbal pendukung kesehatan, bukan obat
        medis. Manfaat dapat berbeda pada setiap orang.
      </p>
    </section>
  );
}
