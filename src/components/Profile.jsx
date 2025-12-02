import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const Profile = () => {
  const { user, loading } = useContext(AuthContext);
  return (
    <div>
      <section id="profile" className="container mx-auto px-6 lg:px-12 mt-12">
        <h2 className="text-2xl font-bold">My Profile</h2>
        <div className="mt-6 bg-white rounded-lg shadow p-6 flex items-center flex-col md:flex-row gap-6">
          <div className="w-full md:w-1/3 flex flex-col items-center">
            <img
              src={
                loading
                  ? "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAALkAAACUCAMAAAD4QXiGAAAAY1BMVEX///8AAAD39/fBwcH6+vr09PQgICATExPf398nJycbGxvx8fGOjo4EBAQNDQ3GxsbQ0NCzs7NcXFx+fn4tLS10dHSrq6uYmJhLS0tAQEA4ODjq6urY2Ni6urqenp5nZ2dUVFRyah51AAAEEUlEQVR4nO2bC3OqOhCASQiv8BBErApi//+vvLvR23uqqMm55OHMftN2rMXp57LZhLBGEUEQBEEQBEEQBEEQBEEQBEF8IEk+5YlvCUNEsul37Mqu3yTCt5AmZTuw3wxt6VtKAxHfe9foHgcf97FP2RJpP/pWe81ULHojxeRb7hXdU2+k8633FLGXKqmXqZnch5rs8fNUuSVM7FtxmXz3RhyKe+5bcpHlonKXML4ll/h6K458+dZ8RCNXAs2XSkucscq36D35QdP8EFrQ95rijO19q/6m7LXN+7DWjflJ2/wUVrq02uKMtb5lf3E2MD/7lv2Fbk1EgqqLQn+AwhANacUo7q/gXjGQ+Rp8brZ87gg1mPxDuxz93Jkof39B9C9pWLN/qV9chrBWXJ+7yo2mo6b4MbitLt10GXyLPtC+2ya6UoRVWRR6k1FY09ANnW2LnW/JRTavpWVRZPXGt+QyLytjWmQyuIr4w4sNumYni2YWQS0T/2RunpoXaTZH3LfgDyK5c+lO7HHzv1bPHLvo/miPPJhH7eUx3lkK6pcpEsEki+DKXKA9V1bwDMd7RY1kTdrctBv4re54xNWxQnB+fbG/E8B5kiQoBD8En0Zlgz77Q8GymskMayG4F0eoKcqYi7IthUiEOtTXrXX430Ioc/je9Owy4kPwAa32a9geU7AujtvhqxURV7EWuBq+bDiemuuRXkBjMAeLKK8almEmQxTBB+PO8zY+d+e4zYVKJfiCrJoucFzW5/C24XT5Shd19jkGsjuyOpUNO3XiZq40VUSFegoHBDzanxrMe3bo4DkVcS9RV5l6TQAmZQowth3VGExAPIkSfst7oYZClG9rlqJ51jRDqfK+LL3EHX0gASRW7BRsMgg7q6bkWkDAHKN/qyOC5xWWnKs5jN1m8miOmSDO4IPqmZRQTiCL0yoeb38TPxV8jKsUy03TsAarDr4EUwsHiR/4LBcm+kvVTf8ZiamrLgurAjn7nFGrJ7f55emwHap5P1fD9nBaeHdqUeDxKsNkH3QJX9ekwmQzcZnKT1Wcn3eE6FLPPtTPT9LXCOnhptGUrSAOZdT5LmOZvmgf0gdmVdfbjP0q4kjvVtzk/uc7nKb6qNtZocO3y07G/1/J/8ThXNrq9Q/psnO2S8pN7iHq0Ltae+UrizPmqqivHXJnlbFcXZwxN9PRuoXlipPyIvQbn/Q5uVgzxmusEe+RLnqN1x+fiIMxOm6tmG/tLwHeNpn/HQ5a0036QUywfguJ26iJSGV7BWApzR0k+qTfyGJGaruTwaR5yAzbS93Ymrnt4mKrtNgvLnqfA/kbLH92xKil0gzLDZhGbaxmWG565d/WzL8tT0VtbIsA26QIgiAIgiAIgiAIgiAIgiAI4uP4B/9AMCwwgD47AAAAAElFTkSuQmCC"
                  : user.photoURL
              }
              className="w-32 h-32 rounded-full"
              alt="profile"
            />
          </div>
          <div className="w-full md:w-2/3">
            <h3 className="font-semibold">Profile Details</h3>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-gray-600">Full Name</label>
                <div className="mt-1 p-2 bg-gray-50 rounded">
                  {loading ? "Loading..." : user.displayName}
                </div>
              </div>
              <div>
                <label className="text-sm text-gray-600">Email</label>
                <div className="mt-1 p-2 bg-gray-50 rounded">
                  {loading ? "Loading..." : user.email}
                </div>
              </div>
              <div className="sm:col-span-2">
                <label className="text-sm text-gray-600">About</label>
                <div className="mt-1 p-2 bg-gray-50 rounded">
                  Frontend enthusiast. Loves teaching and learning new skills.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Profile;
