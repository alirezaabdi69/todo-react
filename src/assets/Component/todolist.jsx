import { useState } from "react";
import TodoListItem from "./todolistitem";
import { v4 as uuidv4 } from "uuid";
export default function TodoListComponent() {
	const [todoListItem, setTodoListItem] = useState([
		{
			id: uuidv4(),
			checked: false,
			title: "Tailwind CSS To DO App List 1",
		},
		{
			id: uuidv4(),
			checked: true,
			title: "React To DO App List 2",
		},
		{
			id: uuidv4(),
			checked: false,
			title: "Blazor To DO App List 3",
		},
	]);
	const addTodoApp = (e) => {
		if (e.key === "Enter" && e.target.value != "") {
			setTodoListItem([
				...todoListItem,
				{
					id: uuidv4(),
					checked: false,
					title: e.target.value,
				},
			]);

			e.target.value = "";
		}
	};
	const deleteTodoHandler = (todo) => {
		console.log(todo);
		let newTodos = todoListItem.filter((todoItem) => {
			return todo.id != todoItem.id;
		});
		setTodoListItem(newTodos);
	};
	const statusTodoHandler = (todo) => {
		let NewTodo = todoListItem.map((todoItem) => {
			if (todo.id === todoItem.id) {
				todoItem.checked = !todoItem.checked;
			}
			return todoItem;
		});
		setTodoListItem(NewTodo);
	};
	const editTodoTitleHandler = (todo, newTitleValue) => {
		let newTodos = todoListItem.map((todoItem) => {
			if (todo.id === todoItem.id) {
				todoItem.title = newTitleValue;
			}
			return todoItem;
		});
		setTodoListItem(newTodos);
	};
	// const onInputNewTodoChangeHandler = (event) => {
	// 	setTitle(event);
	// 	console.log(event);
	// };
	return (
		<div className="flex items-center justify-center h-screen">
			<div className="w-full px-4 py-8 mx-auto shadow lg:w-1/3  bg-white">
				<div className="flex items-center mb-6">
					<h1 className="mr-6 text-4xl font-bold text-purple-600">
						{" "}
						TO DO APP
					</h1>
				</div>
				<div className="relative">
					<input
						type="text"
						// onChange={onInputNewTodoChangeHandler}
						onKeyDown={addTodoApp}
						placeholder="What needs to be done today?"
						className="w-full px-2 py-3 border rounded outline-none border-grey-600"
					/>
				</div>
				<ul className="list-reset">
					{todoListItem.map((item, index) => (
						<TodoListItem
							key={item.id}
							todo={item}
							deleteTodo={deleteTodoHandler}
							statusTodo={statusTodoHandler}
							editTodo={editTodoTitleHandler}></TodoListItem>
					))}
				</ul>
			</div>
		</div>
	);
}
