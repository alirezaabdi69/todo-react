import EditIcon from "./icons/EditIcon";
import DeleteIcon from "./icons/DeleteIcon";
import { useState } from "react";
export default function TodoListItem({
	todo,
	deleteTodo,
	statusTodo,
	editTodo,
}) {
	const [editMode, setEditMode] = useState(false);
	const editTodoHandler = (event) => {
		if (event.key === "Enter") {
			editTodo(todo, event.target.value);
			setEditMode(false);
		}
	};
	return (
		<li className="relative flex items-center justify-between px-2 py-6 border-b">
			{editMode ? (
				<div className="w-full flex items-center">
					<input
						type="text"
						defaultValue={todo?.title}
						onKeyDown={editTodoHandler}
						onChange={() => {}}
						className="w-full px-4  py-2 border rounded border-gray-200"></input>
					<DeleteIcon
						className="ml-2"
						onClick={() => setEditMode(false)}></DeleteIcon>
				</div>
			) : (
				<div>
					<input
						type="checkbox"
						checked={todo.checked}
						onChange={() => statusTodo(todo)}
						className=""
					/>
					<p
						className={`inline-block mt-1 ml-2 text-gray-600 ${todo?.checked ? "line-through" : ""}`}>
						{todo?.title}
					</p>

					<button
						type="button"
						className="absolute right-0 flex items-center  space-x-1">
						<EditIcon onClick={() => setEditMode(true)}></EditIcon>
						<DeleteIcon
							className="ml-2"
							onClick={() => deleteTodo(todo)}></DeleteIcon>
					</button>
				</div>
			)}
		</li>
	);
}
