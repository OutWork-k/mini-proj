import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { Task } from "../../types/types";

interface TaskState {
    tasks: Task[];
}


const initialState: TaskState = {
    tasks: [
        {
            id: "1",
            title: "Typescirpt",
            description: "изучаю и пытаюсь ",
            status: "todo"
        },
        {
            id: "2",
            title: "Проект",
            description: "сделать кривой проект без стилей",
            status: "progress"
        },
        {
            id: "3",
            title: "Discord",
            description: "посидеть пообщаться с пацанами",
            status: "done"
        }
    ]
};


const taskSlice = createSlice({
    name: "tasks",
    initialState,
    reducers: {

        addTask: (state, action: PayloadAction<Task>) => {
            state.tasks.push(action.payload);
        },

        deleteTask: (state, action: PayloadAction<string>) => {
            state.tasks = state.tasks.filter(
                task => task.id !== action.payload
            );
        },

        changeStatus: (
            state,
            action: PayloadAction<string>
        ) => {

            const task = state.tasks.find(
                task => task.id === action.payload
            );

            if(task){

                if(task.status === "todo"){
                    task.status = "progress";
                }
                else if(task.status === "progress"){
                    task.status = "done";
                }
                else {
                    task.status = "todo";
                }
            }
        }
    }
});


export const {
    addTask,
    deleteTask,
    changeStatus
} = taskSlice.actions;


export default taskSlice.reducer;