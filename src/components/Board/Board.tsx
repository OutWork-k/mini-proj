import { useDispatch, useSelector } from "react-redux";
import Column from "../Column/Column";
import type { RootState } from "../../Store/store";
import {deleteTask,changeStatus} from "../../feathers/tasks/TaskSlice";
import TaskForm from "../TaskForm/TaskForm";
import "./Board.scss";

function Board() {


    const tasks = useSelector(
        (state: RootState) => state.tasks.tasks
    );

    const dispatch = useDispatch();

    const todoTasks = tasks.filter(
        task => task.status === "todo"
    );

    const progressTasks = tasks.filter(
        task => task.status === "progress"
    );

    const doneTasks = tasks.filter(
        task => task.status === "done"
    );

    const removeTask = (id:string)=>{

        dispatch(deleteTask(id));

    };

    const updateStatus = (id:string)=>{

        dispatch(changeStatus(id));

    };



    return (

        <div>
            <TaskForm/>

            <div className="board">

                <Column
                    title="To Do"
                    tasks={todoTasks}
                    deleteTask={removeTask}
                    changeStatus={updateStatus}
                />
                <Column
                    title="In Progress"
                    tasks={progressTasks}
                    deleteTask={removeTask}
                    changeStatus={updateStatus}
                />
                <Column
                    title="Done"
                    tasks={doneTasks}
                    deleteTask={removeTask}
                    changeStatus={updateStatus}
                />
            </div>
        </div>
    );
}


export default Board;