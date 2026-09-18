import testimonials from '../data/testimonials'


const Testimonials = () => {
  return (
    <section className="bg-blue-50 py-20 px-6">

      <div className="max-w-6xl mx-auto text-center mb-12">
        <h2 className="text-3xl font-bold text-gray-900">
          What Our Patients Say
        </h2>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 ">

        {testimonials.map((item, i) => (
          <div
            key={i}
            className="bg-white p-6 rounded-xl shadow hover:shadow-xl transition  duration-300"
          >
            <p className="text-gray-600 text-sm mb-4">
              &quot;{item.text}&quot;
            </p>

            <h4 className="font-semibold text-gray-900">
              — {item.name}
            </h4>
            {!item.approved && <p className="mt-2 text-xs text-amber-700">Pending clinic approval</p>}
          </div>
        ))}

      </div>

    </section>
  );
};

export default Testimonials;