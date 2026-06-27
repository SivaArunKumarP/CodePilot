export default function AuthLayout({ children }) {
    return (
        <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6">

            <div className="bg-white rounded-3xl shadow-xl w-full max-w-md p-10">

                <h1 className="text-3xl font-bold text-center text-blue-600 mb-2">
                    CodePilot
                </h1>

                <p className="text-center text-gray-500 mb-8">
                    Intelligent Interview Preparation
                </p>

                {children}

            </div>

        </div>
    );
}