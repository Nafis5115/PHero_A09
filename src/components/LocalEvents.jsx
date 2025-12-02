import React from "react";

const LocalEvents = () => {
  return (
    <div>
      <section id="events" className="container mx-auto px-6 lg:px-12 mt-12">
        <h2 className="text-2xl font-bold">Local Workshops & Events</h2>
        <p className="text-sm text-gray-500 mt-2">
          Find community meetups, one-day workshops and practice groups near
          you.
        </p>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg overflow-hidden shadow">
            <img
              src="https://images.unsplash.com/photo-1633376594115-bab971a89287?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Z3VpdGFyJTIwamFtfGVufDB8fDB8fHww"
              className="w-full h-40 object-cover"
              alt="Saturday Guitar Jam"
            />
            <div className="p-4">
              <div className="font-semibold">Saturday Guitar Jam</div>
              <div className="text-xs text-gray-500">
                Sat, Nov 29 • Community Hall
              </div>
              <p className="text-sm text-gray-600 mt-2">
                Bring your acoustic guitar for a friendly jam session.
              </p>
            </div>
          </div>
          <div className="bg-white rounded-lg overflow-hidden shadow">
            <img
              src="https://images.unsplash.com/photo-1557804506-d8017c1e4856?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2FmZSUyMG1lZXRpbmd8ZW58MHx8MHx8fDA%3D"
              className="w-full h-40 object-cover"
              alt="English Cafe"
            />
            <div className="p-4">
              <div className="font-semibold">English Conversation Cafe</div>
              <div className="text-xs text-gray-500">
                Wed, Dec 3 • Local Cafe
              </div>
              <p className="text-sm text-gray-600 mt-2">
                Practice speaking English in a relaxed environment.
              </p>
            </div>
          </div>
          <div className="bg-white rounded-lg overflow-hidden shadow">
            <img
              src="https://plus.unsplash.com/premium_photo-1661963212517-830bbb7d76fc?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8d2VifGVufDB8fDB8fHww"
              className="w-full h-40 object-cover"
              alt="Intro to Web Debugging"
            />
            <div className="p-4">
              <div className="font-semibold">Intro to Web Debugging</div>
              <div className="text-xs text-gray-500">
                Sun, Dec 7 • Library Lab
              </div>
              <p className="text-sm text-gray-600 mt-2">
                A hands-on debugging session for beginner web devs.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LocalEvents;
