import axios from "axios";
import React, { useEffect } from "react";
// FIX: Changed 'contants' to 'constants'
import { BASE_URL } from "../utils/constants"; 
import { useDispatch, useSelector } from "react-redux";
import { addConnection } from "../utils/connectionsSlice";
import CardDemo from "./ConnectionCard";

// Mock data for demo purposes since backend is off
const MOCK_CONNECTIONS = [
    { _id: "c1", firstName: "Alice", lastName: "Wonder", photoUrl: "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp", age: 28, gender: "Female", about: "Loves hiking and photography." },
    { _id: "c2", firstName: "Bob", lastName: "Builder", photoUrl: "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp", age: 32, gender: "Male", about: "Always ready for a new adventure." },
    { _id: "c3", firstName: "Charlie", lastName: "Chaplin", photoUrl: "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp", age: 25, gender: "Male", about: "Traveling with humor." },
    { _id: "c4", firstName: "Diana", lastName: "Prince", photoUrl: "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp", age: 27, gender: "Female", about: "Exploring the world solo." },
];

const Connections = () => {
  const dispatch = useDispatch();
  const connections = useSelector((store) => store.connections);

  const fetchConnection = async () => {
    try {
      // COMMENTED OUT FOR FRONTEND DEMO:
      // const res = await axios.get(`${BASE_URL}/user/connections`, {
      //   withCredentials: true,
      // });
      // dispatch(addConnection(res?.data?.data));

      // USING MOCK DATA:
      console.log("Loading mock connections...");
      dispatch(addConnection(MOCK_CONNECTIONS));

    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchConnection();
  }, []);

  if (!connections) return null;

  if (connections.length === 0) return <h1 className="text-center mt-10 text-xl">No Connections Found</h1>;

  return (
    <div className="text-center p-4">
      <h1 className="text-black text-3xl font-bold mb-6">Your Connections</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {connections.map((connection) => (
          <div key={connection._id || connection.id} className="flex justify-center">
            <CardDemo connection={connection} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Connections;