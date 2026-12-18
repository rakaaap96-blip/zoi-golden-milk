"use client";

import { useState } from "react";
import { ArrowDown } from "lucide-react";
import { faqs } from "@/data/products";

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="section faq-section" id="faq">
      <div className="faq-intro">
        <span className="section-kicker">KAMI BANTU JAWAB</span>
        <h2>Pertanyaan<br /><em>yang sering ada.</em></h2>
        <p>Masih ingin tahu lebih banyak? Kami siap membantu.</p>
        <a href="https://wa.me/6281234567890?text=Halo%20Zoi%2C%20saya%20punya%20pertanyaan." target="_blank" rel="noreferrer" className="text-link">
          Tanya tim Zoi <span>↗</span>
        </a>
      </div>
      <div className="faq-list">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          const answerId = `faq-answer-${index}`;
          return (
            <article className={`faq-item${isOpen ? " is-open" : ""}`} key={faq.question}>
              <h3>
                <button
                  aria-controls={answerId}
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  type="button"
                >
                  <span className="faq-number">0{index + 1}</span>
                  <span>{faq.question}</span>
                  <ArrowDown className="faq-chevron" size={17} />
                </button>
              </h3>
              {isOpen && <p id={answerId} className="faq-answer">{faq.answer}</p>}
            </article>
          );
        })}
      </div>
    </section>
  );
}
