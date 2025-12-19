import { useEffect, useState } from "react";
import Task from '../../components/task'
import type { Todo } from "../../typescript/TodoType";

function getAvailableId(list: Todo[]): number {
    if (list.length === 0) return 1;
    const maxId: number = Math.max(...list.map(task => task.id));
    return maxId + 1;
}

function loadSave(): Todo[] {
    const todosLocal: string | null = localStorage.getItem("todos")
    if (todosLocal) {
        const todosJson: Todo[] = JSON.parse(todosLocal)
        return todosJson
    }
    return []
}

function saveToLocalStorage(todos: Todo[]): void {
    const todosToString: string | null = JSON.stringify(todos)
    if (todosToString) {
        localStorage.setItem("todos", todosToString)
    }
}

function HomePage() {
    const [todos, setTodos] = useState<Todo[]>(loadSave);
    const [input, setInput] = useState("");
    const [errorMessage, setErrorMessage] = useState<string>('')

    useEffect (() => {
        saveToLocalStorage(todos)
    }, [todos])

    const addTaskToTodoList = () => {
        if (input === '') {
            setErrorMessage("La tache ne peut pas être vide")
            return
        }

        setErrorMessage('')
        const id: number = getAvailableId(todos)
        const newTodo: Todo = {
            id: id,
            title: input,
            completed: false
        }

        setTodos([...todos, newTodo])

    }

    const completeTask = (id: number) => {
        const newTodos: Todo[] = todos.map((task: Todo) =>
            task.id === id
                ? { ...task, completed: !task.completed }
                : task
        )
        setTodos(newTodos)

    }

    const deleteTask = ((id: number) => {
        const newTodo: Todo[] = todos.reduce((acc: Todo[], currentTask: Todo) => {
            if (currentTask.id != id) {
                return [...acc, currentTask]
            }
            return acc
        }, [])

        setTodos(newTodo)

    })

    return (
        <div className="flex flex-col justify-center items-center">
            <h1 className="m-6">Todo List</h1>
            <div className="flex flex-row justify-center mb-6 bg-base-300 p-9 rounded-box">
                <input
                    className="input input-bordered"
                    placeholder="Entrer une tâche ici"
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                />

                <button onClick={addTaskToTodoList} className="btn btn-success ml-4">Ajouter</button>
            </div>

            {errorMessage != '' &&
                <div role="alert" className="alert alert-error">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 shrink-0 stroke-current" fill="none" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>{errorMessage}</span>
                </div>}

            <ul>
                {todos.map((task: Todo) => (
                    <Task
                        key={`task-id-${task.id}`}
                        task={task} completeTask={completeTask}
                        deleteTask={deleteTask}
                    />
                ))}
            </ul>
        </div>
    );
}

export default HomePage