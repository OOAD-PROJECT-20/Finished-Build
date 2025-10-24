import React, { useEffect, useState } from "react";
import "./AdminTicket.css";

const AdminTickets = () => {
    const [tickets, setTickets] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadTickets();
    }, []);

    const loadTickets = async () => {
        try {
            const response = await fetch("http://localhost:8080/api/support");
            const data = await response.json();
            setTickets(data);
            setLoading(false);
        } catch (err) {
            console.error("Error fetching tickets:", err);
            setTickets([]);
            setLoading(false);
        }
    };

    const handleRemarkChange = async (ticketId, newRemark) => {
        try {
            await fetch(`http://localhost:8080/api/support/${ticketId}/remark`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ remark: newRemark }),
            });
            loadTickets();
        } catch (err) {
            console.error("Error updating remark:", err);
        }
    };

    const handleStatusChange = async (ticketId, newStatus) => {
        try {
            await fetch(`http://localhost:8080/api/support/${ticketId}/status`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ status: newStatus }),
            });
            loadTickets();
        } catch (err) {
            console.error("Error updating status:", err);
        }
    };

    const handleDelete = async (ticketId) => {
        if (!window.confirm("Are you sure you want to delete this ticket?")) return;
        try {
            await fetch(`http://localhost:8080/api/support/${ticketId}`, { 
                method: "DELETE" 
            });
            loadTickets();
        } catch (err) {
            console.error("Error deleting ticket:", err);
        }
    };

    if (loading) return <p className="tickets-loading">Loading tickets...</p>;

    return (
        <div className="admin-tickets">
            <h2>All Support Tickets (Admin View)</h2>
            <div className="tickets-table-wrapper">
                <table className="tickets-table">
                    <thead>
                    <tr>
                        <th>Ticket ID</th>
                        <th>User ID</th>
                        <th>Support Type</th>
                        <th>Description</th>
                        <th>Remark</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                    </thead>
                    <tbody>
                    {tickets.length === 0 ? (
                        <tr>
                            <td colSpan="7" style={{ textAlign: "center" }}>No tickets found</td>
                        </tr>
                    ) : (
                        tickets.map((ticket) => (
                            <tr key={ticket.ticketId}>
                                <td>{ticket.ticketId}</td>
                                <td>{ticket.userId}</td>
                                <td>{ticket.supportType || "N/A"}</td>
                                <td>{ticket.description || ""}</td>
                                <td>
                                    <input
                                        type="text"
                                        defaultValue={ticket.remark || ""}
                                        onBlur={(e) => handleRemarkChange(ticket.ticketId, e.target.value)}
                                    />
                                </td>
                                <td>
                                    <select
                                        value={ticket.status || "Pending"}
                                        onChange={(e) => handleStatusChange(ticket.ticketId, e.target.value)}
                                    >
                                        <option value="Pending">Pending</option>
                                        <option value="In Progress">In Progress</option>
                                        <option value="Solved">Solved</option>
                                        <option value="Closed">Closed</option>
                                    </select>
                                </td>
                                <td>
                                    <button onClick={() => handleDelete(ticket.ticketId)}>Delete</button>
                                </td>
                            </tr>
                        ))
                    )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminTickets;
