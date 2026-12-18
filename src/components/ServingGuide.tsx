import { ArrowRight, CupSoda, Droplets, PartyPopper } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Tuang 1 saset",
    text: "Buka saset dan tuangkan isinya ke cangkir favoritmu.",
    icon: CupSoda,
  },
  {
    number: "02",
    title: "Seduh 150 ml",
    text: "Tambahkan air hangat, lalu biarkan aroma rempahnya merekah.",
    icon: Droplets,
  },
  {
    number: "03",
    title: "Aduk & nikmati",
    text: "Aduk hingga larut dan nikmati selagi hangat.",
    icon: PartyPopper,
  },
];

export default function ServingGuide() {
  return (
    <section className="section serving-section" id="penyajian">
      <div className="serving-heading">
        <span className="section-kicker">NGGAK PAKAI RIBET</span>
        <h2>Tiga langkah menuju<br /><em>waktu untuk diri sendiri.</em></h2>
      </div>
      <div className="serving-grid">
        {steps.map(({ number, title, text, icon: Icon }, index) => (
          <div className="serving-step" key={number}>
            <div className="step-icon-wrap">
              <Icon size={24} strokeWidth={1.5} />
              <span>{number}</span>
            </div>
            <h3>{title}</h3>
            <p>{text}</p>
            {index < steps.length - 1 && <ArrowRight className="step-arrow" size={18} />}
          </div>
        ))}
      </div>
      <div className="serving-tip">
        <span className="tip-star">✳</span>
        <p><strong>Tip kecil:</strong> Sesuaikan takaran air untuk menemukan kekentalan yang paling kamu suka.</p>
      </div>
    </section>
  );
}
