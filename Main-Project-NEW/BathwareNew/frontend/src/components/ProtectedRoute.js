import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ role, requiredRole, children }) => {
    console.log("🛡️ ProtectedRoute CHECK");
    console.log("   Current role:", role);
    console.log("   Required role:", requiredRole);
    console.log("   Match:", role === requiredRole);

    if (!role) {
        console.log("❌ No role - redirecting to /");
        return <Navigate to="/" replace />;
    }

    if (role !== requiredRole) {
        console.log("❌ Role mismatch!");
        console.log("   Redirecting to:", role === "ADMIN" ? "/admin" : "/customer");
        return <Navigate to={role === "ADMIN" ? "/admin" : "/customer"} replace />;
    }

    console.log("✅ Access granted - rendering page");
    return children;
};

export default ProtectedRoute;