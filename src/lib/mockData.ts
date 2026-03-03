export type OrderStatus = "pending" | "in_progress" | "ready_for_review" | "approved" | "completed" | "draft" | "expired";

export type Order = {
    id: string;
    title: string;
    contentType: string;
    status: OrderStatus;
    dueDate: string;
    price: number;
};

export const MOCK_ORDERS: Order[] = [
    {
        id: "ORD-2026-001",
        title: "Q3 Marketing Blog Post",
        contentType: "Blog Article",
        status: "in_progress",
        dueDate: "2026-10-24",
        price: 150.00,
    },
    {
        id: "ORD-2026-002",
        title: "Product Launch Press Release",
        contentType: "Press Release",
        status: "pending",
        dueDate: "2026-10-28",
        price: 200.00,
    },
    {
        id: "ORD-2026-003",
        title: "Website Copy Update",
        contentType: "Web Copy",
        status: "completed",
        dueDate: "2026-10-15",
        price: 450.00,
    },
    {
        id: "ORD-2026-004",
        title: "Email Nurture Sequence",
        contentType: "Email Newsletter",
        status: "draft",
        dueDate: "2026-11-05",
        price: 300.00,
    },
    {
        id: "ORD-2026-005",
        title: "Social Media Campaign Q4",
        contentType: "Social Media Copy",
        status: "expired",
        dueDate: "2026-09-01",
        price: 500.00,
    }
];

export const MOCK_USER = {
    name: "Client User",
    email: "client@acmecorp.com",
    company: "Acme Corp",
};
