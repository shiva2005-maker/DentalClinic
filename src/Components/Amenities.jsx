import react from 'react'
import amenities from '../data/Amenities';



const Amenities = () => {



  return (
    <section className="py-20 px-6 bg-white">

      <div className="max-w-6xl mx-auto text-center mb-12">
        <h2 className="text-3xl font-bold text-gray-900">
          Clinic Facilities
        </h2>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-10 text-center ">

        {amenities.map((item, i) => (
          <div key={i} className=''>
            <img
              src={item.img}
              alt={item.title}
              className="h-14 mx-auto transition duration-300 hover:scale-110"
            />
            <p className="mt-4 font-medium text-gray-700">
              {item.title}
            </p>
          </div>
        ))}

      </div>

    </section>
  );
};

export default Amenities;