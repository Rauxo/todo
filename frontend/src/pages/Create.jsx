import React, { useState } from "react";
import Layout from "../layout/Layout";
import axios from "axios";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

function Create() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [otp, setOtp] = useState("");

  const [otpSent, setOtpSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      await axios.post("https://todo-vz6m.onrender.com/api/auth/create", {
        name,
        email,
        password,
      });

      toast.success(`OTP Sent on ${email} Please Verify`);
      setOtpSent(true);

    } catch (error) {
      toast.error("Something went wrong please try again later.");
      console.error("Account creation failed:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await axios.post(
        "https://todo-vz6m.onrender.com/api/auth/verify-otp",
        {
          email,
          otp,
        }
      );

      toast.success(res.data.message);

    } catch (error) {
      toast.error("Invalid OTP");
      console.error("Failed to verify OTP:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="min-h-screen bg-white p-10">
        <div className="flex items-center justify-center">
          <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-md border border-amber-100">
            
            <h2 className="text-2xl font-bold text-neutral-800 text-center mb-6">
              {otpSent ? "Verify OTP" : "Create Account"}
            </h2>

            <form
              className="flex flex-col gap-5"
              onSubmit={otpSent ? handleVerify : handleSubmit}
            >
              {/* Name */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="name"
                  className="text-sm font-semibold text-neutral-600"
                >
                  Name
                </label>

                <input
                  id="name"
                  type="text"
                  placeholder="name"
                  value={name}
                  disabled={otpSent}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 text-neutral-800 placeholder-neutral-400 transition-all"
                />
              </div>

              {/* Email */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="email"
                  className="text-sm font-semibold text-neutral-600"
                >
                  Email Address
                </label>

                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  disabled={otpSent}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 text-neutral-800 placeholder-neutral-400 transition-all"
                />
              </div>

              {/* Password */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="password"
                  className="text-sm font-semibold text-neutral-600"
                >
                  Password
                </label>

                <input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  disabled={otpSent}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 text-neutral-800 placeholder-neutral-400 transition-all"
                />
              </div>

              {/* OTP Input */}
              {otpSent && (
                <div className="flex flex-col gap-1.5 animate-fadeIn">
                  <label
                    htmlFor="otp"
                    className="text-sm font-semibold text-neutral-600"
                  >
                    Enter OTP
                  </label>

                  <input
                    id="otp"
                    type="text"
                    placeholder="Enter 6-digit OTP"
                    value={otp}
                    maxLength={6}
                    onChange={(e) => setOtp(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-lg border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 text-neutral-800 placeholder-neutral-400 transition-all"
                    required
                  />
                </div>
              )}

              {/* Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full mt-2 bg-amber-500 hover:bg-amber-600 disabled:bg-amber-300 text-white font-semibold py-2.5 px-4 rounded-lg shadow-sm transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>

                    {otpSent ? "Verifying..." : "Sending OTP..."}
                  </>
                ) : otpSent ? (
                  "Create Account"
                ) : (
                  "Send OTP"
                )}
              </button>
            </form>

            <p className="text-center mt-3">
              <Link to="/login">
                Already Have an Account?{" "}
                <span className="font-bold text-blue-500">
                  Login
                </span>
              </Link>
            </p>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default Create;