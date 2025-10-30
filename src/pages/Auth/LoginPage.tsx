import {useAppDispatch, useAppSelector} from "../../hooks/reduxHooks";
import {loginUser} from "../../features/auth/authThunk";
import {AuthForm} from "../../components/AuthForm";
import {useNavigate} from "react-router-dom";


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
    return (
        <div>
            <h2 className="text-center text-2xl font-semibold mt-8">Login</h2>
            <AuthForm onSubmit={handleLogin} />
            <p className="text-center mt-4">
                Don't have an account?{" "}
                <button
                    onClick={goToRegister}
                    className="text-blue-500 hover:underline font-medium"
                >
                    Register
                </button>
            </p>
            {status === "loading" && <p className="text-center">Loading...</p>}
            {error && <p className="text-center text-red-500">{error}</p>}
        </div>
    );
};
