import Stack from 'react-bootstrap/Stack';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import { useState } from 'react';
// utilities.jsx calls it updateTask, but that name is taken by the prop below,
// so we import it under the name the handler uses: editTask.
import { updateTask as editTask, deleteTask } from '../utilities';

const TaskDisplay = ({task, rmTask, updateTask}) => {
    
    const [edit, setEdit] = useState(false)
    const [editTitle, setEditTitle] = useState(task.title)
    
    const editTaskHandle = async() => {
        let editedTask = {
            id: task.id,
            title: editTitle
        }
        editedTask = await editTask(editedTask)
        if (editedTask){
            updateTask(editedTask)
        }
        setEdit(!edit)
    }

    const deleteTaskHandle = async() => {
        let taskDeleted = await deleteTask(task.id)
        if (taskDeleted){
            rmTask(task)
        }
    }

    return (
        <>
            <Stack direction="horizontal" gap={3} style={{border:"solid black 1vmin"}}>
            {edit ?
            <>
                <Form.Control 
                    className="me-auto" 
                    placeholder={task.title}
                    value={editTitle}
                    onChange={(e)=>setEditTitle(e.target.value)}
                />
                <Button variant="outline-primary" onClick={editTaskHandle}>Submit</Button>
                <div className="vr" />
                <Button variant="outline-secondary" onClick={()=>[setEdit(!edit), setEditTitle(task.title)]}>Cancel</Button>
            </>
            :
            <>
                <div className="p-2">{task.title}</div>
                <div className="p-2 ms-auto">
                    <Button variant='warning' onClick={()=>setEdit(!edit)}>
                        Edit
                    </Button>
                </div>
                <div className="vr" />
                <div className="p-2">
                    <Button variant='danger' onClick={deleteTaskHandle}>
                        Delete
                    </Button>
                </div>
            </>
        }
        </Stack>
        </>
    )
}

export default TaskDisplay
