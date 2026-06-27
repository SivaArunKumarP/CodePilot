import PublicLayout from "../../layouts/PublicLayout";
import FeatureSection from "../../components/FeatureSection/FeatureSection";
import DashboardPreview from "../../components/DashboardPreview/DashboardPreview";
import HowItWorks from "../../components/HowItWorks/HowItWorks";
import { Link } from "react-router-dom";

export default function Landing() {
    return (
        <PublicLayout>

            <section className="min-h-[85vh] flex flex-col justify-center items-center text-center px-6">

                <h1 className="text-6xl font-bold text-slate-900 leading-tight">
                    Intelligent Interview
                    <br />
                    Preparation Platform
                </h1>

                <p className="mt-6 text-xl text-gray-600 max-w-2xl">
                    Organize coding problems, monitor your preparation,
                    analyze your strengths, and become interview ready.
                </p>

                <div className="mt-10 flex gap-5">

                    <Link
                        to="/register"
                        className="bg-blue-600 text-white px-8 py-4 rounded-xl text-lg hover:bg-blue-700"
                    >
                        Get Started
                    </Link>

                    <button
                        className="border px-8 py-4 rounded-xl text-lg hover:bg-gray-100"
                    >
                        Learn More
                    </button>

                </div>

            </section>

                    <FeatureSection />
                    <HowItWorks />
                    <DashboardPreview />
        </PublicLayout>
    );
}