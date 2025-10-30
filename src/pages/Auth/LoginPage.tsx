import {useAppDispatch, useAppSelector} from "../../hooks/reduxHooks";
import {loginUser} from "../../features/auth/authThunk";
import {AuthForm} from "../../components/AuthForm";
import {useNavigate} from "react-router-dom";
import { Typography, Box, Button } from "@mui/material";

export const LoginPage = () => {
    const dispatch = useAppDispatch();
    const { status, error } = useAppSelector((state) => state.auth);
    const navigate = useNavigate();

    const handleLogin = (data: { email: string; password: string }) => {
        dispatch(loginUser(data));
    };
    const goToRegister = () => {
        navigate("/register"); // редірект на сторінку реєстрації
    };

    navigate("/rooms");
    return (
        <Box textAlign="center">
            <Typography variant="h4" sx={{ mt: 5 }}>
                Login
            </Typography>
            <AuthForm onSubmit={handleLogin} />
            {status === "loading" && <Typography>Loading...</Typography>}
            {error && <Typography color="error">{error}</Typography>}

            <Typography sx={{ mt: 2 }}>
                Don't have an account?{" "}
                <Button variant="text" onClick={goToRegister}>
                    Register
                </Button>
            </Typography>
        </Box>
    );
};
