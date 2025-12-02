import React from "react";

const HowItWorks = () => {
  return (
    <div>
      <section id="how" className="container mx-auto px-6 lg:px-12 mt-12">
        <h2 className="text-2xl font-bold">How It Works</h2>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow p-6 text-center">
            <div className="text-3xl font-bold text-indigo-600">1</div>
            <h3 className="mt-3 font-semibold">Find a Skill</h3>
            <p className="mt-2 text-sm text-gray-500">
              Search categories or browse popular skills near you.
            </p>
          </div>
          <div className="bg-white rounded-lg shadow p-6 text-center">
            <div className="text-3xl font-bold text-indigo-600">2</div>
            <h3 className="mt-3 font-semibold">Book a Session</h3>
            <p className="mt-2 text-sm text-gray-500">
              Pick a time slot and reserve a session with the provider.
            </p>
          </div>
          <div className="bg-white rounded-lg shadow p-6 text-center">
            <div className="text-3xl font-bold text-indigo-600">3</div>
            <h3 className="mt-3 font-semibold">Rate & Repeat</h3>
            <p className="mt-2 text-sm text-gray-500">
              Rate your experience and continue learning from top providers.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HowItWorks;
