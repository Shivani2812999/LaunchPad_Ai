import axios from "axios";
import { useNavigate } from "react-router-dom";
import { supabase } from "../services/supabase";

const Pricing = () => {
    const navigate = useNavigate();

    const handleUpgrade = async () => {
        try {
            const {
                data: { user },
            } = await supabase.auth.getUser();

            console.log("User:", user);

            if (!user) {
                alert("Please login first");
                return;
            }

            const payload = {
                user_id: user.id,
            };

            console.log("Payload:", payload);

            const response = await axios.post(
                "http://127.0.0.1:8000/api/stripe/create-checkout-session",
                payload
            );

            window.location.href = response.data.checkout_url;
        } catch (error) {
            console.error(error);
        }
    };

    // const handleUpgrade = async () => {
    //     try {
    //         const response = await axios.post(
    //             "http://127.0.0.1:8000/api/stripe/create-checkout-session",
    //             {
    //                 user_id: user.id,
    //             }
    //         );

    //         window.location.href = response.data.checkout_url;
    //     } catch (error) {
    //         console.error(error);
    //         alert("Unable to start Stripe Checkout");
    //     }
    // };

    return (
        <div className="min-h-screen bg-gray-100 py-16">

            <div className="max-w-6xl mx-auto">

                <h1 className="text-5xl font-bold text-center">
                    Choose Your Plan
                </h1>

                <p className="text-center text-gray-500 mt-3">
                    Upgrade anytime to unlock unlimited AI resume reviews.
                </p>

                <div className="grid md:grid-cols-2 gap-10 mt-14">

                    {/* Starter */}

                    <div className="bg-white rounded-3xl shadow-xl p-10 border">

                        <h2 className="text-3xl font-bold">
                            Starter
                        </h2>

                        <p className="text-5xl font-bold mt-5">
                            Free
                        </p>

                        <ul className="mt-8 space-y-4 text-lg">

                            <li>✅ 3 Resume Reviews / Day</li>

                            <li>✅ AI ATS Score</li>

                            <li>✅ Resume History</li>

                            <li>✅ Basic Suggestions</li>

                        </ul>

                        <button
                            className="w-full mt-10 bg-gray-300 py-4 rounded-xl font-semibold cursor-not-allowed"
                        >
                            Current Plan
                        </button>

                    </div>

                    {/* Pro */}

                    <div className="bg-blue-600 text-white rounded-3xl shadow-xl p-10">

                        <h2 className="text-3xl font-bold">
                            Pro
                        </h2>

                        <p className="text-5xl font-bold mt-5">
                            $9
                            <span className="text-xl">
                                /month
                            </span>
                        </p>

                        <ul className="mt-8 space-y-4 text-lg">

                            <li>✅ Unlimited Resume Reviews</li>

                            <li>✅ Download PDF Reports</li>

                            <li>✅ Advanced AI Suggestions</li>

                            <li>✅ Priority Processing</li>

                            <li>✅ Future Premium Features</li>

                        </ul>

                        <button
                            onClick={handleUpgrade}
                            className="w-full mt-10 bg-white text-blue-600 py-4 rounded-xl font-bold hover:bg-gray-100"
                        >
                            Upgrade to Pro
                        </button>

                    </div>

                </div>

                <div className="text-center mt-12">

                    <button
                        onClick={() => navigate("/dashboard")}
                        className="text-blue-600 font-semibold"
                    >
                        ← Back to Dashboard
                    </button>

                </div>

            </div>

        </div>
    );
};

export default Pricing;