"use client";

export default function TaskCard({ task, onComplete, onDelete, onEdit }) {
  // Determine if the task is overdue
  const isOverdue =
    task.status === "PENDING" &&
    task.dueDate &&
    new Date(task.dueDate) < new Date();

  // Badge color based on status
  const getBadgeClass = () => {
    if (task.status === "COMPLETED") return "bg-green-100 text-green-800";
    if (isOverdue) return "bg-red-100 text-red-800";
    return "bg-yellow-100 text-yellow-800"; // PENDING
  };

  return (
    <div
      className={`bg-gray-100 shadow-2xl rounded-full p-6 mb-4 border ${
        isOverdue ? "border-red-400" : "border-gray-200"
      } flex flex-col sm:flex-row sm:justify-between items-start sm:items-center`}
    >
      {/* Left sided title + description + date */}
      <div className="flex-1">
        <div className="flex items-center space-x-2 mb-2">
          <h3
            className={`text-xl font-semibold ${
              isOverdue ? "text-red-600" : "text-gray-800"
            }`}
          >
            {task.title}
          </h3>
          <span
            className={`text-sm font-medium px-2 py-1 rounded-full ${getBadgeClass()}`}
          >
            {isOverdue ? "OVERDUE" : task.status}
          </span>
        </div>

        <p className="text-gray-600">{task.description}</p>

        {task.dueDate && (
          <p className="text-sm text-gray-400 mt-1">
            Due: {new Date(task.dueDate).toLocaleDateString()}
          </p>
        )}
      </div>

      {/* Right side: actions */}
      <div className="mt-3 sm:mt-0 flex-1 space-y-2 space-x-2">
        {task.status === "PENDING" && !isOverdue && (
          <button
            onClick={() => onComplete(task.id)}
            className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-xl transition"
          >
            Complete
          </button>
        )}
        <button
          onClick={() => onEdit(task)}
          className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-xl transition"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(task.id)}
          className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-xl transition"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
