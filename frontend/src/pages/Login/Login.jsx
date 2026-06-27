import { useState } from "react";
import { useNavigate } from "react-router-dom";

import AuthLayout from "../../layouts/AuthLayout";
import api from "../../services/api";
import { saveUser } from "../../utils/auth";

export default function Login() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const response = await api.post("/auth/login", formData);

            saveUser(
                response.data.token,
                response.data.user
            );


            navigate("/dashboard");

        }

        catch (error) {

            alert(
                error.response?.data?.message ||
                "Login Failed"
            );

        }

    };

    return (

        <AuthLayout>

            <h2 className="text-2xl font-bold mb-6">
                Welcome Back
            </h2>

            <form
                onSubmit={handleSubmit}
                className="space-y-5"
            >

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full border rounded-xl p-3"
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    className="w-full border rounded-xl p-3"
                />

                <button
                    className="w-full bg-blue-600 text-white rounded-xl p-3 hover:bg-blue-700"
                >
                    Login
                </button>

            </form>

        </AuthLayout>

    );

}