import {
    BarChart3,
    BookOpen,
    TrendingUp,
    Clock
} from "lucide-react";

export default function DashboardPreview() {

    return (

        <section className="py-24 bg-slate-50">

            <div className="max-w-7xl mx-auto px-8">

                <div className="text-center mb-16">

                    <h2 className="text-4xl font-bold">
                        Your Interview Dashboard
                    </h2>

                    <p className="text-gray-600 mt-4">
                        Everything you need in one place.
                    </p>

                </div>

                <div className="bg-white rounded-3xl shadow-2xl p-8 border">

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

                        <div className="bg-blue-50 rounded-2xl p-6">
                            <BookOpen className="text-blue-600 mb-3" />
                            <h3 className="text-3xl font-bold">215</h3>
                            <p className="text-gray-600">Problems Solved</p>
                        </div>

                        <div className="bg-green-50 rounded-2xl p-6">
                            <TrendingUp className="text-green-600 mb-3" />
                            <h3 className="text-3xl font-bold">78%</h3>
                            <p className="text-gray-600">Interview Readiness</p>
                        </div>

                        <div className="bg-purple-50 rounded-2xl p-6">
                            <BarChart3 className="text-purple-600 mb-3" />
                            <h3 className="text-3xl font-bold">12</h3>
                            <p className="text-gray-600">Topics Covered</p>
                        </div>

                        <div className="bg-orange-50 rounded-2xl p-6">
                            <Clock className="text-orange-600 mb-3" />
                            <h3 className="text-3xl font-bold">28</h3>
                            <p className="text-gray-600">Day Streak</p>
                        </div>

                    </div>

                    <div className="mt-10">

                        <div className="flex justify-between mb-2">
                            <span className="font-medium">Overall Progress</span>
                            <span className="font-semibold">78%</span>
                        </div>

                        <div className="w-full bg-gray-200 rounded-full h-4">

                            <div className="bg-blue-600 h-4 rounded-full w-[78%]"></div>

                        </div>

                    </div>

                    <div className="mt-10">

                        <h3 className="text-2xl font-semibold mb-5">
                            Recent Activity
                        </h3>

                        <div className="space-y-4">

                            <div className="flex justify-between border-b pb-3">
                                <span>Two Sum</span>
                                <span className="text-green-600 font-medium">Completed</span>
                            </div>

                            <div className="flex justify-between border-b pb-3">
                                <span>Graph Traversal</span>
                                <span className="text-yellow-600 font-medium">In Progress</span>
                            </div>

                            <div className="flex justify-between">
                                <span>Binary Search</span>
                                <span className="text-green-600 font-medium">Completed</span>
                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </section>

    );

}