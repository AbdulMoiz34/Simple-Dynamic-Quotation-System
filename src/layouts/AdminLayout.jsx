import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { FiBell, FiMenu } from "react-icons/fi";
import AdminSidebar from "../admin/components/AdminSidebar";
import { Input } from "antd";
import { CiSearch } from "react-icons/ci";
import userImg from "../assets/userImg.png";

const AdminLayout = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const { pathname } = useLocation();
    const isCreateQuotePage = pathname.includes("create-quotation");

    return (
        <div className="flex min-h-screen bg-gray-50">
            {/* Sidebar */}
            <AdminSidebar
                isOpen={sidebarOpen}
                onClose={() => setSidebarOpen(false)}
                isCollapsed={sidebarCollapsed}
                onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
            />

            {/* Main Content */}
            <div
                className={`flex-1 transition-all duration-300 ${sidebarCollapsed ? "lg:ml-20" : "lg:ml-64"
                    }`}
            >
                {/* Top Bar */}
                <div className="sticky top-0 z-30 bg-white border-b border-gray-200 px-6 py-4 shadow-sm">
                    <div className="flex items-center gap-4">
                        {/* Mobile Menu Button */}
                        <button
                            className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
                            onClick={() => setSidebarOpen(true)}
                        >
                            <FiMenu size={24} className="text-gray-700" />
                        </button>

                        <div className="flex-1 flex justify-between items-center">
                            <div className="font-semibold text-xl">Admin</div>

                            <div className={`flex gap-4 ${!isCreateQuotePage ? "w-3/5" : ""}`}>
                                {/* Search Bar */}
                                {!isCreateQuotePage && (
                                    <div className="relative w-full md:w-7/12">
                                        <CiSearch className="absolute top-3 left-3 text-gray-400" />
                                        <Input
                                            className="w-full pl-10 pr-3 py-2! rounded-lg bg-[#FBFAFA] border border-gray-200 focus:border-blue-500"
                                            placeholder="Search..."
                                        />
                                    </div>
                                )}

                                {/* Notification Bell */}
                                <div className="relative w-10 h-10 flex items-center justify-center bg-[#FBFAFA] rounded-xl border border-gray-200 cursor-pointer hover:shadow-sm transition">
                                    <FiBell className="text-gray-700 text-lg" />
                                    {/* Red Badge */}
                                    <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-red-500"></span>
                                </div>

                                {/* User Info */}
                                <div className="flex gap-2 items-center">
                                    <div className="p-0.5 w-11 h-11 rounded-full border border-[#1F2A44] flex items-center justify-center">
                                        <img
                                            src={userImg}
                                            alt="User"
                                            className="w-full h-full rounded-full object-cover"
                                        />
                                    </div>
                                    <div className="text-left">
                                        <p className="text-[14px] font-medium">Brown Martin</p>
                                        <p className="text-[#00000099] text-[10px]">
                                            Business Owner
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Page Content */}
                <div className="p-6">
                    <Outlet />
                </div>
            </div>
        </div>
    );
};

export default AdminLayout;