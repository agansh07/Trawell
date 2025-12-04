// apps/web/src/components/Requests.jsx
import React, { useEffect } from "react";
import { BASE_URL } from "../utils/constants";
import { useDispatch, useSelector } from "react-redux";
import { addRequest } from "../utils/requestSlice"; // Re-using addRequest to update list
import CardDemo from "./ConnectionCard"; 

const Requests = () => {
  const dispatch = useDispatch();
  const reqs = useSelector((store) => store.requests);

  // MOCK DATA: Simulate incoming connection requests
  const MOCK_REQUESTS = [
    {
      _id: "req1",
      fromUserId: {
        _id: "user2",
        firstName: "Jessica",
        lastName: "Jones",
        photoUrl: "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp",
        age: 29,
        gender: "Female",
        about: "Loves photography and hiking."
      },
      status: "interested"
    },
    {
      _id: "req2",
      fromUserId: {
        _id: "user3",
        firstName: "David",
        lastName: "Smith",
        photoUrl: "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp",
        age: 34,
        gender: "Male",
        about: "Digital nomad looking for travel buddies."
      },
      status: "interested"
    }
  ];

  const fetchRequests = async () => {
    try {
      console.log("Loading mock requests...");
      dispatch(addRequest(MOCK_REQUESTS));
    } catch (err) {
      console.log(err);
    }
  };

  const reviewRequest = async (status, requestId) => {
    try {
      // FRONTEND ONLY MODE:
      console.log(`Request ${requestId} ${status}ed!`);
      
      // FIXED: Update UI state by filtering out the handled request
      if (reqs) {
          const updatedRequests = reqs.filter(r => r._id !== requestId);
          dispatch(addRequest(updatedRequests));
      }
      
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  if (!reqs) return null;
  if (reqs.length === 0) return <h1 className="text-center mt-10 text-xl">No Pending Requests</h1>;

  return (
    <div className="text-center p-4">
      <h1 className="text-black text-3xl font-bold mb-6">Connection Requests</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {reqs.filter(req => req?.fromUserId).map((req) => (
          <div key={req?.fromUserId?._id || req._id} className="flex flex-col items-center">
            {/* Card */}
            <CardDemo connection={req?.fromUserId} />

            {/* Buttons */}
            <div className="m-3 flex justify-between gap-4 w-full max-w-[250px]">
              <button
                onClick={() => reviewRequest("accept", req?._id)}
                className="flex-1 px-4 py-2 rounded-md border font-semibold border-black bg-blue-500 text-white hover:bg-blue-600 transition duration-200"
              >
                Accept
              </button>
              <button
                onClick={() => reviewRequest("reject", req?._id)}
                className="flex-1 px-4 py-2 rounded-md border font-semibold border-gray-300 bg-white text-black hover:bg-gray-50 transition duration-200"
              >
                Reject
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Requests;