import React from "react";
import { useNavigate } from "react-router-dom";
import './AdminPage.css';

const AdminPage = () => {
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

    const handleNavigate = (path) => {
        playBeep();
        navigate(path);
    };

    return (
        <div className="page-container">
            <h2>Admin Dashboard</h2>
            <p>Only accessible by admins</p>

            <div className="admin-buttons">
                <button onClick={() => handleNavigate("/shop")}>Shop Products</button>
                <button onClick={() => handleNavigate("/users")}>Manage Users</button>
                <button onClick={() => handleNavigate("/admin/products")}>Manage Products</button>
                <button onClick={() => handleNavigate("/admin/quotations")}>Orders (Admin)</button>
                <button onClick={() => handleNavigate("/admin/tickets")}>Tickets</button>
            </div>
        </div>
    );
};

export default AdminPage;