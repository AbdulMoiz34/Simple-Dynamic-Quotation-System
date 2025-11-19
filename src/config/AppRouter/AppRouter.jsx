import { Navigate, Route, Routes } from "react-router-dom";
import { LoginPage, SignupPage } from "../../pages";
import { AdminLayout } from "../../layouts";
import { Dashboard as AdminDashboard, UserManagement as ManageUsers, ClientList, CreateQuote } from "../../admin/pages";
import ProtectedRoute from "../../components/ProtectedRoute";
import { useDispatch, useSelector } from "react-redux";
import { setUser, clearUser } from "../../store/authReducer";
import { useQuery } from "@tanstack/react-query";
import { getProfile } from "../../api/authApi";
import { Spin } from "antd";
import { useEffect } from "react";

const AppRouter = () => {
    const dispatch = useDispatch();
    const { user } = useSelector(state => state.auth);

    const { data, isLoading, isError } = useQuery({
        queryKey: ["me"],
        queryFn: getProfile,
        retry: false
    });

    useEffect(() => {
        if (data) dispatch(setUser(data?.data));
        if (isError) dispatch(clearUser());
    }, [data, isError, dispatch]);

    if (isLoading) {
        return (
            <div className="w-full h-full flex justify-center items-center">
                <Spin size="large" />
            </div>
        );
    }
    console.log(user);

    return (
        <Routes>
            {/* <Route path="/login" element={user ? <Navigate to={`${user && user.role ? "" : ""}`} /> : <LoginPage />} /> */}
            <Route path="/signup" element={user && user.role === "admin" ? <Navigate to="/" /> : <SignupPage />} />
            <Route path="/login" element={<LoginPage />} />

            {/* ADMIN ROUTES */}
            <Route
                path="/admin"
                element={
                    <ProtectedRoute adminOnly={true}>
                        <AdminLayout />
                    </ProtectedRoute>
                }
            >
                <Route index element={<AdminDashboard />} />
                <Route path="users" element={<ManageUsers />} />
                <Route path="clients" element={<ClientList />} />
                <Route path="create-quotation" element={<CreateQuote />} />
            </Route>
        </Routes>
    );
};

export default AppRouter;