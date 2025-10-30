import { useState } from "react";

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
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-80 mx-auto mt-10">
            {isRegister && (
                <input
                    type="text"
                    name="name"
                    placeholder="Name"
                    onChange={handleChange}
                    value={formData.name}
                    className="border p-2 rounded"
                    required
                />
            )}
            <input
                type="email"
                name="email"
                placeholder="Email"
                onChange={handleChange}
                value={formData.email}
                className="border p-2 rounded"
                required
            />
            <input
                type="password"
                name="password"
                placeholder="Password"
                onChange={handleChange}
                value={formData.password}
                className="border p-2 rounded"
                required
            />
            <button type="submit" className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600">
                {isRegister ? "Sign Up" : "Login"}
            </button>
        </form>
    );
};
