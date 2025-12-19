import type { Todo } from "../typescript/TodoType"

interface TaskProps {
    task: Todo;
    completeTask: (id: number) => void;
    deleteTask: (id: number) => void;
}

function Task({ task, completeTask, deleteTask }: TaskProps) {

    return (
        <div className="card card-border w-96 m-5 bg-base-300">
            <div className="card-body">
                <h2 className="card-title">Tache numéro {task.id}</h2>
                <p>{task.title}</p>
                {task.completed ?
                    <div className="badge badge-soft badge-success">Terminée</div>
                    :
                    <div className="badge badge-soft badge-info">En cours</div>}

                <div className="card-actions justify-end">
                    <button onClick={() => completeTask(task.id)} className="btn btn-accent">Changer d'état</button>
                    <button onClick={() => deleteTask(task.id)} className="btn btn-error">Supprimer</button>
                </div>
            </div>
        </div>
    )
}

export default Task