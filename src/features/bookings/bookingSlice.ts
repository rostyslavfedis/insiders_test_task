import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as bookingsAPI from "../../api/booking";
import {getBookings} from "../../api/booking";

interface Booking {
    id: string;
    roomId: string;
    userId: string;
    date: string;
    time: string;
    description: string;
}

interface BookingsState {
    bookings: Booking[];
    status: "idle" | "loading" | "succeeded" | "failed";
    error: string | null;
}

const initialState: BookingsState = {
    bookings: [],
    status: "idle",
    error: null,
};

// Thunks
export const fetchBookings = createAsyncThunk("bookings/fetchBookings", async (roomId: string) => {
    return await bookingsAPI.getBookingsByRoom(roomId) as  Booking[];
});

export const fetchBookingsAll = createAsyncThunk("bookings/fetchBookingsAll", async () => {
    return await getBookings();
});

export const createBooking = createAsyncThunk(
    "bookings/createBooking",
    async (data: { roomId: string; userId: string; date: string; time: string; description: string }) => {
        return await bookingsAPI.addBooking(data.roomId, data.userId, data.date, data.time, data.description);
    }
);

export const removeBooking = createAsyncThunk("bookings/removeBooking", async (id: string) => {
    await bookingsAPI.deleteBooking(id);
    return id;
});

const bookingsSlice = createSlice({
    name: "bookings",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchBookings.pending, (state) => { state.status = "loading"; })
            .addCase(fetchBookings.fulfilled, (state, action) => {
                state.status = "succeeded";
                state.bookings = action.payload as Booking[];
            })
            .addCase(fetchBookings.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.error.message || null;
            })
            .addCase(createBooking.fulfilled, (state, action) => {
                state.bookings.push(action.payload);
            })
            .addCase(removeBooking.fulfilled, (state, action) => {
                state.bookings = state.bookings.filter(b => b.id !== action.payload);
            })
            .addCase(fetchBookingsAll.pending, (state) => {
            state.status = "loading";
            })
            .addCase(fetchBookingsAll.fulfilled, (state, action) => {
                state.status = "succeeded";
                state.bookings = action.payload;
            })
            .addCase(fetchBookingsAll.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.error.message || "Error loading bookings";
            });
    },
});

export default bookingsSlice.reducer;
