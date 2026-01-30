import React from 'react'

const WelcomeBanner = () => {
  return (
    <section className="bg-blue-50 py-10 px-6">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-2xl md:text-3xl font-semibold text-gray-900">
          You are always in safe hands.
        </h2>
        <p className="mt-2 text-gray-600 text-lg">
          We are ready to help, anytime.
        </p>
      </div>
    </section>
  );
};

export default WelcomeBanner;
