import React from 'react'



const WhyChoose = () => {

    const features = [
        {
            "title": "All-in-One Care",
            "desc": "From general dentistry to specialized treatments, everything under one roof."
        },
        {
            "title": "Experienced Doctors",
            "desc": "Professionally trained dentists committed to personalized care."
        },
        {
            "title": "Patient-Centric Approach",
            "desc": "Comfort, safety, and transparency in every treatment."
        },
        {
            "title": "Technology-Driven Services",
            "desc": "Modern tools ensure precision and safety."
        }
    ];


    return (
        <section className="py-20 px-6 bg-white">

            <div className="max-w-6xl mx-auto text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900">
                    Why Choose Sakthi Dental Clinic?
                </h2>
            </div>

            <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">

                {features.map((item, i) => (
                    <div
                        key={i}
                        className="bg-gray-50 p-6 rounded-xl shadow hover:shadow-lg transition"
                    >
                        <h3 className="font-bold text-lg text-gray-900 mb-3">
                            {item.title}
                        </h3>
                        <p className="text-gray-600 text-sm">
                            {item.desc}
                        </p>
                    </div>
                ))}

            </div>

        </section>
    );
};

export default WhyChoose;