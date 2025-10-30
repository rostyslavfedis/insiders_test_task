import { db } from "./firebase";
import { collection, addDoc, getDocs, doc, deleteDoc, query, where } from "firebase/firestore";

export interface Booking {
    id: string;
    roomId: string;
    userId: string;
    date: string;
    time: string;
    description: string;
}

const bookingsCollection = collection(db, "bookings");

export const getBookings = async (): Promise<Booking[]> => {
    const snapshot = await getDocs(bookingsCollection);
    return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as Booking));
};

export const getBookingsByRoom = async (roomId: string) => {
    const q = query(bookingsCollection, where("roomId", "==", roomId));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

export const addBooking = async (
    roomId: string,
    userId: string,
    date: string,
    time: string,
    description: string
): Promise<Booking> => {
    // Перевірка на конфлікт
    const existingBookings = await getBookingsByRoom(roomId);
    const conflict = existingBookings.find(
        // @ts-ignore
        (b) => b.date === date && b.time === time
    );

    if (conflict) throw new Error("This time slot is already booked. Please choose another.");

    const docRef = await addDoc(bookingsCollection, {
        roomId,
        userId,
        date,
        time,
        description,
    });

    return { id: docRef.id, roomId, userId, date, time, description };
};

export const deleteBooking = async (id: string) => {
    await deleteDoc(doc(db, "bookings", id));
};
