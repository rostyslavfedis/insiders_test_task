import {useAppDispatch, useAppSelector} from "../../hooks/reduxHooks";
import {registerUser} from "../../features/auth/authThunk";
import {AuthForm} from "../../components/AuthForm";
import { Typography, Box, Button } from "@mui/material";
import {useNavigate} from "react-router-dom";
import {useEffect} from "react";

export const RegisterPage = () => {
    const dispatch = useAppDispatch();
    const { user, status, error } = useAppSelector((state) => state.auth);

    const handleRegister = (data: { name: string; email: string; password: string }) => {
        dispatch(registerUser(data));
    };

    const navigate = useNavigate();

    useEffect(() => {
        if (user) {
            navigate("/rooms");
        }
    }, [user, navigate]);


    return (
        <Box textAlign="center">
            <Typography variant="h4" sx={{ mt: 5 }}>
                Register
            </Typography>
            <AuthForm onSubmit={handleRegister} isRegister />
            {status === "loading" && <Typography>Loading...</Typography>}
            {error && <Typography color="error">{error}</Typography>}

            <Typography sx={{ mt: 2 }}>
                Already have an account?{" "}
                <Button variant="text" onClick={() => navigate("/login")}>
                    Login
                </Button>
            </Typography>
        </Box>
    );
};
