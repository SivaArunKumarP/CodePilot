import {
    Users,
    BookOpen,
    Target,
    Brain
} from "lucide-react";

import StatCard from "../StatCard/StatCard";

export default function Statistics() {

    return (

        <section className="py-24 bg-white">

            <div className="max-w-7xl mx-auto px-8">

                <h2 className="text-4xl font-bold text-center">
                    Platform Statistics
                </h2>

                <p className="text-center text-gray-600 mt-4 mb-16">
                    Live statistics will appear here once users start using CodePilot.
                </p>

                <div className="grid md:grid-cols-4 gap-8">

                    <StatCard
                        title="Registered Users"
                        value="0"
                        icon={Users}
                        bgColor="bg-blue-50"
                        iconColor="text-blue-600"
                    />

                    <StatCard
                        title="Problems Stored"
                        value="0"
                        icon={BookOpen}
                        bgColor="bg-green-50"
                        iconColor="text-green-600"
                    />

                    <StatCard
                        title="Topics Covered"
                        value="0"
                        icon={Target}
                        bgColor="bg-purple-50"
                        iconColor="text-purple-600"
                    />

                    <StatCard
                        title="Readiness Score"
                        value="0%"
                        icon={Brain}
                        bgColor="bg-orange-50"
                        iconColor="text-orange-600"
                    />

                </div>

            </div>

        </section>

    );

}