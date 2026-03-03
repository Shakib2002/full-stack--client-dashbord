import { Plus, ArrowRight, FileText, Clock, CheckCircle, ListTodo } from "lucide-react";
import Link from "next/link";
import { MOCK_ORDERS, MOCK_USER } from "@/lib/mockData";
import { StatusBadge } from "@/components/ui/StatusBadge";

export default function DashboardPage() {
    const total = MOCK_ORDERS.length;
    const pending = MOCK_ORDERS.filter(o => o.status === 'pending').length;
    const inProgress = MOCK_ORDERS.filter(o => o.status === 'in_progress').length;
    const completed = MOCK_ORDERS.filter(o => o.status === 'completed').length;
    const recentOrders = MOCK_ORDERS.slice(0, 5);

    return (
        <div className="max-w-6xl mx-auto space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Welcome back, {MOCK_USER.name.split(' ')[0]}</h1>
                    <p className="text-gray-500 mt-1">Here is the latest overview of your content orders.</p>
                </div>
                <div className="mt-4 sm:mt-0">
                    <Link href="/dashboard/orders/new" className="inline-flex items-center px-4 py-2 bg-primary-600 text-white text-sm font-medium rounded-lg hover:bg-primary-700 transition-colors shadow-sm">
                        <Plus className="w-4 h-4 mr-2" />
                        New Order
                    </Link>
                </div>
            </div>

            {/* Stats Row */}
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 divide-y md:divide-y-0 md:divide-x divide-gray-100">

                    <div className="px-4">
                        <div className="flex items-center gap-2 mb-2 text-gray-500">
                            <ListTodo className="w-4 h-4" />
                            <span className="text-xs font-semibold uppercase tracking-wider">Total Orders</span>
                        </div>
                        <div className="text-3xl font-bold text-gray-900">{total}</div>
                    </div>

                    <div className="px-4 pt-6 md:pt-0">
                        <div className="flex items-center gap-2 mb-2 text-yellow-600">
                            <FileText className="w-4 h-4" />
                            <span className="text-xs font-semibold uppercase tracking-wider">Pending</span>
                        </div>
                        <div className="text-3xl font-bold text-gray-900">{pending}</div>
                    </div>

                    <div className="px-4 pt-6 md:pt-0">
                        <div className="flex items-center gap-2 mb-2 text-blue-600">
                            <Clock className="w-4 h-4" />
                            <span className="text-xs font-semibold uppercase tracking-wider">In Progress</span>
                        </div>
                        <div className="text-3xl font-bold text-gray-900">{inProgress}</div>
                    </div>

                    <div className="px-4 pt-6 md:pt-0">
                        <div className="flex items-center gap-2 mb-2 text-green-600">
                            <CheckCircle className="w-4 h-4" />
                            <span className="text-xs font-semibold uppercase tracking-wider">Completed</span>
                        </div>
                        <div className="text-3xl font-bold text-gray-900">{completed}</div>
                    </div>

                </div>
            </div>

            {/* Recent Orders Section */}
            <div className="mt-8">
                <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-bold text-gray-900">Recent Orders</h2>
                    <Link href="/dashboard/orders" className="text-sm font-medium text-primary-600 hover:text-primary-700 flex items-center">
                        View All <ArrowRight className="w-4 h-4 ml-1" />
                    </Link>
                </div>

                <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden auto-cols-auto overflow-x-auto">
                    <table className="w-full text-left text-sm whitespace-nowrap">
                        <thead className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider border-b border-gray-200">
                            <tr>
                                <th className="px-6 py-4 font-medium">Order Title</th>
                                <th className="px-6 py-4 font-medium">Content Type</th>
                                <th className="px-6 py-4 font-medium">Status</th>
                                <th className="px-6 py-4 font-medium">Due Date</th>
                                <th className="px-6 py-4 font-medium text-right">Price</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {recentOrders.map((order) => (
                                <tr key={order.id} className="hover:bg-gray-50/50 transition-colors cursor-pointer text-gray-900">
                                    <td className="px-6 py-4 font-medium">{order.title}</td>
                                    <td className="px-6 py-4 text-gray-500">{order.contentType}</td>
                                    <td className="px-6 py-4">
                                        <StatusBadge status={order.status} />
                                    </td>
                                    <td className="px-6 py-4 text-gray-500">
                                        {new Date(order.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                    </td>
                                    <td className="px-6 py-4 font-medium text-right">${order.price.toFixed(2)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
