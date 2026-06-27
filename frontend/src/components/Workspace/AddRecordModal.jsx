import { useState } from "react";
import api from "../../services/api";

export default function AddRecordModal({

    onClose,

    onSuccess

}) {

    const [formData, setFormData] = useState({

        title: "",

        topic: "",

        difficulty: "Easy",

        platform: "LeetCode",

        status: "Pending",

        notes: "",

        favorite: false

    });

    const handleChange = (e) => {

        const { name, value, checked, type } = e.target;

        setFormData({

            ...formData,

            [name]: type === "checkbox"

                ? checked

                : value

        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await api.post("/workspace/add", formData);

            await onSuccess();

        }

        catch (error) {

            console.error(error);

        }

    };

    return (

        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

            <div className="bg-white rounded-2xl shadow-xl w-full max-w-xl p-8">

                <h2 className="text-2xl font-bold mb-6">

                    Add Coding Record

                </h2>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-4"
                >

                    <input
                        name="title"
                        placeholder="Problem Title"
                        value={formData.title}
                        onChange={handleChange}
                        required
                        className="w-full border rounded-lg p-3"
                    />

                    <input
                        name="topic"
                        placeholder="Topic"
                        value={formData.topic}
                        onChange={handleChange}
                        required
                        className="w-full border rounded-lg p-3"
                    />

                    <select
                        name="difficulty"
                        value={formData.difficulty}
                        onChange={handleChange}
                        className="w-full border rounded-lg p-3"
                    >

                        <option>Easy</option>
                        <option>Medium</option>
                        <option>Hard</option>

                    </select>

                    <select
                        name="platform"
                        value={formData.platform}
                        onChange={handleChange}
                        className="w-full border rounded-lg p-3"
                    >

                        <option>LeetCode</option>
                        <option>GeeksforGeeks</option>
                        <option>Codeforces</option>
                        <option>CodeChef</option>
                        <option>HackerRank</option>
                        <option>AtCoder</option>
                        <option>Other</option>

                    </select>

                    <select
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                        className="w-full border rounded-lg p-3"
                    >

                        <option>Pending</option>
                        <option>Solved</option>
                        <option>Revision</option>

                    </select>

                    <textarea
                        name="notes"
                        value={formData.notes}
                        onChange={handleChange}
                        placeholder="Personal Notes..."
                        rows="4"
                        className="w-full border rounded-lg p-3"
                    />

                    <label className="flex items-center gap-3">

                        <input
                            type="checkbox"
                            name="favorite"
                            checked={formData.favorite}
                            onChange={handleChange}
                        />

                        Mark as Favorite

                    </label>

                    <div className="flex justify-end gap-4 pt-4">

                        <button
                            type="button"
                            onClick={onClose}
                            className="border rounded-lg px-5 py-2"
                        >

                            Cancel

                        </button>

                        <button
                            type="submit"
                            className="bg-blue-600 hover:bg-blue-700 text-white rounded-lg px-5 py-2 transition"
                        >

                            Save Record

                        </button>

                    </div>

                </form>

            </div>

        </div>

    );

}