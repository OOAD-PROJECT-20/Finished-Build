import React, { useEffect, useState } from "react";
import "./UserTicket.css";

const UserTickets = () => {
    const [tickets, setTickets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [newTicket, setNewTicket] = useState({
        supportType: "",
        description: ""
    });
    const [debugInfo, setDebugInfo] = useState({
        userId: null,
        username: null,
        role: null
    });

    useEffect(() => {
        // Load debug info
        const userId = localStorage.getItem('userId');
        const username = localStorage.getItem('username');
        const role = localStorage.getItem('userRole');
        setDebugInfo({ userId, username, role });
        console.log("🔍 DEBUG INFO:", { userId, username, role });
        
        loadTickets();
    }, []);

    const loadTickets = async () => {
        try {
            const userId = localStorage.getItem('userId');
            console.log("🔍 Fetching tickets for userId:", userId);
            
            if (!userId) {
                console.error("❌ No userId found in localStorage");
                setLoading(false);
                return;
            }
            
            console.log("📡 Calling API: http://localhost:8080/api/support");
            const response = await fetch("http://localhost:8080/api/support");
            console.log("📡 Response status:", response.status);
            
            if (!response.ok) {
                console.error("❌ Response not OK:", response.status, response.statusText);
                setTickets([]);
                setLoading(false);
                return;
            }
            
            const data = await response.json();
            console.log("📦 Raw data from API:", data);
            console.log("📦 Data type:", typeof data, "Is array?", Array.isArray(data));
            
            if (!Array.isArray(data)) {
                console.error("❌ Data is not an array:", data);
                setTickets([]);
                setLoading(false);
                return;
            }
            
            const filteredTickets = data.filter((t) => t.userId === parseInt(userId));
            console.log("✅ Filtered tickets:", filteredTickets);
            setTickets(filteredTickets);
            setLoading(false);
        } catch (err) {
            console.error("❌ Error fetching tickets:", err);
            setTickets([]);
            setLoading(false);
        }
    };

    const handleCreateTicket = async (e) => {
        e.preventDefault();
        try {
            const userId = localStorage.getItem('userId');
            if (!userId) {
                alert("Please login first");
                return;
            }

            if (!newTicket.supportType || !newTicket.description) {
                alert("Please fill in all fields");
                return;
            }

            const response = await fetch("http://localhost:8080/api/support", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    userId: parseInt(userId),
                    supportType: newTicket.supportType,
                    description: newTicket.description,
                    status: "Pending"
                }),
            });

            if (response.ok) {
                setNewTicket({ supportType: "", description: "" });
                loadTickets();
            } else {
                console.error("Failed to create ticket");
            }
        } catch (err) {
            console.error("Error creating ticket:", err);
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
        <div className="user-tickets">
            {/* Debug Info Banner */}
            <div style={{
                background: '#f0f9ff',
                border: '2px solid #0ea5e9',
                borderRadius: '8px',
                padding: '12px 16px',
                marginBottom: '20px',
                fontFamily: 'monospace'
            }}>
                <strong>🔍 DEBUG INFO:</strong><br/>
                User ID: <span style={{color: '#0ea5e9', fontWeight: 'bold'}}>{debugInfo.userId || 'NOT FOUND'}</span> | 
                Username: <span style={{color: '#10b981'}}>{debugInfo.username || 'NOT FOUND'}</span> | 
                Role: <span style={{color: '#f59e0b'}}>{debugInfo.role || 'NOT FOUND'}</span>
            </div>

            <h2>My Support Tickets</h2>
            
            {/* Create New Ticket Form */}
            <div className="create-ticket-form">
                <h3>Create New Ticket</h3>
                <form onSubmit={handleCreateTicket}>
                    <div className="form-group">
                        <label>Support Type:</label>
                        <select 
                            value={newTicket.supportType}
                            onChange={(e) => setNewTicket({...newTicket, supportType: e.target.value})}
                            required
                        >
                            <option value="">Select Type</option>
                            <option value="Warranty">Warranty</option>
                            <option value="Technical Support">Technical Support</option>
                            <option value="Product Inquiry">Product Inquiry</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Description:</label>
                        <textarea 
                            value={newTicket.description}
                            onChange={(e) => setNewTicket({...newTicket, description: e.target.value})}
                            placeholder="Describe your issue..."
                            required
                        />
                    </div>
                    <button type="submit" className="create-btn">Create Ticket</button>
                </form>
            </div>

            {/* Existing Tickets Table */}
            <div className="tickets-table-wrapper">
                <h3>My Tickets</h3>
                <table className="tickets-table">
                    <thead>
                    <tr>
                        <th>Ticket ID</th>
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
                            <td colSpan="6" style={{ textAlign: "center" }}>No tickets found</td>
                        </tr>
                    ) : (
                        tickets.map((ticket) => (
                            <tr key={ticket.ticketId}>
                                <td>{ticket.ticketId}</td>
                                <td>{ticket.supportType || "N/A"}</td>
                                <td>{ticket.description || ""}</td>
                                <td>{ticket.remark || "No response yet"}</td>
                                <td>
                                    <span className={`status-badge status-${ticket.status?.toLowerCase()}`}>
                                        {ticket.status || "Pending"}
                                    </span>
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

export default UserTickets;
