import React, { useEffect, useState, useCallback } from "react";
import "./AdminUserPage.css";


const AdminUserPage = () => {
    const [users, setUsers] = useState([]);
    const [filterRole, setFilterRole] = useState("ALL");
    const [searchName, setSearchName] = useState("");
    const [searchEmail, setSearchEmail] = useState("");
    const [searchTelephone, setSearchTelephone] = useState("");

    const fetchUsers = useCallback(async () => {
        try {
            const url = `http://localhost:8080/api/admin/users/search?name=${encodeURIComponent(
                searchName
            )}&email=${encodeURIComponent(
                searchEmail
            )}&telephone=${encodeURIComponent(searchTelephone)}`;

            const res = await fetch(url);
            const data = await res.json();

            const userArray = Array.isArray(data) ? data : [];

            const filtered = userArray.filter((u) => {
                if (filterRole === "ALL") return true;
                if (filterRole === "ADMIN") return u.authority.startsWith("ADMIN");
                if (filterRole === "CUSTOMER") return u.authority === "CUSTOMER";
                return false;
            });

            setUsers(filtered);
        } catch (err) {
            console.error("Error fetching users:", err);
            setUsers([]);
        }
    }, [filterRole, searchName, searchEmail, searchTelephone]);

    useEffect(() => {
        fetchUsers();
    }, [fetchUsers]);

    return (
        <div className="page-container">
            <h2>Admin User Management</h2>

            <div className="controls">
                <input
                    type="text"
                    placeholder="Search by Name"
                    value={searchName}
                    onChange={(e) => setSearchName(e.target.value)}
                />
                <input
                    type="text"
                    placeholder="Search by Email"
                    value={searchEmail}
                    onChange={(e) => setSearchEmail(e.target.value)}
                />
                <input
                    type="text"
                    placeholder="Search by Telephone"
                    value={searchTelephone}
                    onChange={(e) => setSearchTelephone(e.target.value)}
                />
                <select
                    value={filterRole}
                    onChange={(e) => setFilterRole(e.target.value)}
                >
                    <option value="ALL">All</option>
                    <option value="ADMIN">Admin</option>
                    <option value="CUSTOMER">Customer</option>
                </select>
            </div>

            <table className="user-table">
                <thead>
                <tr>
                    <th>User ID</th>
                    <th>Customer ID</th>
                    <th>Admin ID</th>
                    <th>Username</th>
                    <th>Email</th>
                    <th>Telephone</th>
                    <th>Authority</th>
                </tr>
                </thead>
                <tbody>
                {users.map((u) => (
                    <tr key={u.userId}>
                        <td>{u.userId}</td>
                        <td>{u.customerId ?? "-"}</td>
                        <td>{u.adminId ?? "-"}</td>
                        <td>{u.username}</td>
                        <td>{u.email}</td>
                        <td>{u.telephone}</td>
                        <td
                            style={{
                                color: u.authority.startsWith("ADMIN")
                                    ? "blue"
                                    : "green",
                            }}
                        >
                            {u.authority}
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
};

export default AdminUserPage;
