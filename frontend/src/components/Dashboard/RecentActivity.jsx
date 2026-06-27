const activities = [
    {
        title: "Two Sum",
        status: "Completed"
    },
    {
        title: "Graph Traversal",
        status: "In Progress"
    },
    {
        title: "Binary Search",
        status: "Completed"
    }
];

export default function RecentActivity() {

    return (

        <div className="bg-white rounded-2xl shadow-sm border p-8">

            <h2 className="text-2xl font-bold mb-6">
                Recent Activity
            </h2>

            <div className="space-y-4">

                {activities.map((activity, index) => (

                    <div
                        key={index}
                        className="flex justify-between border-b pb-3 last:border-none"
                    >

                        <span>{activity.title}</span>

                        <span
                            className={
                                activity.status === "Completed"
                                    ? "text-green-600"
                                    : "text-yellow-600"
                            }
                        >
                            {activity.status}
                        </span>

                    </div>

                ))}

            </div>

        </div>

    );

}