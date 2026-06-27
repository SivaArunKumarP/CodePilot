import { useEffect, useState } from "react";
import api from "../../services/api";

export default function Profile() {

    const [profile, setProfile] = useState(null);

    useEffect(() => {

        const loadProfile = async () => {

            try {

                const response = await api.get("/profile");

                setProfile(response.data);

            }

            catch (error) {

                console.error(error);

            }

        };

        loadProfile();

    }, []);

    if (!profile) {

        return (

            <div className="text-center mt-20">

                Loading...

            </div>

        );

    }

    return (

        <div className="max-w-5xl mx-auto space-y-8">

            <div className="bg-white rounded-xl shadow border p-8">

                <div className="flex items-center gap-6">

                    <div className="w-24 h-24 rounded-full bg-blue-600 text-white flex items-center justify-center text-4xl font-bold">

                        {profile.username.charAt(0).toUpperCase()}

                    </div>

                    <div>

                        <h1 className="text-3xl font-bold">

                            {profile.username}

                        </h1>

                        <p className="text-gray-500">

                            {profile.email}

                        </p>

                        <p className="text-gray-400 mt-2">

                            Joined :

                            {" "}

                            {new Date(profile.joined).toLocaleDateString()}

                        </p>

                    </div>

                </div>

            </div>

            <div className="grid md:grid-cols-3 gap-6">

                <Card
                    title="Total Records"
                    value={profile.total}
                />

                <Card
                    title="Solved"
                    value={profile.solved}
                />

                <Card
                    title="Favorites"
                    value={profile.favorite}
                />

            </div>

        </div>

    );

}

function Card({

    title,

    value

}) {

    return (

        <div className="bg-white rounded-xl border shadow p-6 text-center">

            <h3 className="text-gray-500">

                {title}

            </h3>

            <div className="text-4xl font-bold mt-3">

                {value}

            </div>

        </div>

    );

}