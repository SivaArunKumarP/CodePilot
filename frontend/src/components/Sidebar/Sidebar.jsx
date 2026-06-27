import { NavLink, useNavigate } from "react-router-dom";
import { logout } from "../../utils/auth";
import {
    LayoutDashboard,
    BriefcaseBusiness,
    ChartColumn,
    User
} from "lucide-react";

const menuItems = [
    {
        name: "Dashboard",
        icon: LayoutDashboard,
        path: "/dashboard"
    },
    {
        name: "Workspace",
        icon: BriefcaseBusiness,
        path: "/workspace"
    },
    {
        name: "Analytics",
        icon: ChartColumn,
        path: "/analytics"
    },
    {
        name: "Profile",
        icon: User,
        path: "/profile"
    }
];

export default function Sidebar() {
    const navigate = useNavigate();

    const handleLogout = () => {
    logout();
    navigate("/login");
    };
    return (

        <aside className="w-72 bg-slate-900 text-white min-h-screen flex flex-col">

            <div className="text-3xl font-bold p-8 border-b border-slate-700">

                CodePilot

            </div>

            <nav className="flex-1 p-5">

                {menuItems.map((item) => {

                    const Icon = item.icon;

                    return (

                        <NavLink
                            key={item.name}
                            to={item.path}
                            className={({ isActive }) =>
                                `flex items-center gap-4 px-5 py-4 rounded-xl mb-3 transition
                                ${isActive
                                    ? "bg-blue-600"
                                    : "hover:bg-slate-800"}`
                            }
                        >

                            <Icon size={20} />

                            {item.name}

                        </NavLink>

                    );

                })}

            </nav>

            <button
                onClick={handleLogout}
                className="m-5 flex items-center gap-4 px-5 py-4 rounded-xl hover:bg-red-600 transition"
            >

                Logout

            </button>

        </aside>

    );

}