export default function Footer() {
    return (
        <footer className="border-t bg-white">

            <div className="max-w-7xl mx-auto px-8 py-8 flex flex-col md:flex-row justify-between items-center">

                <h2 className="text-2xl font-bold text-blue-600">
                    CodePilot
                </h2>

                <p className="text-gray-500 text-sm mt-4 md:mt-0">
                    Built with React • Flask • MySQL • AWS
                </p>

            </div>

        </footer>
    );
}