import React from 'react'
import treatments from '../data/Treatments_grid';

const TreatmentsGrid = () => {
  return (
    <section className="py-20 px-6 bg-white">

      <div className="max-w-6xl mx-auto text-center mb-12">
        <h2 className="text-3xl font-bold text-gray-900">
          Explore Our Services
        </h2>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">

        {treatments.map((item, i) => (
          <div
            key={i}
            className="bg-gray-50 rounded-xl p-6 shadow hover:shadow-xl transition  duration-300 text-center"
          >
            <img
              src={item.img}
              alt={item.title}
              className="h-36 mx-auto object-contain rounded-lg"
            />

            <h3 className="mt-4 text-lg font-semibold text-gray-900">
              {item.title}
            </h3>

            <p className="mt-2 text-sm text-gray-600">
              {item.desc}
            </p>
          </div>
        ))}

      </div>
      <div className="mt-12 text-center">
        <a
          href="/treatments"
          className="inline-block bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition"
        >
          View Full List of Treatments
        </a>
      </div>

    </section>
  );
};

export default TreatmentsGrid;

