export type Task = {
    taskId: number
    title: string
    isDone: boolean
}
export type TasklistType = {
    title: string
    tasks: Task[]
    students: string[]
}

export type DataType ={
    data:TasklistType
}

export const TaskList = ({data}: DataType) => {
    return (
        <div>
            <h1>{data.title}</h1>
            {data.tasks.map(task=>{
                return(
                    <li key={task.taskId}>
                        <span>{task.title}</span>
                        <span>{task.isDone}</span>
                    </li>
                )
            })}
            {data.students.map(((student,index)=>{
                return(
                    <li key={index}>
                        <span>{student}</span>
                    </li>
                )
            }))}
        </div>
    );
};

