import React, { useCallback } from "react";
import { CardContainer, CardBody, CardItem } from "./ui/ThreeDCard";
// import axios from "axios"; // Not needed for frontend demo
// FIX: Changed 'contants' to 'constants'
import { BASE_URL } from "../utils/constants";
import { Heart, X } from "lucide-react";
import { useDispatch } from "react-redux";
import { removeFeedCard } from "../utils/feedSlice";
import { useLocation } from "react-router-dom"; // Use react-router-dom for consistency

const Card = ({ user }) => {
  if (!user) {
    return null;
  }

  const location = useLocation();
  // FIX: Handle both 'profileImage' (API) and 'photoUrl' (Mock Data)
  const { _id, firstName, lastName, profileImage, photoUrl, about, age, gender } = user;
  
  const displayImage = profileImage || photoUrl || "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp";

  const capitalize = (str) => {
    if (typeof str !== 'string' || !str) {
      return '';
    }
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
  };
  
  const dispatch = useDispatch();

  const sendRequest = useCallback(
    async (status, userId) => {
      try {
        // FRONTEND ONLY MODE:
        // Simulate API call success
        console.log(`[Mock] Sending ${status} request for user ID: ${userId}`);
        
        // Simulate small network delay
        await new Promise(resolve => setTimeout(resolve, 200));

        // Dispatch action to remove card from feed immediately
        dispatch(removeFeedCard(userId));
        
      } catch (err) {
        console.error("Error:", err.message);
      }
    },
    [dispatch]
  );

  const hideButtons = location.pathname === "/profile";
  
  return (
    <div className="flex justify-center items-center max-h-full rounded-xl bg-[#4586ff] min-h-[600px]">
      <CardContainer>
        <CardBody className="bg-gray-50 border border-gray-300 px-6 pb-6 rounded-lg shadow-lg w-auto sm:w-[30rem]">
          <CardItem translateZ={100} className="w-full mt-5">
            <img
              src={displayImage}
              alt="Profile"
              className="h-[24rem] w-full object-cover rounded-lg shadow-lg"
            />
          </CardItem>
          <CardItem
            translateZ={50}
            className="text-xl font-bold text-gray-800 mt-8"
          >
            {capitalize(firstName) + " " + capitalize(lastName)}
          </CardItem>
          <div className="flex gap-4 mt-2">
            <CardItem translateZ={60} className="text-gray-700 text-md font-semibold">
              {age} years
            </CardItem>
            <CardItem translateZ={60} className="text-gray-700 text-md">
              {capitalize(gender)}
            </CardItem>
          </div>
          <CardItem translateZ={60} className="text-gray-600 text-sm mt-4 min-h-[3rem]">
            {about || "No bio available."}
          </CardItem>
          {!hideButtons && (
            <div className="flex justify-between items-center mt-8 relative z-10 w-full px-4">
              <CardItem
                as="div" // Changed from button to div to avoid nesting button-in-button warnings
                translateZ={20}
              >
                <button
                  className="flex items-center gap-2 px-6 py-3 bg-black text-white font-bold rounded-xl hover:bg-gray-800 transition shadow-xl"
                  onClick={() => sendRequest("pass", _id)}
                >
                  <X size={20} />
                  Pass
                </button>
              </CardItem>
              <CardItem
                as="div"
                translateZ={20}
              >
                <button
                  className="flex items-center gap-2 px-6 py-3 bg-red-500 text-white font-bold rounded-xl hover:bg-red-600 transition shadow-xl"
                  onClick={() => sendRequest("like", _id)}
                >
                  <Heart size={20} fill="white" />
                  Like
                </button>
              </CardItem>
            </div>
          )}
        </CardBody>
      </CardContainer>
    </div>
  );
};

export default Card;