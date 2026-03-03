import { MessageSquare, Bell, Plus, ChevronLeft } from "lucide-react";
import Link from "next/link";

export default function Header() {
    return (
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 shrink-0">
            <div className="flex items-center">
                <Link href="/dashboard" className="flex items-center text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors">
                    <ChevronLeft className="w-4 h-4 mr-1" />
                    Back to Dashboard
                </Link>
            </div>

            <div className="flex items-center space-x-4">
                <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-full transition-colors relative">
                    <MessageSquare className="w-5 h-5" />
                </button>
                <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-50 rounded-full transition-colors relative">
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
                </button>

                <div className="h-6 w-px bg-gray-200 mx-2"></div>

                <div className="flex items-center space-x-2 cursor-pointer hover:bg-gray-50 p-1.5 rounded-lg border border-gray-200 transition-colors">
                    <div className="w-7 h-7 rounded-full bg-primary-100 flex items-center justify-center text-primary-700 font-semibold text-xs border border-primary-200">
                        T
                    </div>
                    <span className="text-sm font-medium text-gray-700 px-1">Team</span>
                </div>

                <Link href="/dashboard/orders/new" className="ml-2 flex items-center px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 transition-colors shadow-sm">
                    <Plus className="w-4 h-4 mr-1.5" />
                    New Order
                </Link>
            </div>
        </header>
    );
}
