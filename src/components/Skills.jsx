import React from "react";
import SkillCard from "./cards/SkillCard";

const Skills = ({ data }) => {
  if (!data) {
    return (
      <section id="skills" className="container mx-auto px-6 lg:px-12 mt-12">
        <h2 className="text-2xl font-bold">Popular Skills</h2>

        <div className="flex justify-center items-center py-20">
          <div className="w-10 h-10 border-4 border-gray-300 border-t-gray-800 rounded-full animate-spin"></div>
        </div>
      </section>
    );
  }
  return (
    <div>
      <section id="skills" className="container mx-auto px-6 lg:px-12 mt-12">
        <h2 className="text-2xl font-bold">Popular Skills</h2>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {data.map((skill) => (
            <SkillCard key={skill.skillId} skill={skill}></SkillCard>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Skills;
