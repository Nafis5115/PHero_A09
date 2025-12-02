import React from "react";

const TopRatedProviders = () => {
  return (
    <div>
      <section id="providers" className="container mx-auto px-6 lg:px-12 mt-12">
        <h2 className="text-2xl font-bold">Top Rated Providers</h2>
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow p-4 flex items-center gap-4">
            <img
              className="w-16 h-16 object-cover rounded-full"
              src="https://images.unsplash.com/photo-1659353222161-6c39fa853110?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGdlbnRzJTIwcHJvZmlsZXxlbnwwfHwwfHx8MA%3D%3D"
              alt="Alex"
            />
            <div>
              <div className="font-semibold">Alex Martin</div>
              <div className="text-sm text-gray-500">Music • ★ 4.8</div>
              <div className="text-xs text-gray-400 mt-2">
                "Clear teacher, great patience."
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-4 flex items-center gap-4">
            <img
              className="w-16 h-16 object-cover  rounded-full"
              src="https://plus.unsplash.com/premium_photo-1688739352540-a75b102d8551?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8bGFkaWVzJTIwcHJvZmlsZXxlbnwwfHwwfHx8MA%3D%3D"
              alt="Sara"
            />
            <div>
              <div className="font-semibold">Sara Hossain</div>
              <div className="text-sm text-gray-500">Language • ★ 4.6</div>
              <div className="text-xs text-gray-400 mt-2">
                "Best conversational sessions!"
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-4 flex items-center gap-4">
            <img
              className="w-16 h-16 object-cover rounded-full"
              src="https://images.unsplash.com/photo-1628337868220-19208d39cbaf?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Z2VudHMlMjBwcm9maWxlfGVufDB8fDB8fHww"
              alt="Rafi"
            />
            <div>
              <div className="font-semibold">Rafi Khan</div>
              <div className="text-sm text-gray-500">Coding • ★ 4.9</div>
              <div className="text-xs text-gray-400 mt-2">
                "Great mentor, explains well."
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default TopRatedProviders;
