import TaskCard from "../TaskCard/TaskCard";
import type { Task } from "../../types/types";
import "./Column.scss"

interface ColumnProps {
    title: string;
    tasks: Task[];
    deleteTask: (id:string)=>void;
    changeStatus:(id:string)=>void;
}


function Column({
    title,
    tasks,
    deleteTask,
    changeStatus
}:ColumnProps){


    return (

        <div className="column">
            <h2>
                {title}
            </h2>

            {
                tasks.map(task => (
                    <TaskCard
                        key={task.id}
                        task={task}
                        deleteTask={deleteTask}
                        changeStatus={changeStatus}
                    />
                ))
            }
        </div>
    );
}


export default Column;