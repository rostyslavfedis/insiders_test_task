import { db } from "./firebase";
import { collection, addDoc, getDocs, updateDoc, deleteDoc, doc } from "firebase/firestore";

const roomsCollection = collection(db, "rooms");

export const getRooms = async () => {
    const snapshot = await getDocs(roomsCollection);
    return snapshot.docs.map((doc) => {
        const data = doc.data() as { name: string; description: string };
        return { id: doc.id, ...data };
    });
};

export const addRoom = async (name: string, description: string) => {
    const docRef = await addDoc(roomsCollection, { name, description });
    return { id: docRef.id, name, description };
};

export const updateRoom = async (id: string, data: { name?: string; description?: string }) => {
    const docRef = doc(db, "rooms", id);
    await updateDoc(docRef, data);
};

export const deleteRoom = async (id: string) => {
    const docRef = doc(db, "rooms", id);
    await deleteDoc(docRef);
};
