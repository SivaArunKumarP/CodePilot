import { Target, ArrowRight } from "lucide-react";

export default function TodaysFocus() {
    return (
        <div className="bg-white rounded-2xl shadow-sm p-8 border">

            <div className="flex items-center gap-3 mb-5">
                <Target className="text-blue-600" />
                <h2 className="text-2xl font-bold">
                    Today's Mission
                </h2>
            </div>

            <h3 className="text-3xl font-bold mb-2">
                Dynamic Programming
            </h3>

            <p className="text-gray-600 mb-6">
                Solve 2 Medium problems • Estimated time: 45 mins
            </p>

            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl flex items-center gap-2 transition">

                Start Now

                <ArrowRight size={18} />

            </button>

        </div>
    );
}