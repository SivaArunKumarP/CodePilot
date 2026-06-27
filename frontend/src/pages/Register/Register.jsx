import { useState } from "react";
import { useNavigate } from "react-router-dom";
import AuthLayout from "../../layouts/AuthLayout";
import api from "../../services/api";



export default function Register() {

    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: ""
    });

    const navigate = useNavigate();
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {

            await api.post("/auth/register", formData);

            navigate("/login");

        }
        catch (error) {

            console.log(error);

        }

    };

    return (

        <AuthLayout>

            <h2 className="text-2xl font-bold mb-6">
                Create Account
            </h2>

            <form
                onSubmit={handleSubmit}
                className="space-y-5"
            >

                <input
                    type="text"
                    name="username"
                    placeholder="Username"
                    value={formData.username}
                    onChange={handleChange}
                    required
                    className="w-full border rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500"
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full border rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500"
                />

                <input
                    type="password"
                    name="password"
                    value={formData.password}
                    placeholder="Password"
                    onChange={handleChange}
                    required
                    className="w-full border rounded-xl p-3 outline-none focus:ring-2 focus:ring-blue-500"
                />

                <button
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-xl p-3"
                >
                    Register
                </button>

            </form>

        </AuthLayout>

    );

}