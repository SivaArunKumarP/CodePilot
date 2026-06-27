import {
    BookOpen,
    Target,
    Flame,
    TrendingUp
} from "lucide-react";

import StatCard from "../StatCard/StatCard";

export default function DashboardStats() {

    return (

        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">

            <StatCard
                title="Problems Solved"
                value="245"
                icon={BookOpen}
                bgColor="bg-white"
                iconColor="text-blue-600"
            />

            <StatCard
                title="Topics Covered"
                value="12"
                icon={Target}
                bgColor="bg-white"
                iconColor="text-green-600"
            />

            <StatCard
                title="Current Streak"
                value="28"
                icon={Flame}
                bgColor="bg-white"
                iconColor="text-orange-600"
            />

            <StatCard
                title="Readiness"
                value="78%"
                icon={TrendingUp}
                bgColor="bg-white"
                iconColor="text-purple-600"
            />

        </div>

    );

}