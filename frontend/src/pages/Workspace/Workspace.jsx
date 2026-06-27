import { useEffect, useMemo, useState } from "react";
import api from "../../services/api";
import AddRecordModal from "../../components/Workspace/AddRecordModal";
import RecordTable from "../../components/Workspace/RecordTable";

export default function Workspace() {

    const [records, setRecords] = useState([]);
    const [open, setOpen] = useState(false);

    const [search, setSearch] = useState("");
    const [difficulty, setDifficulty] = useState("");
    const [platform, setPlatform] = useState("");
    const [status, setStatus] = useState("");

    const fetchRecords = async () => {

        try {

            const response = await api.get("/workspace/all");

            setRecords(response.data);

        }

        catch (error) {

            console.error(error);

        }

    };

useEffect(() => {

    const loadRecords = async () => {

        try {

            const response = await api.get("/workspace/all");

            setRecords(response.data);

        }

        catch (error) {

            console.error(error);

        }

    };

    loadRecords();

}, []);

    const handleDelete = async (id) => {

        try {

            await api.delete(`/workspace/delete/${id}`);

            await fetchRecords();

        }

        catch (error) {

            console.error(error);

        }

    };

    const handleFavorite = async (id) => {

        try {

            await api.put(`/workspace/favorite/${id}`);

            await fetchRecords();

        }

        catch (error) {

            console.error(error);

        }

    };

    const filteredRecords = useMemo(() => {

        return records.filter((record) => {

            const matchesSearch =

                record.title.toLowerCase().includes(search.toLowerCase()) ||

                record.topic.toLowerCase().includes(search.toLowerCase());

            const matchesDifficulty =

                difficulty === "" ||

                record.difficulty === difficulty;

            const matchesPlatform =

                platform === "" ||

                record.platform === platform;

            const matchesStatus =

                status === "" ||

                record.status === status;

            return (

                matchesSearch &&

                matchesDifficulty &&

                matchesPlatform &&

                matchesStatus

            );

        });

    }, [

        records,

        search,

        difficulty,

        platform,

        status

    ]);

    return (

        <div className="space-y-8">

            {/* Header */}

            <div className="flex justify-between items-center">

                <div>

                    <h1 className="text-3xl font-bold">

                        Workspace

                    </h1>

                    <p className="text-gray-500 mt-1">

                        Manage your coding interview preparation.

                    </p>

                </div>

                <button

                    onClick={() => setOpen(true)}

                    className="bg-blue-600 hover:bg-blue-700 transition text-white px-6 py-3 rounded-xl"

                >

                    + Add Coding Record

                </button>

            </div>

            {/* Filters */}

            <div className="bg-white rounded-xl border shadow p-5">

                <div className="grid md:grid-cols-4 gap-4">

                    <input

                        type="text"

                        placeholder="Search title or topic..."

                        value={search}

                        onChange={(e) => setSearch(e.target.value)}

                        className="border rounded-lg p-3"

                    />

                    <select

                        value={difficulty}

                        onChange={(e) => setDifficulty(e.target.value)}

                        className="border rounded-lg p-3"

                    >

                        <option value="">All Difficulty</option>

                        <option value="Easy">Easy</option>

                        <option value="Medium">Medium</option>

                        <option value="Hard">Hard</option>

                    </select>

                    <select

                        value={platform}

                        onChange={(e) => setPlatform(e.target.value)}

                        className="border rounded-lg p-3"

                    >

                        <option value="">All Platform</option>

                        <option value="LeetCode">LeetCode</option>

                        <option value="GeeksforGeeks">GeeksforGeeks</option>

                        <option value="Codeforces">Codeforces</option>

                        <option value="CodeChef">CodeChef</option>

                        <option value="HackerRank">HackerRank</option>

                        <option value="AtCoder">AtCoder</option>

                        <option value="Other">Other</option>

                    </select>

                    <select

                        value={status}

                        onChange={(e) => setStatus(e.target.value)}

                        className="border rounded-lg p-3"

                    >

                        <option value="">All Status</option>

                        <option value="Solved">Solved</option>

                        <option value="Revision">Revision</option>

                        <option value="Pending">Pending</option>

                    </select>

                </div>

            </div>

            <RecordTable

                records={filteredRecords}

                onDelete={handleDelete}

                onFavorite={handleFavorite}

            />

            {open && (

                <AddRecordModal

                    onClose={() => setOpen(false)}

                    onSuccess={async () => {

                        await fetchRecords();

                        setOpen(false);

                    }}

                />

            )}

        </div>

    );

}