import React, { useState } from 'react';
import { MOCK_TRIPS } from '../utils/constants';
import { Calendar, MapPin, DollarSign, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';

const Trips = () => {
  const [trips, setTrips] = useState(MOCK_TRIPS);

  return (
    <div className="p-8 w-full max-w-5xl">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">My Upcoming Trips</h1>
        <button className="btn btn-primary gap-2 text-white">
          <Plus size={20} /> Create Trip
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {trips.map((trip) => (
          <div key={trip.id} className="card bg-base-100 shadow-xl border border-gray-100 hover:shadow-2xl transition-all">
            <div className="card-body">
              <h2 className="card-title text-2xl flex items-center gap-2">
                <MapPin className="text-primary" /> {trip.destination}
              </h2>
              
              <div className="space-y-2 my-4">
                <div className="flex items-center gap-2 text-gray-600">
                  <Calendar size={18} />
                  <span>{trip.startDate} — {trip.endDate}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <DollarSign size={18} />
                  <span>Budget: {trip.budget}</span>
                </div>
              </div>

              <div className="divider">Companions</div>
              
              <div className="flex -space-x-4 mb-4">
                {trip.companions.map((comp, i) => (
                    <img key={i} className="w-10 h-10 rounded-full border-2 border-white" src={comp.photoUrl} alt={comp.firstName} />
                ))}
                <button className="w-10 h-10 rounded-full bg-gray-100 border-2 border-white flex items-center justify-center text-xs text-gray-500 font-bold">
                    +
                </button>
              </div>

              <div className="card-actions justify-end mt-2">
                <button className="btn btn-outline btn-sm">View Itinerary</button>
                <Link to="/cost-split" className="btn btn-primary btn-sm text-white">Split Costs</Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Trips;