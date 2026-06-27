import {
    UserPlus,
    Code2,
    BarChart3
} from "lucide-react";

const steps = [
    {
        icon: UserPlus,
        title: "Create an Account",
        description: "Sign up securely and begin your interview preparation journey."
    },
    {
        icon: Code2,
        title: "Track Coding Problems",
        description: "Organize coding questions, write notes, and manage topics."
    },
    {
        icon: BarChart3,
        title: "Analyze Progress",
        description: "Visualize strengths, weaknesses, and preparation statistics."
    }
];

export default function HowItWorks() {

    return (

        <section className="py-24 bg-white">

            <div className="max-w-7xl mx-auto px-8">

                <h2 className="text-4xl font-bold text-center">
                    How CodePilot Works
                </h2>

                <p className="text-center text-gray-600 mt-4 mb-16">
                    Three simple steps towards interview success.
                </p>

                <div className="grid md:grid-cols-3 gap-12">

                    {steps.map((step, index) => {

                        const Icon = step.icon;

                        return (

                            <div
                                key={index}
                                className="text-center"
                            >

                                <div className="w-20 h-20 mx-auto rounded-full bg-blue-100 flex items-center justify-center">

                                    <Icon
                                        size={36}
                                        className="text-blue-600"
                                    />

                                </div>

                                <h3 className="text-2xl font-semibold mt-8 mb-3">
                                    {step.title}
                                </h3>

                                <p className="text-gray-600 leading-7">
                                    {step.description}
                                </p>

                            </div>

                        );

                    })}

                </div>

            </div>

        </section>

    );

}