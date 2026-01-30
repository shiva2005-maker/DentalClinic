import React from 'react'
import treatments from '../data/Treatments'

const Treatments = () => {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-6xl mx-auto text-center mb-14">
        <h1 className="text-4xl font-bold text-gray-900 underline">Our Treatments</h1>
      </div>

      <div className="max-w-5xl mx-auto space-y-16">
        {treatments.map((item, index) => (
          <div
            key={index}
            className="grid md:grid-cols-2 gap-10 items-center "
          >
            <img
              src={item.img}
              alt={item.title}
              className="rounded-xl shadow object-contain shadow hover:shadow-lg hover:scale-105 transition-transform  duration-300 "
            />

            <div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                {item.title}
              </h2>
              <p className="text-gray-600 leading-relaxed text">
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Treatments
