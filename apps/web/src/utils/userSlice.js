import { createSlice } from "@reduxjs/toolkit";

// Define Mock User directly here to avoid import errors
const MOCK_USER = {
    _id: "mock_user_1",
    firstName: "Sarah",
    lastName: "Traveler",
    email: "sarah@trawell.com",
    photoUrl: "https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp",
    about: "Solo backpacker loving Europe!",
    age: 25,
    gender: "Female"
};

const userSlice = createSlice({
    name: "user",
    initialState: MOCK_USER,
    reducers: {
        addUser : (state, action) =>{
            return action.payload;
        },
        removeUser : (state, action) => {
            return null;
        }
    }
})

export const {addUser, removeUser} = userSlice.actions;
export default userSlice.reducer;