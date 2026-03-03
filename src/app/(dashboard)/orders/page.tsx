import { Filter, ChevronDown, Search, ArrowUpDown, MoreHorizontal } from "lucide-react";
import Link from "next/link";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { getOrders, Order } from "@/app/actions/orders";

export default async function OrdersPage() {
    const { data: orders, error } = await getOrders();
    // const displayOrders = orders || []; // This line is no longer strictly needed as 'orders' is used directly

    return (
        <div className="max-w-6xl mx-auto space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">My Orders</h1>
                    <p className="text-gray-500 mt-1">View and manage your requested content.</p>
                </div>
                <div className="mt-4 sm:mt-0">
                    <Link href="/dashboard/orders/new" className="inline-flex items-center px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 transition-colors shadow-sm">
                        New Order
                    </Link>
                </div>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                {/* Toolbar */}
                <div className="p-4 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gray-50/50">
                    <div className="flex items-center gap-2">
                        <div className="relative flex-1 sm:flex-none">
                            <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search orders..."
                                className="w-full sm:w-64 pl-9 pr-3 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all font-sans"
                            />
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <button className="flex items-center px-3 py-2 bg-white border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors">
                            <Filter className="w-4 h-4 mr-2 text-gray-400" />
                            Filter
                            <ChevronDown className="w-4 h-4 ml-1 text-gray-400" />
                        </button>
                    </div>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm whitespace-nowrap">
                        <thead className="bg-white text-gray-500 text-xs uppercase tracking-wider border-b border-gray-200">
                            <tr>
                                <th className="px-6 py-4 font-medium flex items-center cursor-pointer hover:text-gray-700">
                                    Order Title <ArrowUpDown className="w-3 h-3 ml-1" />
                                </th>
                                <th className="px-6 py-4 font-medium">Content Type</th>
                                <th className="px-6 py-4 font-medium">Status</th>
                                <th className="px-6 py-4 font-medium">Due Date</th>
                                <th className="px-6 py-4 font-medium text-right">Price</th>
                                <th className="px-6 py-4 font-medium"></th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 bg-white">
                            {!orders || orders.length === 0 ? (
                                <tr>
                                    <td colSpan={6} className="px-6 py-8 text-center text-gray-500">
                                        {error ? "Error loading orders." : "No orders found. Create your first order!"}
                                    </td>
                                </tr>
                            ) : (
                                orders.map((order: Order) => (
                                    <tr key={order.id} className="hover:bg-gray-50/50 transition-colors group cursor-pointer">
                                        <td className="px-6 py-4">
                                            <div className="font-medium text-gray-900">{order.title}</div>
                                            <div className="text-gray-500 text-xs mt-0.5">{order.id.split('-')[0]}...</div>
                                        </td>
                                        <td className="px-6 py-4 text-gray-500">{order.content_type}</td>
                                        <td className="px-6 py-4">
                                            <StatusBadge status={order.status} />
                                        </td>
                                        <td className="px-6 py-4 text-gray-500">
                                            {new Date(order.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                        </td>
                                        <td className="px-6 py-4 text-gray-900 font-medium text-right">${Number(order.price).toFixed(2)}</td>
                                        <td className="px-6 py-4 text-right">
                                            <button className="text-gray-400 hover:text-gray-600 p-1 rounded hover:bg-gray-100 transition-colors opacity-0 group-hover:opacity-100">
                                                <MoreHorizontal className="w-5 h-5" />
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="p-4 border-t border-gray-100 flex items-center justify-between bg-gray-50/50">
                    <span className="text-sm text-gray-500">Total {orders?.length || 0} orders</span>
                    <div className="flex gap-1">
                        <button className="px-3 py-1 border border-gray-200 rounded text-sm text-gray-500 bg-gray-100 cursor-not-allowed" disabled>Previous</button>
                        <button className="px-3 py-1 border border-gray-200 rounded text-sm text-gray-500 bg-gray-100 cursor-not-allowed" disabled>Next</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
