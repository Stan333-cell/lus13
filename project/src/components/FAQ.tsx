import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: 'Cât durează un serviciu de detailing complet?',
      answer: 'Durata depinde de serviciul ales. Un detailing exterior simplu durează 3-4 ore, în timp ce pachetul complet CORRECTION poate dura 6-8 ore. Te vom informa exact despre timpul necesar când programezi.',
    },
    {
      question: 'Oferiți serviciu mobil la domiciliu?',
      answer: 'Da! Oferim serviciu mobil în Suceava și împrejurimi. Venim echipați complet la locația ta pentru majoritatea serviciilor. Pentru anumite lucrări complexe, recomandăm să vii la sediul nostru.',
    },
    {
      question: 'Care e diferența între detailing și spălarea obișnuită?',
      answer: 'Detailing-ul implică curățare profundă, decontaminare, polish și protecție pentru toate suprafețele. Spre deosebire de spălarea clasică, detailing-ul restaurează și protejează mașina pe termen lung.',
    },
    {
      question: 'Ce tip de ceramic coating folosiți?',
      answer: 'Folosim produse CARLEXX certificate, care oferă protecție de 2-5 ani în funcție de pachetul ales. Ceramic coating-ul protejează împotriva UV, poluării și facilitează curățarea.',
    },
    {
      question: 'Cât costă serviciile voastre?',
      answer: 'Prețurile variază în funcție de serviciu și starea mașinii. Pachetul CORRECTION costă 1500 lei, iar serviciile individuale încep de la 150 lei. Oferim și reducere 10% pentru prima lucrare!',
    },
    {
      question: 'Oferiți garanție pentru serviciile efectuate?',
      answer: 'Da, oferim garanție de satisfacție 100%. Pentru ceramic coating oferim garanție de 6 luni până la 5 ani. Dacă nu ești mulțumit, refacem serviciul gratuit.',
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="relative py-24 bg-gradient-to-br from-background via-background-gradient to-background-alt overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute inset-0 bg-carbon-fiber opacity-20" />
      <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background-gradient/90 to-background-alt/95" />
      
      {/* Floating Orbs */}
      <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-spotlight opacity-40" />
      <div className="absolute bottom-1/3 left-1/3 w-48 h-48 bg-primary/8 rounded-full blur-2xl animate-float opacity-50" />
      
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-12 sm:mb-16 lg:mb-20 relative z-10">
          <h2 className="font-poppins font-bold text-2xl sm:text-3xl md:text-4xl lg:text-5xl mb-4 sm:mb-6 px-4">
            Întrebări <span className="text-primary">Frecvente</span>
          </h2>
          <p className="font-inter text-sm sm:text-base lg:text-lg text-text-muted max-w-2xl mx-auto mt-4 sm:mt-6 px-4">
            Răspunsuri la cele mai comune întrebări despre serviciile noastre
          </p>
        </div>

        <div className="max-w-4xl mx-auto relative z-10">
          <div className="space-y-4 sm:space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-card-elevated/90 backdrop-blur-sm rounded-xl sm:rounded-2xl shadow-elevated border border-card-glass hover:border-primary/20 transition-all duration-300">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between p-4 sm:p-6 text-left hover:bg-primary/5 transition-all duration-200 rounded-xl sm:rounded-2xl"
                >
                  <h3 className="font-poppins font-semibold text-base sm:text-lg text-white pr-3 sm:pr-4">
                    {faq.question}
                  </h3>
                  <ChevronDown 
                    className={`w-4 h-4 sm:w-5 sm:h-5 text-primary transition-transform duration-200 flex-shrink-0 ${
                      openIndex === index ? 'rotate-180' : ''
                    }`} 
                  />
                </button>
                
                {openIndex === index && (
                  <div className="px-4 sm:px-6 pb-4 sm:pb-6">
                    <p className="font-inter text-text-muted leading-relaxed text-sm sm:text-base">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;