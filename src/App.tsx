import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import {LoginPage} from "./pages/Auth/LoginPage";
import {RegisterPage} from "./pages/Auth/RegisterPage";
import {useAuthListener} from "./hooks/authListener";
import {RoomsPage} from "./pages/Rooms/RoomsPage";
import PrivateRoute from "./components/PrivateRoute";


function App() {
    useAuthListener();

    return (
    <Router>
        <Routes>
            <Route path="/" element={<Navigate to="/rooms" replace />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route
                path="/rooms"
                element={
                    <PrivateRoute>
                        <RoomsPage />
                    </PrivateRoute>
                }
            />
        </Routes>
    </Router>
    );
}

export default App;
