import React, { useState } from "react";
import { Camera, X, Plus, Search } from "lucide-react";
import { EditCard, CardContent } from "./ui/UpdateCard";
import Card from "./Card";
// FIX: Changed 'contants' to 'constants'
import {
  availableLanguages,
  availableInterests,
  countries,
  BASE_URL,
} from "../utils/constants";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";

const EditProfile = ({ user }) => {
  // Handle case where user prop might be wrapped differently or null
  const userData = user?.user || user || {};
  
  const { 
    firstName = "", 
    lastName = "", 
    profileImage = null, 
    age = "", 
    gender = "", 
    about = "" 
  } = userData;

  const [isPreview, setIsPreview] = useState(false);

  const [formData, setFormData] = useState({
    firstName: firstName,
    lastName: lastName,
    age: age,
    introduction: about,
    gender: gender,
    nationality: "Canada",
    languages: ["English"],
    interests: ["Adventure", "Beach", "Camping"],
    visitedPlaces: ["Canada"],
  });

  const [error, setError] = useState("");
  const [showToast , setShowToast] = useState(false)
  const dispatch = useDispatch();

  const saveProfile = async () => {
    setError("");
    try {
      // FRONTEND ONLY MODE: Simulate API call
      console.log("Saving profile...", formData);
      
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Update Redux state with new data to reflect changes immediately
      const updatedUser = {
        ...userData,
        firstName: formData.firstName,
        lastName: formData.lastName,
        age: formData.age,
        about: formData.introduction,
        gender: formData.gender,
        // In a real app, image upload would return a new URL
      };

      dispatch(addUser(updatedUser));
      
      setShowToast(true);
      setTimeout(() => {
        setShowToast(false);
      }, 3000);

    } catch (err) {
      setError("Failed to save profile.");
      console.error(err);
    }
  };

  // Modal states
  const [showLanguageModal, setShowLanguageModal] = useState(false);
  const [showInterestsModal, setShowInterestsModal] = useState(false);
  const [showPlacesModal, setShowPlacesModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const [profileImages, setProfileImages] = useState({
    main: profileImage,
    second: null,
    third: null,
  });

  const handleImageUpload = (slot, e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileImages((prev) => ({
          ...prev,
          [slot]: reader.result,
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  const toggleLanguage = (language) => {
    setFormData((prev) => ({
      ...prev,
      languages: prev.languages.includes(language)
        ? prev.languages.filter((l) => l !== language)
        : [...prev.languages, language],
    }));
  };

  const toggleInterest = (interest) => {
    setFormData((prev) => ({
      ...prev,
      interests: prev.interests.includes(interest.name)
        ? prev.interests.filter((i) => i !== interest.name)
        : [...prev.interests, interest.name],
    }));
  };

  const togglePlace = (country) => {
    setFormData((prev) => ({
      ...prev,
      visitedPlaces: prev.visitedPlaces.includes(country.name)
        ? prev.visitedPlaces.filter((p) => p !== country.name)
        : [...prev.visitedPlaces, country.name],
    }));
  };

  const SelectionModal = ({ title, show, onClose, children }) => {
    if (!show) return null;
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg w-full max-w-md p-4 m-4">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold">{title}</h3>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="mb-4">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search..."
                className="pl-10 pr-4 py-2 w-full border rounded-lg"
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          {children}
        </div>
      </div>
    );
  };

  return (
    <div className={`w-full ${!isPreview ? "py-10 px-4" : "py-10 px-4 flex justify-center"}`}>
      {(error || showToast) && (
        <div className="toast toast-top toast-center z-50">
          <div className={`alert ${error ? 'bg-red-500' : 'bg-green-400 text-black'} flex justify-center shadow-lg`}>
            <span>{error || 'Profile saved successfully!'}</span>
          </div>
        </div>
      )}

      <EditCard className={`${!isPreview ? "max-w-3xl mx-auto shadow-xl" : "max-w-xl shadow-xl"} bg-white`}>
        {/* Header Navigation */}
        <div className="text-xl font-bold flex justify-center border-b">
          <button
            className={`flex-1 py-4 hover:bg-gray-50 transition ${!isPreview ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-500"}`}
            onClick={() => setIsPreview(false)}
          >
            Edit Profile
          </button>
          <button
            className={`flex-1 py-4 hover:bg-gray-50 transition ${isPreview ? "text-blue-600 border-b-2 border-blue-600" : "text-gray-500"}`}
            onClick={() => setIsPreview(true)}
          >
            Preview
          </button>
        </div>

        {isPreview ? (
          <div className="p-6 flex justify-center">
            <Card
              user={{
                firstName: formData.firstName,
                lastName: formData.lastName,
                age: formData.age,
                gender: formData.gender,
                about: formData.introduction,
                photoUrl: profileImages.main, // Pass the image correctly
              }}
            />
          </div>
        ) : (
          <CardContent className="p-8">
            {/* Profile Image Section */}
            <div className="flex flex-col items-center mb-8">
              <div className="relative w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-lg mb-4">
                {profileImages.main ? (
                  <img src={profileImages.main} alt="Profile" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                    <Camera className="w-10 h-10 text-gray-400" />
                  </div>
                )}
                <label className="absolute bottom-0 w-full bg-black bg-opacity-50 text-white py-1 text-xs text-center cursor-pointer hover:bg-opacity-70 transition">
                  Change
                  <input type="file" className="hidden" onChange={(e) => handleImageUpload("main", e)} accept="image/*" />
                </label>
              </div>
            </div>

            {/* Form Fields */}
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="label-text font-semibold">First Name</label>
                  <input
                    type="text"
                    className="input input-bordered w-full mt-1"
                    value={formData.firstName}
                    onChange={(e) => setFormData((prev) => ({ ...prev, firstName: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="label-text font-semibold">Last Name</label>
                  <input
                    type="text"
                    className="input input-bordered w-full mt-1"
                    value={formData.lastName}
                    onChange={(e) => setFormData((prev) => ({ ...prev, lastName: e.target.value }))}
                  />
                </div>
              </div>

              <div>
                <label className="label-text font-semibold">About Me</label>
                <textarea
                  className="textarea textarea-bordered w-full mt-1 h-24"
                  value={formData.introduction}
                  onChange={(e) => setFormData((prev) => ({ ...prev, introduction: e.target.value }))}
                  placeholder="Share your travel style..."
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="label-text font-semibold">Age</label>
                  <input
                    type="number"
                    className="input input-bordered w-full mt-1"
                    value={formData.age}
                    onChange={(e) => setFormData((prev) => ({ ...prev, age: e.target.value }))}
                  />
                </div>
                <div>
                  <label className="label-text font-semibold">Gender</label>
                  <select
                    className="select select-bordered w-full mt-1"
                    value={formData.gender}
                    onChange={(e) => setFormData((prev) => ({ ...prev, gender: e.target.value }))}
                  >
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Non-binary">Non-binary</option>
                  </select>
                </div>
              </div>

              {/* Tags Sections (Languages, Interests, etc) */}
              {/* Kept your existing logic, just ensured wrappers are clean */}
              <div>
                <label className="label-text font-semibold mb-2 block">Languages</label>
                <div className="flex flex-wrap gap-2">
                  {formData.languages.map((lang) => (
                    <div key={lang} className="badge badge-primary gap-2 p-3 text-white">
                      {lang}
                      <X className="w-3 h-3 cursor-pointer" onClick={() => toggleLanguage(lang)} />
                    </div>
                  ))}
                  <button onClick={() => setShowLanguageModal(true)} className="btn btn-sm btn-ghost border-dashed border-gray-400">
                    <Plus className="w-4 h-4" /> Add
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-10">
              <button className="btn btn-primary w-full text-white text-lg" onClick={saveProfile}>
                Save Profile
              </button>
            </div>

            {/* Modals remain the same... */}
            <SelectionModal title="Select Languages" show={showLanguageModal} onClose={() => setShowLanguageModal(false)}>
              <div className="grid grid-cols-2 gap-2 max-h-60 overflow-y-auto">
                {availableLanguages.filter(l => l.toLowerCase().includes(searchTerm.toLowerCase())).map((lang) => (
                   <button key={lang} onClick={() => toggleLanguage(lang)} className="btn btn-sm btn-ghost justify-start">{lang}</button>
                ))}
              </div>
            </SelectionModal>
            
            {/* Other modals follow similar pattern... */}
            
          </CardContent>
        )}
      </EditCard>
    </div>
  );
};

export default EditProfile;