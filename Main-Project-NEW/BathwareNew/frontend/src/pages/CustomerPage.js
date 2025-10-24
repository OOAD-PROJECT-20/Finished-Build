import React from "react";
import { useNavigate } from "react-router-dom";
import './CustomerPage.css';

const CustomerPage = () => {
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
        <div className="customer-page">
            <h1>Customer Dashboard</h1>
            <p>Accessible by customers</p>

            <div className="customer-buttons">
                <button onClick={() => handleNavigate("/shop")}>Shop Products</button>
                <button onClick={() => handleNavigate("/user/orders")}>My Orders</button>
                <button onClick={() => handleNavigate("/user/tickets")}>Support & Warranty Tickets</button>
            </div>
        </div>
    );
};

export default CustomerPage;