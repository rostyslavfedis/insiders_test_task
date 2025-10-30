import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice";
import roomsReducer from "../features/rooms/roomSlice";
import bookingsReducer from "../features/bookings/bookingSlice";

export const store = configureStore({
    reducer: {
        auth: authReducer,
        rooms: roomsReducer,
        bookings: bookingsReducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
