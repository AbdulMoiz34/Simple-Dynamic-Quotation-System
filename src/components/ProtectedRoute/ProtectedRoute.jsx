import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { Spin } from "antd";

const ProtectedRoute = ({ children, adminOnly = false }) => {

    const { user, loading } = useSelector((state) => state.auth);
    console.log(user);

    if (loading) {
        return (
            <div className="w-full h-full flex justify-center items-center">
                <Spin size="large" />
            </div>
        );
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    if (adminOnly && user.role !== "admin") {
        return <Navigate to="/" replace />;
    }

    return children;
};

export default ProtectedRoute;