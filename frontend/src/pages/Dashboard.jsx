import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../services/supabase";


// import { supabase } from "../services/supabase";
// const [reviews, setReviews] = useState([]);

import api from "../services/api";


const Dashboard = () => {
    const navigate = useNavigate();
    const [resume, setResume] = useState(null);
    const [jobDescription, setJobDescription] = useState("");
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const [reviews, setReviews] = useState([]);
    const [plan, setPlan] = useState("Starter");

    const [userEmail, setUserEmail] = useState("");
    const [averageScore, setAverageScore] = useState(0);
    const [todayReviews, setTodayReviews] = useState(0);
    const remainingReviews = Math.max(0, 3 - todayReviews);


    // const [jobDescription, setJobDescription] = useState("");
    // const [resume, setResume] = useState(null);

    const handleLogout = async () => {
        await supabase.auth.signOut();
        navigate("/login");
    };

    useEffect(() => {
        console.log("Plan:", plan);
    }, [plan]);

    const loadSubscription = async (userId) => {
        const { data, error } = await supabase
            .from("subscriptions")
            .select("plan")
            .eq("user_id", userId)
            .single();

        // console.log("Subscription:", data);
        console.log("Subscription Data:", data);
        console.log("Subscription Error:", error);

        if (!error && data) {
            setPlan(data.plan === "pro" ? "Pro" : "Starter");

            console.log("Current Plan:", plan);
        }
    };



    const handleAnalyze = async () => {
        if (!resume) {
            alert("Please upload your resume.");
            return;
        }

        if (!jobDescription.trim()) {
            alert("Please enter the job description.");
            return;
        }

        try {
            setLoading(true);

            const formData = new FormData();

            formData.append("resume", resume);
            formData.append("job_description", jobDescription);

            const response = await api.post("/analyze", formData);

            const {
                data: { user },
            } = await supabase.auth.getUser();

            if (user) {
                loadSubscription(user.id);
            }

            await supabase.from("resume_reviews").insert([
                {
                    user_id: user.id,
                    resume_name: resume.name,
                    job_title: jobDescription.substring(0, 80),
                    score: response.data.score,
                    strengths: response.data.strengths,
                    missing_skills: response.data.missing_skills,
                    suggestions: response.data.suggestions,
                },
            ]);

            setResult(response.data);
            loadReviews();

        } catch (error) {
            console.error(error);
            alert("Failed to analyze resume.");
        } finally {
            setLoading(false);
        }
    };

    const loadReviews = async () => {
        console.log("Loading reviews...");

        const {
            data: { user },
        } = await supabase.auth.getUser();

        console.log("User:", user);

        if (!user) return;
        await loadSubscription(user.id);

        const { data, error } = await supabase
            .from("resume_reviews")
            .select("*")
            .eq("user_id", user.id)
            .order("created_at", { ascending: false });

        console.log("Data:", data);
        console.log("Error:", error);

        if (!error) {
            setReviews(data);

            // Calculate Average ATS Score
            if (data.length > 0) {
                const totalScore = data.reduce(
                    (sum, review) => sum + review.score,
                    0
                );

                const avg = Math.round(totalScore / data.length);
                setAverageScore(avg);
            } else {
                setAverageScore(0);
            }

            // Calculate Today's Usage
            const today = new Date().toDateString();

            const todayCount = data.filter(
                (review) =>
                    new Date(review.created_at).toDateString() === today
            ).length;

            setTodayReviews(todayCount);
        }
    };

    useEffect(() => {
        loadUser();
        loadReviews();

    }, []);



    // const handleAnalyze = async () => {

    //     if (!resume) {
    //         alert("Upload a Resume");
    //         return;
    //     }

    //     if (!jobDescription.trim()) {
    //         alert("Paste Job Description");
    //         return;
    //     }

    //     try {

    //         setLoading(true);

    //         const formData = new FormData();

    //         formData.append("resume", resume);
    //         formData.append("job_description", jobDescription);

    //         const response = await api.post(
    //             "/analyze",
    //             formData
    //         );

    //         setResult(response.data);

    //     } catch (error) {

    //         console.log(error);

    //         alert("Analysis Failed");

    //     } finally {

    //         setLoading(false);

    //     }

    // };

    const loadUser = async () => {
        const {
            data: { user },
        } = await supabase.auth.getUser();

        if (user) {
            setUserEmail(user.email);
        }
    };

    return (
        <div className="min-h-screen bg-slate-100">

            {/* Navbar */}
            <nav className="bg-white shadow">
                {/* <div className="max-w-7xl mx-auto flex justify-between items-center p-5">

                    <div>
                        <h1 className="text-3xl font-bold text-blue-600">
                            ForgeHub AI
                        </h1>

                        <p className="text-gray-500">
                            AI Resume Reviewer
                        </p>
                    </div>

                    <div className="flex items-center gap-4">

                        <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full font-medium">
                            Starter Plan
                        </span>

                        <button
                            onClick={handleLogout}
                            className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg"
                        >
                            Logout
                        </button>

                    </div>

                </div> */}

                <div className="bg-white shadow-lg px-8 py-4 flex justify-between items-center">

                    <div>

                        <h1 className="text-3xl font-bold text-blue-600">
                            LaunchPad AI
                        </h1>

                        <p className="text-gray-500">
                            AI Resume Reviewer
                        </p>

                    </div>

                    <div className="flex items-center gap-5">
                        {plan === "Pro" ? (
                            <div className="bg-green-100 text-green-700 px-4 py-2 rounded-full font-semibold">
                                🚀 Pro Plan
                            </div>
                        ) : (
                            <div className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full font-semibold">
                                Starter Plan
                            </div>
                        )}





                        {/* {remainingReviews > 0 ? (
                            <div className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full font-semibold">
                                <p>{plan}</p>
                            </div>
                        ) : (
                            <div className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full font-semibold">
                                Upgrade to Pro
                            </div>
                        )} */}

                        <div className="text-right">
                            <p className="font-semibold">
                                {userEmail}
                            </p>
                        </div>

                        <button
                            onClick={handleLogout}
                            className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-xl"
                        >
                            Logout
                        </button>

                    </div>

                </div>
            </nav>

            <div className="max-w-6xl mx-auto p-8">

                <h2 className="text-4xl font-bold">
                    Welcome 👋
                </h2>

                <p className="text-gray-500 mt-2 mb-8">
                    Upload your resume and compare it with any Job Description.
                </p>

                {/* Stats */}

                <div className="grid md:grid-cols-3 gap-5 mb-8">




                    {remainingReviews > 0 ? (

                        <div className="bg-white rounded-xl shadow p-5">
                            <h3 className="font-semibold">Current Plan</h3>

                            <p
                                className={`text-2xl mt-3 font-bold ${plan === "Pro"
                                    ? "text-green-600"
                                    : "text-blue-600"
                                    }`}
                            >
                                {plan}
                            </p>
                        </div>
                        // <div className="bg-white rounded-xl shadow p-5">
                        //     <h3 className="font-semibold">Current Plan</h3>
                        //     <p className="text-2xl text-blue-600 mt-3">
                        //         <p>{plan}</p>
                        //     </p>
                        // </div>
                    ) : (
                        <div className="bg-white rounded-xl shadow p-5">
                            <h3 className="font-semibold">Current Plan</h3>
                            {plan === "Pro" ? (
                                <div className="bg-green-100 text-green-700 px-4 py-2 rounded-full font-semibold">
                                    🚀 Pro Plan
                                </div>
                            ) : (
                                <div className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full font-semibold">
                                    Starter Plan
                                </div>
                            )}
                        </div>
                    )}

                    {/* <div className="bg-white rounded-xl shadow p-5">
                        <h3 className="font-semibold">Reviews Left</h3>
                        <p className="text-2xl mt-3">
                            {3 - reviews.length}
                        </p>
                    </div> */}

                    <div className="bg-white rounded-xl shadow p-5">
                        <h3 className="font-semibold">Reviews Left</h3>

                        <p className="text-2xl mt-3">
                            {plan === "Pro" ? "Unlimited ♾️" : 3 - reviews.length}
                        </p>
                    </div>

                    <div className="bg-white rounded-xl shadow p-5">
                        <h3 className="font-semibold">Average ATS Score</h3>
                        <p className="text-2xl mt-3">
                            {averageScore}%
                        </p>
                    </div>

                </div>

                {/* Upload Resume */}

                <div className="bg-white rounded-xl shadow p-6 mb-6">

                    <h3 className="text-xl font-semibold mb-4">
                        Upload Resume
                    </h3>

                    <input
                        type="file"
                        accept=".pdf"
                        onChange={(e) => setResume(e.target.files[0])}
                    />

                    {resume && (
                        <p className="mt-3 text-green-600">
                            {resume.name}
                        </p>
                    )}

                </div>

                {/* Job Description */}

                <div className="bg-white rounded-xl shadow p-6 mb-6">

                    <h3 className="text-xl font-semibold mb-4">
                        Job Description
                    </h3>

                    <textarea
                        rows="8"
                        className="w-full border rounded-lg p-4"
                        placeholder="Paste the Job Description here..."
                        value={jobDescription}
                        onChange={(e) => setJobDescription(e.target.value)}
                    />

                </div>

                {/* <button
                    onClick={handleAnalyze}
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl text-lg font-semibold"
                >
                    Analyze Resume
                </button> */}

                {/* {remainingReviews > 0 ? (
                    <button
                        onClick={handleAnalyze}
                        disabled={loading}
                        className="w-full mt-6 bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4 rounded-xl font-semibold"
                    >
                        {loading ? "Analyzing..." : "Analyze Resume"}
                    </button>
                ) : (
                    <button
                        onClick={() => navigate("/pricing")}
                        className="w-full mt-6 bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-xl font-semibold"
                    >
                        Upgrade to Pro
                    </button>
                )} */}

                {plan === "Pro" || remainingReviews > 0 ? (
                    <button
                        onClick={handleAnalyze}
                        disabled={loading}
                        className="w-full mt-6 bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4 rounded-xl font-semibold"
                    >
                        {loading ? "Analyzing..." : "Analyze Resume"}
                    </button>
                ) : (
                    <button
                        onClick={() => navigate("/pricing")}
                        className="w-full mt-6 bg-orange-500 hover:bg-orange-600 text-white py-4 rounded-xl font-semibold"
                    >
                        Upgrade to Pro
                    </button>
                )}


                {/* ai result displayed */}

                {result && (
                    <div className="mt-10 space-y-8">

                        {/* ATS Score Card */}
                        <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-3xl shadow-2xl p-8 text-white">

                            <div className="flex flex-col md:flex-row justify-between items-center">

                                <div>
                                    <p className="uppercase tracking-widest text-blue-100 text-sm">
                                        AI Resume Analysis
                                    </p>

                                    <h2 className="text-5xl font-extrabold mt-2">
                                        {result.score}%
                                    </h2>

                                    <p className="mt-3 text-lg text-blue-100">
                                        ATS Resume Match Score
                                    </p>
                                </div>

                                <div className="mt-6 md:mt-0">
                                    <span
                                        className={`px-5 py-2 rounded-full text-sm font-bold ${result.score >= 80
                                            ? "bg-green-500"
                                            : result.score >= 60
                                                ? "bg-yellow-500"
                                                : "bg-red-500"
                                            }`}
                                    >
                                        {result.score >= 80
                                            ? "Excellent Match"
                                            : result.score >= 60
                                                ? "Good Match"
                                                : "Needs Improvement"}
                                    </span>
                                </div>

                            </div>

                            {/* Progress Bar */}

                            <div className="mt-8">

                                <div className="w-full bg-white/20 rounded-full h-4">

                                    <div
                                        className="bg-white h-4 rounded-full transition-all duration-1000"
                                        style={{ width: `${result.score}%` }}
                                    ></div>

                                </div>

                            </div>

                        </div>

                        {/* Strengths & Missing Skills */}

                        <div className="grid lg:grid-cols-2 gap-8">

                            {/* Strengths */}

                            <div className="bg-white rounded-3xl shadow-xl p-6 border">

                                <h3 className="text-2xl font-bold text-green-600 mb-6">
                                    ✅ Strengths
                                </h3>

                                <div className="space-y-4">

                                    {result.strengths.map((item, index) => (
                                        <div
                                            key={index}
                                            className="flex items-start gap-3 bg-green-50 p-4 rounded-xl border border-green-100"
                                        >
                                            <span className="text-green-600 text-xl">✔</span>

                                            <p className="text-gray-700">{item}</p>
                                        </div>
                                    ))}

                                </div>

                            </div>

                            {/* Missing Skills */}

                            <div className="bg-white rounded-3xl shadow-xl p-6 border">

                                <h3 className="text-2xl font-bold text-red-600 mb-6">
                                    ❌ Missing Skills
                                </h3>

                                <div className="space-y-4">

                                    {result.missing_skills.map((item, index) => (
                                        <div
                                            key={index}
                                            className="flex items-start gap-3 bg-red-50 p-4 rounded-xl border border-red-100"
                                        >
                                            <span className="text-red-600 text-xl">⚠</span>

                                            <p className="text-gray-700">{item}</p>
                                        </div>
                                    ))}

                                </div>

                            </div>

                        </div>

                        {/* Suggestions */}

                        <div className="bg-white rounded-3xl shadow-xl p-6 border">

                            <h3 className="text-2xl font-bold text-blue-600 mb-6">
                                💡 AI Suggestions
                            </h3>

                            <div className="space-y-4">

                                {result.suggestions.map((item, index) => (
                                    <div
                                        key={index}
                                        className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex gap-3"
                                    >
                                        <span className="text-blue-600 text-xl">💬</span>

                                        <p className="text-gray-700">{item}</p>
                                    </div>
                                ))}

                            </div>

                        </div>

                    </div>
                )}







            </div>
            {/* view history of all the reviews */}

            <div className="mt-12">

                <h2 className="text-3xl font-bold mb-6">
                    📜 Review History
                </h2>

                <div className="space-y-4">

                    {reviews.length === 0 ? (
                        <div className="bg-white rounded-xl shadow p-6 text-gray-500">
                            No reviews yet.
                        </div>
                    ) : (
                        reviews.map((review) => (
                            <div
                                key={review.id}
                                className="bg-white rounded-2xl shadow-lg p-6 flex justify-between items-center"
                            >
                                <div>
                                    <h3 className="font-bold text-lg">
                                        {review.resume_name}
                                    </h3>

                                    <p className="text-gray-500">
                                        {review.job_title}
                                    </p>

                                    <p className="text-sm text-gray-400 mt-2">
                                        {new Date(review.created_at).toLocaleString()}
                                    </p>
                                </div>

                                <div
                                    className={`text-3xl font-bold ${review.score >= 80
                                        ? "text-green-600"
                                        : review.score >= 60
                                            ? "text-yellow-500"
                                            : "text-red-500"
                                        }`}
                                >
                                    {review.score}%
                                </div>
                            </div>
                        ))
                    )}

                </div>

            </div>


        </div>
    );
};

export default Dashboard;