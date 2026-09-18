import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { FreeMode } from "swiper/modules";
import { Link } from 'react-router-dom';
import clinic from '../config/clinic';

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";




const slides = ['/BannerImages/Banner_img_1.jpg', '/BannerImages/Banner_img_2.jpg', '/BannerImages/Banner_img_3.jpg']


const Hero = () => {
  return (
    <section className="bg-white py-18 px-4 md:px-8 mb-15 md:mb-4">

      <div className="w-full h-[60vh] md:h-[75vh]  ">

        <Swiper
          modules={[Autoplay, Navigation, Pagination, FreeMode]}
          //freeMode={{ momentum: true, momentumRatio: 1.2 }}
          autoplay={{ delay: 3500, disableOnInteraction: false }}
          navigation
          pagination={{ clickable: true }}
          loop
          speed={800}
          touchRatio={1.5}
          resistanceRatio={0.3}
          grabCursor
        >
          {slides.map((img, i) => (
            <SwiperSlide key={i}>
              <div className="relative w-full h-full ">

                <img
                  src={img}
                  className="w-full h-full md:h-[75vh] object-cover rounded-md"
                  alt={`Sakthi Dental Clinic care environment, slide ${i + 1}`}
                  loading={i === 0 ? 'eager' : 'lazy'}
                />

                <div className="absolute inset-0 bg-black/50"></div>

                <div className="hidden md:flex absolute inset-0 flex items-center ml-10">
                  <div className="max-w-5xl px-6 text-white animate-slideUp">

                    <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                      Specialized Dental Care for <br />
                      Women, Children & Families
                    </h1>

                    <p className="mt-4 max-w-xl text-lg text-gray-200">
                      Experience compassionate, expert-led dental services in a modern and welcoming environment.
                    </p>

                    <div className="mt-6 flex gap-4">
                      <Link to="/contact#appointment" className="bg-blue-600 px-6 py-3 rounded-md hover:bg-blue-700 transition">
                        Fix an Appointment
                      </Link>

                      <a href={`tel:${clinic.phones[0].replace(/\s/g, '')}`} className="border border-white px-6 py-3 rounded-md hover:bg-white hover:text-black transition">
                        Emergency Support
                      </a>
                    </div>

                  </div>
                </div>
                

              </div>
            </SwiperSlide>
          ))}
        </Swiper>
          {/* Mobile text below carousel */}
                <div className="block md:hidden mt-6 px-4 text-gray-900">

                  <h1 className="text-2xl font-bold leading-tight">
                    Specialized Dental Care for <br />
                    Women, Children & Families
                  </h1>

                  <p className="mt-3 text-gray-600 text-sm">
                    Experience compassionate, expert-led dental services in a modern and welcoming environment.
                  </p>

                  <div className="mt-4 flex flex-col gap-3">
                    <Link to="/contact#appointment" className="bg-blue-600 text-white py-3 rounded-md text-center">
                      Fix an Appointment
                    </Link>

                    <a href={`tel:${clinic.phones[0].replace(/\s/g, '')}`} className="border border-gray-400 py-3 rounded-md text-center">
                      Emergency Support
                    </a>
                  </div>

                </div>
      </div>


    </section>
  );
};

export default Hero;