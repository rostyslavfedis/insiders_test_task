import React, { useState } from "react";
import {
    Box,
    Button,
    Modal,
    TextField,
    Typography,
} from "@mui/material";
import { useAppDispatch } from "../hooks/reduxHooks";
import {createBooking, fetchBookingsAll} from "../features/bookings/bookingSlice";
import { getAuth } from "firebase/auth"; // ✅ додали це

interface BookRoomModalProps {
    open: boolean;
    onClose: () => void;
    roomId: string;
}

const BookRoomModal: React.FC<BookRoomModalProps> = ({ open, onClose, roomId }) => {
    const dispatch = useAppDispatch();

    const [date, setDate] = useState("");
    const [time, setTime] = useState("");
    const [description, setDescription] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const auth = getAuth();
        const user = auth.currentUser;

        if (!user) {
            alert("You must be logged in to book a room.");
            return;
        }

        try {
            await dispatch(
                createBooking({
                    roomId,
                    userId: user.uid,
                    date,
                    time,
                    description,
                })
            ).unwrap();

            alert("Room booked successfully!");
            onClose();


            dispatch(fetchBookingsAll());
        } catch (err: any) {
            alert(err.message || "Failed to book room.");
        }
    };

    return (
        <Modal open={open} onClose={onClose}>
            <Box
                component="form"
                onSubmit={handleSubmit}
                sx={{
                    p: 4,
                    backgroundColor: "white",
                    width: 400,
                    margin: "100px auto",
                    borderRadius: 2,
                    boxShadow: 24,
                    display: "flex",
                    flexDirection: "column",
                    gap: 2,
                }}
            >
                <Typography variant="h6" textAlign="center">
                    Create Booking
                </Typography>

                <TextField
                    label="Date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    InputLabelProps={{ shrink: true }}
                    required
                />
                <TextField
                    label="Time"
                    type="time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    InputLabelProps={{ shrink: true }}
                    required
                />
                <TextField
                    label="Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    multiline
                    minRows={2}
                    required
                />

                <Button variant="contained" type="submit">
                    Book Room
                </Button>
            </Box>
        </Modal>
    );
};

export default BookRoomModal;