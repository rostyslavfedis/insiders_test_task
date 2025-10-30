import { useState } from "react";
import { TextField, Button, Box, Typography } from "@mui/material";

interface AuthFormProps {
    onSubmit: (data: { name: string; email: string; password: string }) => void;
    isRegister?: boolean;
}

export const AuthForm = ({ onSubmit, isRegister = false }: AuthFormProps) => {
    const [formData, setFormData] = useState({ name: "", email: "", password: "" });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{
                display: "flex",
                flexDirection: "column",
                gap: 2,
                width: 300,
                margin: "50px auto",
                padding: 3,
                boxShadow: 3,
                borderRadius: 2,
            }}
        >
            {isRegister && (
                <TextField
                    label="Name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                />
            )}
            <TextField
                label="Email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                type="email"
                required
            />
            <TextField
                label="Password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                type="password"
                required
            />
            <Button type="submit" variant="contained" color="primary">
                {isRegister ? "Sign Up" : "Login"}
            </Button>
        </Box>
    );
};
