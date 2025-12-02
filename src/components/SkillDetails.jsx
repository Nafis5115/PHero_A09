import React from "react";
import { useLocation } from "react-router";
import BookNow from "./BookNow";

const SkillDetails = () => {
  const location = useLocation();
  const skillData = location.state;

  return (
    <div>
      <section
        id="skill-details"
        className="container mx-auto px-6 lg:px-12 mt-12"
      >
        <h2 className="text-2xl font-bold">Skill Details</h2>
        <div className="mt-6 bg-white rounded-lg shadow p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2">
              <img
                src={skillData.image}
                className="w-full h-60 object-cover rounded"
                alt="Skill"
              />
              <h3 className="mt-4 text-2xl font-bold">{skillData.skillName}</h3>
              <div className="text-sm text-gray-500 mt-1">
                {skillData.providerName} • {skillData.providerEmail}
              </div>
              <p className="mt-4 text-gray-600">{skillData.description}</p>
            </div>

            <div className="p-4 border rounded">
              <div className="text-xl font-bold">
                ${skillData.price} / session
              </div>{" "}
              <div className="text-sm text-yellow-500 mt-1">
                ★ {skillData.rating}
              </div>
              <div className="text-md font-semibold">
                Available slots: {skillData.slotsAvailable}
              </div>
              <div className="mt-4">
                <h4 className="font-semibold mb-3">Book a Session</h4>

                <BookNow></BookNow>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SkillDetails;
