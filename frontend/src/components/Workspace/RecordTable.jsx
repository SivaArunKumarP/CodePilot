import { Pencil, Star, Trash2 } from "lucide-react";

const difficultyColors = {
    Easy: "bg-green-100 text-green-700",
    Medium: "bg-yellow-100 text-yellow-700",
    Hard: "bg-red-100 text-red-700"
};

const statusColors = {
    Solved: "bg-green-100 text-green-700",
    Revision: "bg-orange-100 text-orange-700",
    Pending: "bg-gray-100 text-gray-700"
};

export default function RecordTable({
    records,
    onDelete,
    onFavorite
}) {

    if (records.length === 0) {

        return (

            <div className="bg-white rounded-2xl shadow border p-12 text-center">

                <h2 className="text-xl font-semibold text-gray-600">
                    No Coding Records Found
                </h2>

                <p className="text-gray-400 mt-2">
                    Click "Add Coding Record" to get started.
                </p>

            </div>

        );

    }

    return (

        <div className="bg-white rounded-2xl shadow border overflow-hidden">

            <table className="w-full">

                <thead className="bg-slate-100">

                    <tr>

                        <th className="p-4 text-center">★</th>

                        <th className="p-4 text-left">Title</th>

                        <th className="p-4 text-left">Topic</th>

                        <th className="p-4 text-left">Difficulty</th>

                        <th className="p-4 text-left">Platform</th>

                        <th className="p-4 text-left">Status</th>

                        <th className="p-4 text-center">Actions</th>

                    </tr>

                </thead>

                <tbody>

                    {records.map((record) => (

                        <tr
                            key={record.id}
                            className="border-t hover:bg-slate-50 transition"
                        >

                            <td className="p-4 text-center">

                                <button
                                    onClick={() => onFavorite(record.id)}
                                    className="hover:scale-125 transition"
                                >

                                    <Star
                                        size={18}
                                        className={
                                            record.favorite
                                                ? "fill-yellow-400 text-yellow-400"
                                                : "text-gray-400"
                                        }
                                    />

                                </button>

                            </td>

                            <td className="p-4 font-semibold">

                                {record.title}

                            </td>

                            <td className="p-4">

                                {record.topic}

                            </td>

                            <td className="p-4">

                                <span
                                    className={`px-3 py-1 rounded-full text-sm font-medium ${difficultyColors[record.difficulty]}`}
                                >

                                    {record.difficulty}

                                </span>

                            </td>

                            <td className="p-4">

                                {record.platform}

                            </td>

                            <td className="p-4">

                                <span
                                    className={`px-3 py-1 rounded-full text-sm font-medium ${statusColors[record.status]}`}
                                >

                                    {record.status}

                                </span>

                            </td>

                            <td className="p-4">

                                <div className="flex justify-center gap-4">

                                    <button
                                        className="hover:text-blue-700 hover:scale-110 transition"
                                    >

                                        <Pencil size={18} />

                                    </button>

                                    <button
                                        onClick={() => onDelete(record.id)}
                                        className="hover:text-red-700 hover:scale-110 transition"
                                    >

                                        <Trash2 size={18} />

                                    </button>

                                </div>

                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>

    );

}