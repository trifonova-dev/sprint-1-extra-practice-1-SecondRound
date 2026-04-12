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

export type DataType = {
    data: TasklistType
}

export const TaskList = ({data}: DataType) => {
    return (
        <div>
            <ul>
                {data.tasks.map(task => {
                    return (
                        <li key={task.taskId}>
                            <span>{task.title}</span>
                            <span>{task.isDone}</span>
                        </li>
                    )
                })}
            </ul>
            <ul>
                {data.students.map((student, index) => {
                    return (
                        <li key={index}>{student}</li>
                    )
                })}
            </ul>
        </div>
    );
};
