import { Link } from "react-router-dom";
import {
    PlusCircle,
    BriefcaseBusiness,
    ChartColumn
} from "lucide-react";

export default function QuickActions() {

    const actions = [
        {
            title: "Add Problem",
            icon: PlusCircle,
            to: "/workspace"
        },
        {
            title: "Workspace",
            icon: BriefcaseBusiness,
            to: "/workspace"
        },
        {
            title: "Analytics",
            icon: ChartColumn,
            to: "/analytics"
        }
    ];

    return (

        <div className="bg-white rounded-2xl shadow-sm border p-8">

            <h2 className="text-2xl font-bold mb-6">
                Quick Actions
            </h2>

            <div className="grid md:grid-cols-3 gap-5">

                {actions.map((action) => {

                    const Icon = action.icon;

                    return (

                        <Link
                            key={action.title}
                            to={action.to}
                            className="border rounded-xl p-6 hover:bg-slate-50 transition"
                        >

                            <Icon className="text-blue-600 mb-4" />

                            <h3 className="font-semibold">
                                {action.title}
                            </h3>

                        </Link>

                    );

                })}

            </div>

        </div>

    );

}