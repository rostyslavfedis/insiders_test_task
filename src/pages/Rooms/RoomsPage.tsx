import { useEffect, useState } from "react";

import {useAppDispatch, useAppSelector} from "../../hooks/reduxHooks";
import {createRoom, editRoom, fetchRooms, removeRoom} from "../../features/rooms/roomSlice";
import { Dialog, DialogTitle, DialogContent, DialogActions, TextField, Button, Box, Typography, Card, CardContent, CardActions } from "@mui/material";
import BookRoomModal from "../../components/BookingModal";
import {fetchBookingsAll} from "../../features/bookings/bookingSlice";
import { logoutUser } from "../../features/auth/authThunk";
import {getAuth, signOut} from "firebase/auth";
import {useNavigate} from "react-router-dom";
import GroupsIcon from '@mui/icons-material/Groups';

export const RoomsPage = () => {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const { rooms, status } = useAppSelector((state) => state.rooms);
    const { bookings } = useAppSelector((state) => state.bookings);

    const [newRoom, setNewRoom] = useState({ name: "", description: "" });
    const [editRoomData, setEditRoomData] = useState<{ id: string; name: string; description: string } | null>(null);
    const [editDialogOpen, setEditDialogOpen] = useState(false);
    const [bookingDialogOpen, setBookingDialogOpen] = useState(false);
    const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);

    const handleBook = (roomId: string) => {
        setSelectedRoomId(roomId);
        setBookingDialogOpen(true);
    };

    useEffect(() => {
        dispatch(fetchRooms());
        dispatch(fetchBookingsAll());
    }, [dispatch]);

    useEffect(() => {

    }, []);

    const handleLogout = async () => {
        const auth = getAuth();
        await signOut(auth);  // логаут з Firebase
        dispatch(logoutUser()); // очищаємо стан Redux
        navigate("/login"); // перекидаємо на сторінку логіна
    };

    console.log(bookings);
    const handleAddRoom = () => {
        if (newRoom.name) {
            dispatch(createRoom(newRoom));
            setNewRoom({ name: "", description: "" });
        }
    };

    const handleDeleteRoom = (id: string) => {
        dispatch(removeRoom(id));
    };

    const handleOpenEdit = (room: { id: string; name: string; description: string }) => {
        setEditRoomData(room);
        setEditDialogOpen(true);
    };

    const handleCloseEdit = () => {
        setEditDialogOpen(false);
        setEditRoomData(null);
    };

    const handleSaveEdit = () => {
        if (editRoomData) {
            dispatch(editRoom({ id: editRoomData.id, data: { name: editRoomData.name, description: editRoomData.description } }));
            handleCloseEdit();
        }
    };

    return (
        <Box sx={{ p: 4 }}>
            <Box sx={{ display: "flex", justifyContent: "space-between", mb: 3 }}>
                <div>
                <Typography sx={{ display: "flex", alignItems: "center"}}
                            variant="h4">Meeting Rooms <GroupsIcon fontSize={"large"} /> </Typography>

                </div>
                <Button variant="outlined" color="error" onClick={handleLogout}>
                    Log out
                </Button>
            </Box>
            <Box sx={{ display: "flex", gap: 2, mb: 3 }}>
                <TextField
                    label="Room Name"
                    value={newRoom.name}
                    onChange={(e) => setNewRoom({ ...newRoom, name: e.target.value })}
                />
                <TextField
                    label="Description"
                    value={newRoom.description}
                    onChange={(e) => setNewRoom({ ...newRoom, description: e.target.value })}
                />
                <Button variant="contained" onClick={handleAddRoom}>Add Room</Button>
            </Box>

            {status === "loading" ? (
                <Typography>Loading...</Typography>
            ) : (
                rooms.map((room) => {
                    const roomBookings = bookings.filter((b) => b.roomId === room.id);
                    const isBooked = roomBookings.length > 0;

                    return (
                        <Card
                            key={room.id}
                            sx={{
                                mb: 2,
                            }}
                        >
                            <CardContent>
                                <Typography variant="h6">{room.name}</Typography>
                                <Typography color="text.secondary">{room.description}</Typography>

                                {isBooked && roomBookings.map((b) => (
                                        <Box key={b.id} mt={1}>
                                            <Typography variant="body2" color="error">
                                                Booked for: {b.date} at {b.time}
                                            </Typography>
                                            <Typography variant="body2" color="text.secondary">
                                                Description: {b.description}
                                            </Typography>
                                        </Box>
                                    ))}
                            </CardContent>

                            <CardActions>
                                <Button
                                    variant="contained"
                                    onClick={() => handleBook(room.id)}
                                >
                                    Book
                                </Button>
                                <Button color="primary" onClick={() => handleOpenEdit(room)}>
                                    Edit
                                </Button>
                                <Button color="error" onClick={() => handleDeleteRoom(room.id)}>
                                    Delete
                                </Button>
                            </CardActions>
                        </Card>
                    );
                })
            )}


            {selectedRoomId && (
                <BookRoomModal
                    open={bookingDialogOpen}
                    onClose={() => setBookingDialogOpen(false)}
                    roomId={selectedRoomId}
                />
            )}
            <Dialog open={editDialogOpen} onClose={handleCloseEdit}>
                <DialogTitle>Edit Room</DialogTitle>
                <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 2 }}>
                    <TextField
                        sx={{ mt: 1 }}
                        label="Name"
                        value={editRoomData?.name || ""}
                        onChange={(e) => setEditRoomData(prev => prev ? { ...prev, name: e.target.value } : null)}
                    />
                    <TextField
                        label="Description"
                        value={editRoomData?.description || ""}
                        onChange={(e) => setEditRoomData(prev => prev ? { ...prev, description: e.target.value } : null)}
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleCloseEdit}>Cancel</Button>
                    <Button variant="contained" onClick={handleSaveEdit}>Save</Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};
