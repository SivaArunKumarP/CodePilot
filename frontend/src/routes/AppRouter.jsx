import { BrowserRouter, Routes, Route } from "react-router-dom";

import Landing from "../pages/Landing/Landing";
import Login from "../pages/Login/Login";
import Register from "../pages/Register/Register";

import Dashboard from "../pages/Dashboard/Dashboard";
import Workspace from "../pages/Workspace/Workspace";
import Analytics from "../pages/Analytics/Analytics";
import Profile from "../pages/Profile/Profile";
import ProtectedRoute from "./ProtectedRoute";
import DashboardLayout from "../layouts/DashboardLayout";

export default function AppRouter() {
    return (
        <BrowserRouter>
            <Routes>

                {/* Public Routes */}

                <Route path="/" element={<Landing />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* Protected Layout */}

                <Route
                        element={
                            <ProtectedRoute>
                                <DashboardLayout />
                            </ProtectedRoute>
                        }
                    >

                    <Route path="/dashboard" element={<Dashboard />} />

                    <Route path="/workspace" element={<Workspace />} />

                    <Route path="/analytics" element={<Analytics />} />

                    <Route path="/profile" element={<Profile />} />

                </Route>

            </Routes>
        </BrowserRouter>
    );
}