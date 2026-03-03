import clsx from "clsx";

export function StatusBadge({ status }: { status: string }) {
    const styles: Record<string, string> = {
        in_progress: "bg-blue-50 text-blue-700 border-blue-200",
        pending: "bg-yellow-50 text-yellow-700 border-yellow-200",
        completed: "bg-green-50 text-green-700 border-green-200",
        draft: "bg-gray-50 text-gray-700 border-gray-200",
        expired: "bg-red-50 text-red-700 border-red-200",
    };

    const dot: Record<string, string> = {
        in_progress: "bg-blue-500",
        pending: "bg-yellow-500",
        completed: "bg-green-500",
        draft: "bg-gray-500",
        expired: "bg-red-500",
    };

    const currentStyle = styles[status] || styles.draft;
    const currentDot = dot[status] || dot.draft;
    const label = status.split('_').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

    return (
        <span className={clsx("inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border", currentStyle)}>
            <span className={clsx("w-1.5 h-1.5 rounded-full mr-1.5", currentDot)}></span>
            {label}
        </span>
    );
}
