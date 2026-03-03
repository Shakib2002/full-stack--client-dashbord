"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { User, Bell, CreditCard, Key, Users } from "lucide-react";

export default function SettingsLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();

    const navItems = [
        { name: "Profile", href: "/dashboard/settings/profile", icon: User },
        { name: "Notifications", href: "/dashboard/settings/notifications", icon: Bell },
        { name: "Billing", href: "/dashboard/settings/billing", icon: CreditCard },
        { name: "API Keys", href: "/dashboard/settings/api-keys", icon: Key },
        { name: "Team", href: "/dashboard/settings/team", icon: Users },
    ];

    return (
        <div className="max-w-6xl mx-auto pb-12">
            <h1 className="text-2xl font-bold text-gray-900 mb-6">Settings</h1>

            <div className="flex flex-col md:flex-row gap-8">
                <aside className="w-full md:w-64 shrink-0">
                    <nav className="flex flex-col space-y-1">
                        {navItems.map((item) => {
                            const isActive = pathname === item.href;
                            const Icon = item.icon;
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={clsx(
                                        "flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                                        isActive
                                            ? "bg-primary-50 text-primary-700"
                                            : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                                    )}
                                >
                                    <Icon className={clsx("w-5 h-5", isActive ? "text-primary-600" : "text-gray-400")} />
                                    <span>{item.name}</span>
                                </Link>
                            );
                        })}
                    </nav>
                </aside>

                <div className="flex-1 bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                    {children}
                </div>
            </div>
        </div>
    );
}
