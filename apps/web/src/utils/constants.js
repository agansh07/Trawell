export const BASE_URL = "http://localhost:7777";

export const availableLanguages = [
    'English', 'French', 'Spanish', 'German', 'Chinese', 'Japanese', 
    'Hindi', 'Punjabi', 'Arabic', 'Russian', 'Portuguese', 'Korean'
];

export const availableInterests = [
    { name: 'Adventure', icon: '🏃' },
    { name: 'Beach', icon: '🏖️' },
    { name: 'Camping', icon: '⛺' },
    { name: 'Photography', icon: '📸' },
    { name: 'Hiking', icon: '🥾' },
    { name: 'Cooking', icon: '👨‍🍳' },
    { name: 'Music', icon: '🎵' },
    { name: 'Reading', icon: '📚' },
    { name: 'Sports', icon: '⚽' },
    { name: 'Art', icon: '🎨' },
    { name: 'Travel', icon: '✈️' },
    { name: 'Gaming', icon: '🎮' }
];

export const countries = [
    { code: 'CA', name: 'Canada', flag: '🇨🇦' },
    { code: 'US', name: 'United States', flag: '🇺🇸' },
    { code: 'GB', name: 'United Kingdom', flag: '🇬🇧' },
    { code: 'IN', name: 'India', flag: '🇮🇳' },
    { code: 'AU', name: 'Australia', flag: '🇦🇺' },
    { code: 'FR', name: 'France', flag: '🇫🇷' },
    { code: 'IT', name: 'Italy', flag: '🇮🇹' },
    { code: 'JP', name: 'Japan', flag: '🇯🇵' },
    { code: 'DE', name: 'Germany', flag: '🇩🇪' },
    { code: 'ES', name: 'Spain', flag: '🇪🇸' }
];

// --- MOCK DATA FOR FRONTEND DEMO ---

export const MOCK_USER = {
    _id: "mock_user_1",
    firstName: "Sarah",
    lastName: "Traveler",
    email: "sarah@trawell.com",
    photoUrl: "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp",
    about: "Solo backpacker loving Europe!",
    age: 25,
    gender: "Female"
};

export const MOCK_FEED = [
    { _id: "1", firstName: "Mike", lastName: "Adventure", age: 30, gender: "Male", photoUrl: "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp", about: "Looking for hiking buddies in Nepal.", interests: ["Hiking", "Photography"] },
    { _id: "2", firstName: "Emma", lastName: "Explorer", age: 22, gender: "Female", photoUrl: "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp", about: "First time in Tokyo! Need a food guide.", interests: ["Cooking", "Art"] },
    { _id: "3", firstName: "John", lastName: "Doe", age: 28, gender: "Male", photoUrl: "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp", about: "Backpacking across South America.", interests: ["Travel", "Music"] },
];

export const MOCK_TRIPS = [
    {
        id: 1,
        destination: "Paris, France",
        startDate: "2024-06-10",
        endDate: "2024-06-20",
        budget: "$2000",
        companions: [MOCK_USER, { firstName: "Mike", photoUrl: "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp" }]
    },
    {
        id: 2,
        destination: "Bali, Indonesia",
        startDate: "2024-08-01",
        endDate: "2024-08-15",
        budget: "$1500",
        companions: [MOCK_USER]
    }
];