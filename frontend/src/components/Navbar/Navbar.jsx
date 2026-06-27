import { Link } from "react-router-dom";

export default function Navbar() {
    return (
        <nav className="flex justify-between items-center px-10 py-5 border-b bg-white">

            <Link
                to="/"
                className="text-3xl font-bold text-blue-600"
            >
                CodePilot
            </Link>

            <div className="flex gap-6 text-gray-700 font-medium">

                <Link
                    to="/login"
                    className="hover:text-blue-600"
                >
                    Login
                </Link>

                <Link
                    to="/register"
                    className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
                >
                    Register
                </Link>

            </div>

        </nav>
    );
}