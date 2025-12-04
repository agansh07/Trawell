import React from "react";
import { Earth, AlignJustify } from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import { Link, useNavigate, useLocation } from "react-router-dom";
// FIX: Changed 'contants' to 'constants'
import { BASE_URL } from "../utils/constants";
import { removeUser } from "../utils/userSlice";

const Header = ({ toggleSidebar }) => {
  const user = useSelector((store) => store.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  // Handle image source: Support both API data (profileImage) and Mock Data (photoUrl)
  const userImage = user?.profileImage || user?.user?.profileImage || user?.photoUrl || "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp";

  const logoutUser = async () => {
    try {
      // FRONTEND ONLY MODE:
      // Commented out backend logout call to prevent errors
      /* const res = await axios.post(
        `${BASE_URL}/logout`,
        {},
        { withCredentials: true }
      );
      */
      
      console.log("Logging out (Frontend Demo)...");
      
      // Clear user from Redux
      dispatch(removeUser());
      
      // Redirect to landing page
      navigate("/");
      
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <>
      <div className="navbar sticky mt-4 px-5 text-black top-0 z-50 bg-white/80 backdrop-blur-md shadow-sm">
        <div className="flex-1">
          {user ? (
            <div className="flex items-center gap-2">
              {location.pathname !== "/" && (
                <div className="hover:bg-gray-100 p-2 rounded-full transition-colors">
                  <AlignJustify
                    className="size-6 cursor-pointer"
                    onClick={toggleSidebar}
                  />
                </div>
              )}
              <Link to={"/feed"} className="btn btn-ghost text-4xl font-bold flex items-center gap-2">
                <Earth className="size-8" />
                <span className="hidden sm:inline">Trawell</span>
              </Link>
            </div>
          ) : (
            <Link to={"/"} className="btn btn-ghost text-4xl font-bold flex items-center gap-2">
              <Earth className="size-8" />
              Trawell
            </Link>
          )}
          
          {!user && (
            <ul className="hidden md:flex gap-6 ml-8 text-lg font-medium text-gray-600">
              <li><a className="hover:text-black cursor-pointer">Products</a></li>
              <li><a className="hover:text-black cursor-pointer">About Us</a></li>
              <li><a className="hover:text-black cursor-pointer">Blog</a></li>
              <li><a className="hover:text-black cursor-pointer">Trips</a></li>
            </ul>
          )}
        </div>
        
        {user && (
          <div className="flex-none gap-2">
            <div className="dropdown dropdown-end">
              <div
                tabIndex={0}
                role="button"
                className="btn btn-ghost btn-circle avatar ring ring-primary ring-offset-base-100 ring-offset-2"
              >
                <div className="w-10 rounded-full">
                  <img alt="User Profile" src={userImage} />
                </div>
              </div>
              <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content bg-base-100 rounded-box z-[1] mt-3 w-52 p-2 shadow-lg border border-gray-100"
              >
                <li className="border-b border-gray-100 pb-2 mb-2">
                  <div className="font-semibold px-4 py-2 pointer-events-none text-gray-500">
                    Hi, {user.firstName || "Traveler"}
                  </div>
                </li>
                <li>
                  <Link to="/profile" className="justify-between">
                    Profile
                  </Link>
                </li>
                <li>
                  <Link to="/trips">My Trips</Link>
                </li>
                <li>
                  <button onClick={logoutUser} className="text-red-500 hover:bg-red-50">Logout</button>
                </li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Header;