import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import './LoginPage.css';

const LoginPage = ({ setRole }) => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const playBeep = () => {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = ctx.createOscillator();
        osc.type = "sine";
        osc.frequency.setValueAtTime(440, ctx.currentTime);
        osc.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.1);
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        playBeep();
        setError("");

        console.log("🔐 LOGIN ATTEMPT");
        console.log("   Username:", username);

        try {
            const res = await fetch("http://localhost:8080/api/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ username, password }),
            });

            console.log("📡 Response status:", res.status);
            const data = await res.json();
            console.log("📡 Response data:", data);

            if (data.role) {
                console.log("✅ Login successful - Role:", data.role);

                // Store ALL necessary data in localStorage
                localStorage.setItem('username', username);
                localStorage.setItem('userRole', data.role);
                console.log("💾 Stored in localStorage - userRole:", localStorage.getItem('userRole'));

                // Store userId if available
                if (data.userId || data.id) {
                    localStorage.setItem('userId', data.userId || data.id);
                    console.log("💾 Stored userId:", localStorage.getItem('userId'));
                }

                // Set role in App.js state
                console.log("📝 Calling setRole with:", data.role);
                setRole(data.role);

                // Navigate based on role
                const targetPath = data.role === "ADMIN" ? "/admin" : "/customer";
                console.log("🚀 Navigating to:", targetPath);
                navigate(targetPath);
            } else {
                console.log("❌ No role in response");
                setError(data.message || "Login failed");
            }
        } catch (err) {
            console.error("❌ Login error:", err);
            setError("Server error");
        }
    };

    return (
        <div className="login-container">
            <h2>Login</h2>
            <form onSubmit={handleLogin}>
                <input
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={e => setUsername(e.target.value)}
                    required
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                />
                <button type="submit">Login</button>
            </form>
            {error && <p className="error">{error}</p>}
            <p>
                Don't have an account?{" "}
                <span
                    onClick={() => {
                        playBeep();
                        navigate("/signup");
                    }}
                    style={{ cursor: 'pointer', color: 'blue', textDecoration: 'underline' }}
                >
                    Sign up here
                </span>
            </p>
            <p>Test credentials: admin/adminpass, user/userpass</p>
        </div>
    );
};

export default LoginPage;