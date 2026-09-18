import { useState } from 'react'
import faqs from '../data/FAQ'


const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (i) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <section className="py-20 px-6 bg-white">

      <div className="max-w-4xl mx-auto text-center mb-14">
        <h1 className="text-4xl font-bold text-gray-900">
          Frequently Asked Questions
        </h1>
      </div>

      <div className="max-w-4xl mx-auto space-y-4">

        {faqs.map((item, i) => (
          <div
            key={i}
            className="rounded-lg overflow-hidden"
          >
            <button
              onClick={() => toggle(i)}
              aria-expanded={openIndex === i}
              aria-controls={`faq-answer-${i}`}
              className="w-full text-left px-5 py-3 flex justify-between items-center bg-blue-300  hover:bg-blue-100  transition duration-300 delay-200"
            >
              <span className="font-medium text-gray-900">
                {item.q}
              </span>
              <span className="text-xl" aria-hidden="true">{openIndex === i ? '−' : '+'}</span>
            </button>

            {openIndex === i && (
              <div id={`faq-answer-${i}`} className="px-5 py-4 text-gray-600 bg-blue-50 ">
                {item.a}
              </div>
            )}
          </div>
        ))}

      </div>
    </section>
  );
};

export default FAQ;
