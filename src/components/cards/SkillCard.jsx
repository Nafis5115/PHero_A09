import React, { useState } from "react";
import { Link } from "react-router";
import Modal from "../Modal";
import BookNow from "../BookNow";
import PrivateRoute from "../../routes/PrivateRoute";

const SkillCard = ({ skill }) => {
  const [open, setOpen] = useState(false);
  const handleModal = () => {
    setOpen(!open);
  };
  return (
    <div>
      <article className="bg-white h-96 rounded-lg shadow p-4 flex flex-col justify-between">
        <div className="">
          <img
            className="w-full h-40 object-cover rounded"
            src={skill.image}
            alt="Beginner Guitar Lessons"
          />
          <div className="flex justify-between items-start">
            <div className=" flex items-center justify-between">
              <div>
                <h3 className="font-semibold">{skill.skillName}</h3>
              </div>
            </div>
            <div className="text-sm font-bold">${skill.price}</div>
          </div>
          <div className="flex  justify-between">
            <h1 className="text-xs text-gray-500">{skill.providerName}</h1>
            <h1 className="text-xs text-yellow-500">★ {skill.rating}</h1>
          </div>
          <p className="mt-2 text-sm text-gray-600 line-clamp-3">
            {skill.description}
          </p>
        </div>
        <div className="mt-4 flex items-center gap-2">
          <Link
            to={`/details/${skill.skillId}`}
            state={skill}
            className="px-3 py-2 text-sm cursor-pointer bg-indigo-600 text-white rounded"
          >
            View Details
          </Link>
          <button
            onClick={handleModal}
            className="text-sm px-3 py-2 border rounded"
          >
            Book
          </button>

          <Modal open={open} onClose={() => setOpen(false)}>
            <PrivateRoute>
              <BookNow></BookNow>
            </PrivateRoute>
          </Modal>
        </div>
      </article>
    </div>
  );
};

export default SkillCard;
