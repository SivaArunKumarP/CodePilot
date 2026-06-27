import {
    BarChart3,
    BookOpen,
    Target
} from "lucide-react";

const features = [
    {
        icon: BookOpen,
        title: "Organize Problems",
        description:
            "Store coding problems from multiple platforms with notes, difficulty, and topics."
    },
    {
        icon: BarChart3,
        title: "Analyze Progress",
        description:
            "Visualize your preparation through interactive analytics and dashboards."
    },
    {
        icon: Target,
        title: "Interview Ready",
        description:
            "Track strengths, identify weak areas, and prepare systematically."
    }
];

export default function FeatureSection() {
    return (
        <section className="py-24 px-8 bg-slate-50">

            <div className="max-w-7xl mx-auto">

                <h2 className="text-4xl font-bold text-center">
                    Everything You Need
                </h2>

                <p className="text-gray-600 text-center mt-4 mb-14">
                    One platform for complete interview preparation.
                </p>

                <div className="grid md:grid-cols-3 gap-8">

                    {features.map((feature, index) => {

                        const Icon = feature.icon;

                        return (

                            <div
                                key={index}
                                className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition duration-300"
                            >

                                <Icon
                                    className="text-blue-600 mb-5"
                                    size={40}
                                />

                                <h3 className="text-2xl font-semibold mb-3">
                                    {feature.title}
                                </h3>

                                <p className="text-gray-600 leading-7">
                                    {feature.description}
                                </p>

                            </div>

                        );
                    })}

                </div>

            </div>

        </section>
    );
}