import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import './SignUpPage.css';


const SignUpPage = () => {
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [telephone, setTelephone] = useState("");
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

    const handleSignUp = async (e) => {
        e.preventDefault();
        playBeep();
        try {
            const res = await fetch("http://localhost:8080/api/auth/signup", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ username, email, telephone, password }),
            });
            const data = await res.json();
            if (data.success) {
                navigate("/login");
            } else {
                setError(data.message);
            }
        } catch (err) {
            setError("Server error");
        }
    };

    return (
        <div className="signup-page">
            <div className="signup-card">
                <h2>Sign Up</h2>
                <form onSubmit={handleSignUp}>
                    <input
                        type="text"
                        placeholder="Username"
                        value={username}
                        onChange={e => setUsername(e.target.value)}
                        required
                    />
                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        required
                    />
                    <input
                        type="text"
                        placeholder="Telephone"
                        value={telephone}
                        onChange={e => setTelephone(e.target.value)}
                        required
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        required
                    />
                    <button type="submit">Sign Up</button>
                </form>
                {error && <p className="error">{error}</p>}
                <p className="signup-footer">
                    Already have an account?{" "}
                    <span
                        onClick={() => { playBeep(); navigate("/"); }}
                        className="login-link"
                    >
                    Login here
                </span>
                </p>
            </div>
        </div>
    );

};

export default SignUpPage;
