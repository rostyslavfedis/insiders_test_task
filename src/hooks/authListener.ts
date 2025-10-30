import { useEffect } from "react";
import { onAuthStateChanged } from "firebase/auth";
import {useAppDispatch} from "./reduxHooks";
import {auth} from "../api/firebase";
import {setUser} from "../features/auth/authSlice";


export const useAuthListener = () => {
    const dispatch = useAppDispatch();

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (user) {
                dispatch(
                    setUser({
                        uid: user.uid,
                        email: user.email,
                        displayName: user.displayName,
                    })
                );
            } else {

                dispatch(setUser(null));
            }
        });

        return () => unsubscribe();
    }, [dispatch]);
};
