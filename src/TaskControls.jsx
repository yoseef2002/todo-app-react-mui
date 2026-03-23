import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import DownloadDoneIcon from '@mui/icons-material/DownloadDone';
import { useContext } from 'react';
import {CreateItem} from './context/TaskContext'

export default function TasksControl ({task}){
  let {handelmodel , setEditingTask,HandelModelDelete, setTaskTodelete , Donebutton, Setpopap} = useContext(CreateItem);
    return(
        <>
        <button className='delete' onClick={()=>{
           setTaskTodelete(task.id)
          HandelModelDelete(true)}}><DeleteIcon/></button>
          <button className='edit' onClick={()=>{
            setEditingTask(task);
            handelmodel(true)
            }}><EditIcon/></button>
          <button className={`downdone`} onClick={()=>{
            Setpopap("تم التعديل بنجاح", true);

            Donebutton(task.id)}}><DownloadDoneIcon/></button>
          
        </>
    )
    
}
