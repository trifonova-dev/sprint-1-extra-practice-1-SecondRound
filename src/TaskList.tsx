export type Task = {
    taskId: number
    title: string
    isDone: boolean
}

export type TasklistPropsType = {
    title: string
    tasks: Task []
    students: string[]
}

export const TaskList = ({title, tasks, students}:TasklistPropsType) => {
    return (
        <div>
            <h1>{title}</h1>
            <ul>
                {tasks.map(task=>{
                    return(
                        <li key={task.taskId}>
                            <span>{task.taskId}</span>
                            <span>{task.title}</span>
                            <span>{task.isDone}</span>
                        </li>
                    )
                })}
            </ul>

            <ul>
                {students.map(student=>{
                    return(
                        <li key={student}>{student}</li>
                    )
                })}
            </ul>

        </div>
    );
};
