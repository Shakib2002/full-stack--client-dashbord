import Link from "next/link";
import {
    Home,
    FolderKanban,
    Users,
    CreditCard,
    User,
    HelpCircle,
    LogOut,
    Search
} from "lucide-react";
import clsx from "clsx";

export default function Sidebar() {
    return (
        <aside className="w-64 bg-white border-r border-gray-200 flex flex-col h-full shrink-0">
            {/* Logo */}
            <div className="h-16 flex items-center px-6 border-b border-gray-100 shrink-0">
                <span className="text-xl font-bold tracking-tight text-gray-900">ContentFlow</span>
            </div>

            {/* Global Search */}
            <div className="p-4 shrink-0">
                <div className="relative">
                    <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search"
                        className="w-full pl-9 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all font-sans"
                    />
                </div>
            </div>

            {/* Nav Section */}
            <div className="flex-1 overflow-y-auto px-4 py-2 space-y-6">
                <div>
                    <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 px-2">Main</div>
                    <nav className="space-y-1">
                        <NavItem href="/dashboard" icon={<Home className="w-5 h-5" />} label="Dashboard" />
                        <div className="space-y-1">
                            <NavItem href="/dashboard/orders" icon={<FolderKanban className="w-5 h-5" />} label="My Orders" active />
                            <div className="ml-9 border-l border-gray-200 space-y-1 relative">
                                <SubNavItem href="/dashboard/orders?status=active" label="Active" active />
                                <SubNavItem href="/dashboard/orders?status=closed" label="Closed" />
                                <SubNavItem href="/dashboard/orders?status=expired" label="Expired" />
                                <SubNavItem href="/dashboard/orders?status=draft" label="Draft" />
                            </div>
                        </div>
                        <NavItem href="/dashboard/settings/team" icon={<Users className="w-5 h-5" />} label="My Team" />
                        <NavItem href="/dashboard/settings/billing" icon={<CreditCard className="w-5 h-5" />} label="My Payment" />
                        <NavItem href="/dashboard/settings/profile" icon={<User className="w-5 h-5" />} label="My Profile" />
                    </nav>
                </div>

                <div>
                    <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 px-2">Other</div>
                    <nav className="space-y-1">
                        <NavItem href="/help" icon={<HelpCircle className="w-5 h-5" />} label="Help" />
                        <button className="w-full flex items-center space-x-3 px-2 py-2 text-sm font-medium text-gray-600 rounded-lg hover:bg-gray-50 transition-colors">
                            <LogOut className="w-5 h-5" />
                            <span>Logout</span>
                        </button>
                    </nav>
                </div>
            </div>
        </aside>
    );
}

function NavItem({ href, icon, label, active = false }: { href: string, icon: React.ReactNode, label: string, active?: boolean }) {
    return (
        <Link
            href={href}
            className={clsx(
                "flex items-center space-x-3 px-2 py-2 rounded-lg text-sm font-medium transition-colors",
                active ? "bg-primary-50 text-primary-600" : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
            )}
        >
            <div className={active ? "text-primary-600" : "text-gray-400"}>
                {icon}
            </div>
            <span>{label}</span>
        </Link>
    );
}

function SubNavItem({ href, label, active = false }: { href: string, label: string, active?: boolean }) {
    return (
        <Link
            href={href}
            className={clsx(
                "flex items-center space-x-2 pl-4 py-1.5 text-sm transition-colors relative",
                active ? "text-primary-600 font-medium" : "text-gray-500 hover:text-gray-900"
            )}
        >
            {active && <div className="absolute left-[-1px] w-0.5 h-4 bg-primary-600 rounded-r" />}
            <span>{label}</span>
            {active && (
                <span className="ml-auto w-1.5 h-1.5 rounded-full bg-primary-500"></span>
            )}
        </Link>
    );
}
