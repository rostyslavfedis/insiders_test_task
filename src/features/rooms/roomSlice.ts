import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import * as roomsAPI from "../../api/rooms";

interface Room {
    id: string;
    name: string;
    description: string;
}

interface RoomsState {
    rooms: Room[];
    status: "idle" | "loading" | "succeeded" | "failed";
    error: string | null;
}

const initialState: RoomsState = {
    rooms: [],
    status: "idle",
    error: null,
};

export const fetchRooms = createAsyncThunk("rooms/fetchRooms", async () => {
    return await roomsAPI.getRooms();
});

export const createRoom = createAsyncThunk(
    "rooms/createRoom",
    async (data: { name: string; description: string }) => {
        return await roomsAPI.addRoom(data.name, data.description);
    }
);

export const editRoom = createAsyncThunk(
    "rooms/editRoom",
    async ({ id, data }: { id: string; data: { name?: string; description?: string } }) => {
        await roomsAPI.updateRoom(id, data);
        return { id, data };
    }
);

export const removeRoom = createAsyncThunk("rooms/removeRoom", async (id: string) => {
    await roomsAPI.deleteRoom(id);
    return id;
});

const roomsSlice = createSlice({
    name: "rooms",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchRooms.pending, (state) => {
                state.status = "loading";
            })
            .addCase(fetchRooms.fulfilled, (state, action) => {
                state.status = "succeeded";
                state.rooms = action.payload;
            })
            .addCase(fetchRooms.rejected, (state, action) => {
                state.status = "failed";
                state.error = action.error.message || null;
            })
            .addCase(createRoom.fulfilled, (state, action) => {
                state.rooms.push(action.payload);
            })
            .addCase(editRoom.fulfilled, (state, action) => {
                const index = state.rooms.findIndex((r) => r.id === action.payload.id);
                if (index !== -1) state.rooms[index] = { ...state.rooms[index], ...action.payload.data };
            })
            .addCase(removeRoom.fulfilled, (state, action) => {
                state.rooms = state.rooms.filter((r) => r.id !== action.payload);
            });
    },
});

export default roomsSlice.reducer;
