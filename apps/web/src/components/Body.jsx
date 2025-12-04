import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import { Outlet, useLocation } from "react-router";
import MainBackground from "./MainBackground";
import CreateAccount from "./CreateAccount";
// FIX: Changed 'contants' to 'constants'
import { BASE_URL } from "../utils/constants";
import { addUser } from "../utils/userSlice";
import Sidebar from "./Sidebar";

const Body = () => {
  const [isOpen, setIsOpen] = useState(true); // Default sidebar to open for better UX
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((store) => store.user);
  const location = useLocation();

  const fetchUser = async () => {
    // FRONTEND ONLY MODE:
    // We already initialized 'user' with MOCK_USER in userSlice.js.
    // So we skip the API call here to prevent errors.
    if (user) return; 
    
    /* try {
      const res = await axios.get(`${BASE_URL}/user/1`, {
        withCredentials: true,
      });
      dispatch(addUser(res.data));
    } catch (err) {
      if (err.response?.status === 401) navigate("/");
      console.error(err);
    } 
    */
  };

  useEffect(() => {
    fetchUser();
  }, []);

  const toggleSidebar = () => {
    setIsOpen((prev) => !prev);
  };

  // Logic to hide background/footer on specific pages
  const hideBackgroundAndFooter =
    location.pathname === "/feed" || 
    location.pathname === "/profile" || 
    location.pathname === "/connections" || 
    location.pathname === "/requests" ||
    location.pathname === "/trips" ||     // Added Trips
    location.pathname === "/cost-split";  // Added Cost Split

  return (
    <div>
      <Header toggleSidebar={toggleSidebar} />
      
      {!hideBackgroundAndFooter && <MainBackground />}
      
      {/* Hide CreateAccount modal for logged-in mock user context */}
      {/* {!hideBackgroundAndFooter && <CreateAccount />} */}

      <div className="flex w-full min-h-[calc(100vh-64px)]"> 
        {/* Only show Sidebar on main app pages, not landing page */}
        {location.pathname !== "/" && <Sidebar isOpen={isOpen} />}
        
        <div className="flex-grow flex justify-center bg-gray-50 p-4">
          <Outlet />
        </div>
      </div>

      {!hideBackgroundAndFooter && <Footer />}
    </div>
  );
};

export default Body;