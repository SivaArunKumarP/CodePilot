import { Bell, Search } from "lucide-react";
import { getUser } from "../../utils/auth";

export default function Topbar() {
    
    const hour = new Date().getHours();
    const user = getUser();
    let greeting = "Good Evening";

    if (hour < 12)
        greeting = "Good Morning";
    else if (hour < 18)
        greeting = "Good Afternoon";

    return (

        <header className="flex justify-between items-center bg-white px-10 py-6 border-b">

            <div>

                <h1 className="text-3xl font-bold">

                    {greeting}, {user?.username} 👋

                </h1>

                <p className="text-gray-500 mt-1">

                    Ready to continue your interview preparation?

                </p>

            </div>

            <div className="flex items-center gap-5">

                <Search className="cursor-pointer" />

                <Bell className="cursor-pointer" />

                <div className="flex items-center gap-3">

                    <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">

                        {user?.username?.charAt(0).toUpperCase()}

                    </div>

                    <span className="font-medium">

                        {user?.username}

                    </span>

                </div>

            </div>

        </header>

    );

}