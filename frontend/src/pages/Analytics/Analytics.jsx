import { useEffect, useMemo, useState } from "react";
import api from "../../services/api";

export default function Analytics() {

    const [records, setRecords] = useState([]);

    useEffect(() => {

        const loadData = async () => {

            try {

                const response = await api.get("/workspace/all");

                setRecords(response.data);

            }

            catch (error) {

                console.error(error);

            }

        };

        loadData();

    }, []);

    const analytics = useMemo(() => {

        const total = records.length;

        const solved = records.filter(r => r.status === "Solved").length;

        const pending = records.filter(r => r.status === "Pending").length;

        const revision = records.filter(r => r.status === "Revision").length;

        const easy = records.filter(r => r.difficulty === "Easy").length;

        const medium = records.filter(r => r.difficulty === "Medium").length;

        const hard = records.filter(r => r.difficulty === "Hard").length;

        const favorites = records.filter(r => r.favorite).length;

        const platformCount = {};

        records.forEach(record => {

            platformCount[record.platform] =

                (platformCount[record.platform] || 0) + 1;

        });

        return {

            total,

            solved,

            pending,

            revision,

            easy,

            medium,

            hard,

            favorites,

            platformCount

        };

    }, [records]);

    return (

        <div className="space-y-8">

            <div>

                <h1 className="text-3xl font-bold">

                    Analytics

                </h1>

                <p className="text-gray-500">

                    Overview of your coding journey

                </p>

            </div>

            <div className="grid md:grid-cols-4 gap-6">

                <Card title="Total Problems" value={analytics.total} />

                <Card title="Solved" value={analytics.solved} />

                <Card title="Pending" value={analytics.pending} />

                <Card title="Favorites" value={analytics.favorites} />

            </div>

            <div className="grid md:grid-cols-2 gap-6">

                <div className="bg-white rounded-xl shadow border p-6">

                    <h2 className="font-bold mb-4">

                        Difficulty Distribution

                    </h2>

                    <Row label="Easy" value={analytics.easy} />

                    <Row label="Medium" value={analytics.medium} />

                    <Row label="Hard" value={analytics.hard} />

                </div>

                <div className="bg-white rounded-xl shadow border p-6">

                    <h2 className="font-bold mb-4">

                        Status Distribution

                    </h2>

                    <Row label="Solved" value={analytics.solved} />

                    <Row label="Revision" value={analytics.revision} />

                    <Row label="Pending" value={analytics.pending} />

                </div>

            </div>

            <div className="bg-white rounded-xl shadow border p-6">

                <h2 className="font-bold mb-6">

                    Platform Usage

                </h2>

                {

                    Object.entries(analytics.platformCount).map(

                        ([platform, count]) => (

                            <Row

                                key={platform}

                                label={platform}

                                value={count}

                            />

                        )

                    )

                }

            </div>

        </div>

    );

}

function Card({

    title,

    value

}) {

    return (

        <div className="bg-white rounded-xl border shadow p-6">

            <h3 className="text-gray-500">

                {title}

            </h3>

            <p className="text-4xl font-bold mt-3">

                {value}

            </p>

        </div>

    );

}

function Row({

    label,

    value

}) {

    return (

        <div className="flex justify-between py-3 border-b">

            <span>

                {label}

            </span>

            <span className="font-bold">

                {value}

            </span>

        </div>

    );

}