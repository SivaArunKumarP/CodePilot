import { Outlet } from "react-router-dom";

import Sidebar from "../components/Sidebar/Sidebar";
import Topbar from "../components/Topbar/Topbar";

export default function DashboardLayout() {

    return (

        <div className="flex min-h-screen bg-slate-100">

            <Sidebar />

            <div className="flex-1">

                <Topbar />

                <main className="p-10">

                    <Outlet />

                </main>

            </div>

        </div>

    );

}