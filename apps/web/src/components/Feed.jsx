import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setFeed } from "../utils/feedSlice";
import Card from "./Card";
import { MOCK_FEED } from "../utils/constants"; // Import Mock Data

const Feed = () => {
  const dispatch = useDispatch();
  const feed = useSelector((store) => store.feed);
  const [loading, setLoading] = useState(true);

  const getFeed = async () => {
    // SIMULATE API CALL
    setTimeout(() => {
        console.log("Using Mock Data for Feed");
        dispatch(setFeed(MOCK_FEED));
        setLoading(false);
    }, 500);
  };

  useEffect(() => {
    getFeed();
  }, []);

  if (loading) {
    return <div className="flex justify-center items-center h-96">
      <div className="loading loading-spinner loading-lg text-primary"></div>
    </div>;
  }

  if (!feed || feed.length === 0) {
    return <div className="flex justify-center items-center h-96">
      <div className="text-lg font-semibold text-gray-500">No travelers found nearby.</div>
    </div>;
  }

  return (
    <div className="flex flex-col items-center space-y-6 p-4 w-full">
      <h2 className="text-3xl font-bold text-gray-800 my-4">Find Your Travel Buddy 🌍</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {feed.map((user, index) => (
          <Card key={user._id || index} user={user} />
        ))}
      </div>
    </div>
  );
};

export default Feed;