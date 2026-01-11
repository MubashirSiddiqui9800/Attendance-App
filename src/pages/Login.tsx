import { useState } from "react";
import supabase from "../config/client";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [isLogin, setIsLogin] = useState(true);
  const [showResend, setShowResend] = useState(false);

  const handleAuth = async () => {
    if (!email || (!password && isLogin)) {
      setErrorMsg("Email aur password dono enter karo!");
      return;
    }

    setLoading(true);
    setErrorMsg("");
    setSuccessMsg("");
    setShowResend(false);

    try {
      if (isLogin) {
        // LOGIN
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) {
          if (error.message.includes("email not confirmed")) {
            setErrorMsg(
              "Please verify your email first. Check your inbox."
            );
            setShowResend(true);
          } else {
            setErrorMsg(error.message);
          }
        } else {
          setSuccessMsg("Login successful! 🎉");
          console.log(data);
        }
      } else {
        // SIGNUP
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
        });

        if (error) {
          setErrorMsg(error.message);
        } else {
          setSuccessMsg(
            "Signup successful! Check your email to confirm your account."
          );
          console.log(data);
        }
      }
    } catch (err: any) {
      setErrorMsg("Something went wrong! Try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setLoading(true);
    setErrorMsg("");
    setSuccessMsg("");
  
    try {
      const { data, error } = await supabase.auth.signInWithOtp({ email });
  
      if (error) {
        setErrorMsg("Failed to resend verification email.");
      } else {
        setSuccessMsg("Verification email resent! Check your inbox 📧");
      }
    } catch (err) {
      setErrorMsg("Something went wrong. Try again.");
    } finally {
      setLoading(false);
      setShowResend(false);
    }
  };
  
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="max-w-md w-full bg-white p-8 rounded-xl shadow-lg">
        <h2 className="text-2xl font-bold text-center mb-6">
          {isLogin ? "Login" : "Signup"}
        </h2>

        {/* Messages */}
        {errorMsg && <p className="text-red-600 text-center mb-4">{errorMsg}</p>}
        {successMsg && <p className="text-green-600 text-center mb-4">{successMsg}</p>}

        {/* Email */}
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mb-4 px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        {/* Password */}
        {isLogin || !isLogin ? (
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full mb-4 px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        ) : null}

        {/* Submit */}
        <button
          onClick={handleAuth}
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 rounded font-medium hover:bg-blue-700 transition duration-200 disabled:bg-blue-400"
        >
          {loading ? (isLogin ? "Logging in..." : "Signing up...") : isLogin ? "Login" : "Signup"}
        </button>

        {/* Resend Email */}
        {showResend && (
          <button
            onClick={handleResend}
            disabled={loading}
            className="w-full mt-2 text-blue-600 underline hover:text-blue-800"
          >
            Resend verification email
          </button>
        )}

        {/* Toggle Login / Signup */}
        <p className="mt-4 text-center text-gray-600">
          {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
          <span
            onClick={() => {
              setIsLogin(!isLogin);
              setErrorMsg("");
              setSuccessMsg("");
              setShowResend(false);
            }}
            className="text-blue-600 cursor-pointer hover:underline"
          >
            {isLogin ? "Signup" : "Login"}
          </span>
        </p>
      </div>
    </div>
  );
};

export default Login;
