import { NavLink } from "react-router-dom";
import {
    FiX,
    FiPlusCircle,
    FiHome,
    FiUsers,
    FiUserCheck,
    FiChevronLeft,
    FiLogOut
} from "react-icons/fi";
import logo from "../../assets/logo.png";

const AdminSidebar = ({ isOpen, onClose, isCollapsed, onToggleCollapse }) => {
    const menu = [
        { name: "Create Quotation", to: "/admin/create-quotation", icon: FiPlusCircle },
        { name: "Dashboard", to: "/admin", icon: FiHome },
        { name: "Client List", to: "/admin/clients", icon: FiUsers },
        { name: "User Management", to: "/admin/users", icon: FiUserCheck },
    ];

    return (
        <>
            {/* Overlay for mobile */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 lg:hidden transition-opacity"
                    onClick={onClose}
                />
            )}

            {/* Sidebar */}
            <aside
                className={`fixed top-0 left-0 h-full bg-white shadow-xl z-50 border-r border-gray-200
                    transform transition-all duration-300 ease-in-out
                    ${isOpen ? "translate-x-0" : "-translate-x-full"}
                    lg:translate-x-0
                    ${isCollapsed ? "lg:w-20" : "lg:w-64"}
                    w-64`}
            >
                {/* Header */}
                <div className="relative flex items-center justify-between p-6 border-b border-gray-200">
                    <div className={`flex items-center gap-3 transition-all duration-300 ${isCollapsed ? "lg:justify-center lg:w-full" : ""}`}>
                        <img src={logo} alt="logo" className="w-7 h-10" />
                        {!isCollapsed && (
                            <h1 className="font-bold text-xl text-gray-800 tracking-tight">SD Quotation</h1>
                        )}
                    </div>

                    {/* Mobile Close Button */}
                    <button
                        onClick={onClose}
                        className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                        <FiX size={20} className="text-gray-600" />
                    </button>

                    {/* Desktop Collapse Button */}
                    <button
                        onClick={onToggleCollapse}
                        className={`hidden lg:block absolute -right-3 top-8 p-1.5 rounded-full bg-white border-2 border-gray-200 
                            hover:bg-gray-50 transition-all shadow-md ${isCollapsed ? "rotate-180" : ""}`}
                    >
                        <FiChevronLeft size={16} className="text-gray-600" />
                    </button>
                </div>

                {/* Menu */}
                <nav className="p-4 flex-1 overflow-y-auto">
                    <div className="space-y-1">
                        {menu.map(({ name, to, icon: Icon }) => (
                            <NavLink
                                key={name}
                                to={to}
                                end
                                className={({ isActive }) =>
                                    `group flex items-center gap-4 px-4 py-3.5 rounded-xl font-medium text-sm transition-all duration-200
                                    ${isCollapsed ? "lg:justify-center lg:px-2" : ""}
                                     ${isActive
                                        ? "bg-gray-900 text-white shadow-md"
                                        : "text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                                    }`
                                }
                            >
                                <Icon size={20} className={`${isCollapsed ? "lg:mx-auto" : ""} transition-transform group-hover:scale-110`} />
                                {!isCollapsed && (
                                    <span className="whitespace-nowrap">{name}</span>
                                )}
                                {isCollapsed && (
                                    <div className="hidden lg:block absolute left-full ml-6 px-3 py-2 bg-gray-900 text-white text-xs rounded-lg 
                                        opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap shadow-lg z-50">
                                        {name}
                                        <div className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-gray-900"></div>
                                    </div>
                                )}
                            </NavLink>
                        ))}
                    </div>
                </nav>

                {/* Bottom User Section */}
                <div className="p-4 border-t border-gray-200">
                    <div className={`flex items-center gap-3 p-3 bg-linear-to-br from-gray-50 to-gray-100 rounded-xl 
                        shadow-sm border border-gray-200 hover:shadow-md transition-all duration-200
                        ${isCollapsed ? "lg:flex-col lg:gap-2" : ""}`}>
                        <div className="relative">
                            <img
                                src="https://ui-avatars.com/api/?name=Brown+Martin&background=3b82f6&color=fff&bold=true"
                                className={`rounded-full object-cover ring-2 ring-white shadow-sm ${isCollapsed ? "w-8 h-8" : "w-11 h-11"}`}
                                alt="User"
                            />
                            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                        </div>
                        {!isCollapsed && (
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-semibold text-gray-900 truncate">Brown Martin</p>
                                <p className="text-xs text-gray-500 truncate">Business Owner</p>
                            </div>
                        )}
                        <button className={`p-2 cursor-pointer rounded-lg hover:bg-white transition-colors`}>
                            <FiLogOut size={16} className="text-gray-500" />
                        </button>
                    </div>
                </div>
            </aside>
        </>
    );
};

export default AdminSidebar;