import React, { useContext, useState } from "react";
import { Link } from "react-router";
import { AuthContext } from "../context/AuthContext";

const Header = () => {
  const [open, setOpen] = useState(false);
  const { userSignOut, user, loading } = useContext(AuthContext);

  const handleToggleProfile = () => {
    setOpen(!open);
  };

  const handleLogout = () => {
    userSignOut();
  };

  return (
    <header className="bg-white shadow sticky top-0 z-30">
      <div className="container mx-auto px-6 lg:px-12 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link to={"/"} className=" text-2xl font-bold text-indigo-600">
            SkillSwap
          </Link>

          <Link className="hover:text-indigo-600" to={"/"}>
            Home
          </Link>
        </div>

        <div className="flex items-center gap-4">
          {!loading ? (
            user ? (
              <button
                onClick={handleLogout}
                className="inline-block px-4 py-2 rounded-md bg-red-600 text-white hover:bg-red-700"
              >
                Logout
              </button>
            ) : (
              <div>
                <Link
                  to={"login"}
                  className="inline-block mr-4 px-4 py-2 rounded-md border border-indigo-600 text-indigo-600 hover:bg-indigo-50"
                >
                  Login
                </Link>
                <Link
                  to={"signUp"}
                  className="inline-block px-4 py-2 rounded-md bg-indigo-600 text-white hover:bg-indigo-700"
                >
                  Signup
                </Link>
              </div>
            )
          ) : (
            <h1>Loading...</h1>
          )}

          {user && (
            <div className="relative ml-2">
              <button
                onClick={handleToggleProfile}
                aria-haspopup="menu"
                aria-expanded={open}
                className="w-10 h-10 rounded-full border overflow-hidden flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-indigo-400"
                title="Account menu"
              >
                <img
                  src={
                    user
                      ? user.photoURL
                      : "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAALkAAACUCAMAAAD4QXiGAAAAY1BMVEX///8AAAD39/fBwcH6+vr09PQgICATExPf398nJycbGxvx8fGOjo4EBAQNDQ3GxsbQ0NCzs7NcXFx+fn4tLS10dHSrq6uYmJhLS0tAQEA4ODjq6urY2Ni6urqenp5nZ2dUVFRyah51AAAEEUlEQVR4nO2bC3OqOhCASQiv8BBErApi//+vvLvR23uqqMm55OHMftN2rMXp57LZhLBGEUEQBEEQBEEQBEEQBEEQBEF8IEk+5YlvCUNEsul37Mqu3yTCt5AmZTuw3wxt6VtKAxHfe9foHgcf97FP2RJpP/pWe81ULHojxeRb7hXdU2+k8633FLGXKqmXqZnch5rs8fNUuSVM7FtxmXz3RhyKe+5bcpHlonKXML4ll/h6K458+dZ8RCNXAs2XSkucscq36D35QdP8EFrQ95rijO19q/6m7LXN+7DWjflJ2/wUVrq02uKMtb5lf3E2MD/7lv2Fbk1EgqqLQn+AwhANacUo7q/gXjGQ+Rp8brZ87gg1mPxDuxz93Jkof39B9C9pWLN/qV9chrBWXJ+7yo2mo6b4MbitLt10GXyLPtC+2ya6UoRVWRR6k1FY09ANnW2LnW/JRTavpWVRZPXGt+QyLytjWmQyuIr4w4sNumYni2YWQS0T/2RunpoXaTZH3LfgDyK5c+lO7HHzv1bPHLvo/miPPJhH7eUx3lkK6pcpEsEki+DKXKA9V1bwDMd7RY1kTdrctBv4re54xNWxQnB+fbG/E8B5kiQoBD8En0Zlgz77Q8GymskMayG4F0eoKcqYi7IthUiEOtTXrXX430Ioc/je9Owy4kPwAa32a9geU7AujtvhqxURV7EWuBq+bDiemuuRXkBjMAeLKK8almEmQxTBB+PO8zY+d+e4zYVKJfiCrJoucFzW5/C24XT5Shd19jkGsjuyOpUNO3XiZq40VUSFegoHBDzanxrMe3bo4DkVcS9RV5l6TQAmZQowth3VGExAPIkSfst7oYZClG9rlqJ51jRDqfK+LL3EHX0gASRW7BRsMgg7q6bkWkDAHKN/qyOC5xWWnKs5jN1m8miOmSDO4IPqmZRQTiCL0yoeb38TPxV8jKsUy03TsAarDr4EUwsHiR/4LBcm+kvVTf8ZiamrLgurAjn7nFGrJ7f55emwHap5P1fD9nBaeHdqUeDxKsNkH3QJX9ekwmQzcZnKT1Wcn3eE6FLPPtTPT9LXCOnhptGUrSAOZdT5LmOZvmgf0gdmVdfbjP0q4kjvVtzk/uc7nKb6qNtZocO3y07G/1/J/8ThXNrq9Q/psnO2S8pN7iHq0Ltae+UrizPmqqivHXJnlbFcXZwxN9PRuoXlipPyIvQbn/Q5uVgzxmusEe+RLnqN1x+fiIMxOm6tmG/tLwHeNpn/HQ5a0036QUywfguJ26iJSGV7BWApzR0k+qTfyGJGaruTwaR5yAzbS93Ymrnt4mKrtNgvLnqfA/kbLH92xKil0gzLDZhGbaxmWG565d/WzL8tT0VtbIsA26QIgiAIgiAIgiAIgiAIgiAI4uP4B/9AMCwwgD47AAAAAElFTkSuQmCC"
                  }
                  alt="avatar"
                  className="w-full h-full object-cover"
                />
              </button>

              {/* Menu */}
              <div
                className={`absolute right-0 mt-2 w-48 p-2 bg-white rounded shadow-lg transition-transform transform origin-top-right
                ${
                  open
                    ? "opacity-100 translate-y-0 pointer-events-auto"
                    : "opacity-0 -translate-y-2 pointer-events-none"
                }
              `}
                role="menu"
                aria-hidden={!open}
              >
                <div className="flex items-center gap-3 px-1 py-1">
                  <div>
                    <div className="font-semibold text-sm">
                      {loading ? "Loading..." : user.displayName}
                    </div>
                    <div className="text-xs text-gray-500">
                      {loading ? "Loading..." : user.email}
                    </div>
                  </div>
                </div>

                <div className="mt-3 border-t pt-3 flex flex-col gap-2">
                  <Link
                    to={"/myProfile"}
                    role="menuitem"
                    className="text-sm px-2 py-1 rounded hover:bg-gray-50"
                  >
                    My Profile
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
