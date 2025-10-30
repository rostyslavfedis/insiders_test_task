import {
    collection,
    addDoc,
    getDocs,
    getDoc,
    doc,
    updateDoc,
    deleteDoc,
    query,
    where,
    serverTimestamp,
    FirestoreDataConverter,
} from "firebase/firestore";
import { db } from "./firebase";

export type Room = {
    id?: string;
    name: string;
    description?: string;
    createdBy: string;
    createdAt?: Date;
};

const roomConverter: FirestoreDataConverter<Room> = {
    toFirestore(room: Room) {
        return {
            name: room.name,
            description: room.description,
            createdBy: room.createdBy,
            createdAt: serverTimestamp(),
        };
    },
    fromFirestore(snapshot, options) {
        const data = snapshot.data(options);
        return {
            id: snapshot.id,
            name: data.name,
            description: data.description,
            createdBy: data.createdBy,
            createdAt: data.createdAt?.toDate(),
        };
    },
};

// === CRUD функції для rooms ===

export async function createRoom(room: Room) {
    const ref = collection(db, "rooms").withConverter(roomConverter);
    const docRef = await addDoc(ref, room);
    return docRef.id;
}

export async function getRooms(): Promise<Room[]> {
    const ref = collection(db, "rooms").withConverter(roomConverter);
    const snapshot = await getDocs(ref);
    return snapshot.docs.map((doc) => doc.data());
}

export async function getRoomById(id: string): Promise<Room | null> {
    const ref = doc(db, "rooms", id).withConverter(roomConverter);
    const snapshot = await getDoc(ref);
    return snapshot.exists() ? snapshot.data() : null;
}

export async function updateRoom(id: string, data: Partial<Room>) {
    const ref = doc(db, "rooms", id);
    await updateDoc(ref, data);
}

export async function deleteRoom(id: string) {
    const ref = doc(db, "rooms", id);
    await deleteDoc(ref);
}

export async function getRoomsByUser(userId: string): Promise<Room[]> {
    const ref = query(collection(db, "rooms"), where("createdBy", "==", userId)).withConverter(roomConverter);
    const snapshot = await getDocs(ref);
    return snapshot.docs.map((doc) => doc.data());
}
