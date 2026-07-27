import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { v4 as uuid } from "uuid";
import { useDispatch } from "react-redux";
import { addTask } from "../../feathers/tasks/TaskSlice";
import "./TaskForm.scss"

const schema = z.object({

    title: z.string()
        .min(3, "Минимум 3 символа"),

    description: z.string()
        .min(5, "Минимум 5 символов")
});


type FormData = z.infer<typeof schema>;


function TaskForm(){


    const dispatch = useDispatch();

    const {
        register,
        handleSubmit,
        reset,
        formState:{
            errors
        }

    } = useForm<FormData>({
        resolver: zodResolver(schema)
    });



    const onSubmit = (data:FormData)=>{

        dispatch(
            addTask({
                id: uuid(),
                title: data.title,
                description:data.description,
                status:"todo"
            })
        );
        reset();
    };



    return (

        <form 
        className="taskform"
        onSubmit={handleSubmit(onSubmit)}>


            <input

                placeholder="Название задачи"
                {...register("title")}/>

            {
                errors.title &&
                <p>
                    {errors.title.message}
                </p>
            }

            <textarea
                placeholder="Описание"
                {...register("description")}/>

            {
                errors.description &&
                <p>
                    {errors.description.message}
                </p>
            }
            
            <button type="submit">
                Добавить задачу
            </button>
        </form>
    );
}


export default TaskForm;