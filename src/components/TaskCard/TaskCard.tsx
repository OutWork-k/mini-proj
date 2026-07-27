import type { Task } from "../../types/types";
import "./TaskCard.scss"
interface TaskCardProps {
    task: Task;
    deleteTask: (id: string) => void;
    changeStatus: (id: string) => void;
}


function TaskCard({
    task,
    deleteTask,
    changeStatus
}: TaskCardProps) {


    return (
        <div className="taskcard">

            <h3>
                {task.title}
            </h3>

            <p>
                {task.description}
            </p>

            <p>
                Статус: {task.status}
            </p>

            <button
                onClick={() => changeStatus(task.id)}
            >
                Изменить статус
            </button>

            <button
                onClick={() => deleteTask(task.id)}
            >
                Удалить
            </button>
        </div>
    );
}


export default TaskCard;