import {useAppDispatch, useAppSelector} from "../../hooks/reduxHooks";
import {registerUser} from "../../features/auth/authThunk";
import {AuthForm} from "../../components/AuthForm";


export const RegisterPage = () => {
    const dispatch = useAppDispatch();
    const { status, error } = useAppSelector((state) => state.auth);

    const handleRegister = (data: { name: string; email: string; password: string }) => {
        dispatch(registerUser(data));
    };

    return (
        <div>
            <h2 className="text-center text-2xl font-semibold mt-8">Register</h2>
            <AuthForm onSubmit={handleRegister} isRegister />
            {status === "loading" && <p className="text-center">Loading...</p>}
            {error && <p className="text-center text-red-500">{error}</p>}
        </div>
    );
};
