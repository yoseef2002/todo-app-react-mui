import './App.css';
import TextField from '@mui/material/TextField';
import { useContext } from 'react';
import {CreateItem} from './context/TaskContext'
export default function EditingTasks({className}){
    let {handelmodel ,editingTask ,  setEditingTask, handleSaveEdit,Setpopap } = useContext(CreateItem);
    return(
        <div className={`model ${className}` }>
            <div className='model-editing'>
            <h2>تعديل المهمة </h2>
            <div className="state">
                <TextField id="filled-basic" label="العنوان" variant="filled" value={editingTask?.title || ""} onChange={(event)=>{setEditingTask({...editingTask, title:event.target.value})}}/>
                <TextField id="filled-basic" label="التفاصيل" variant="filled"  value={editingTask?.text || ""}onChange={(event)=>{setEditingTask({...editingTask, text:event.target.value})}}/>
            </div>
            <div className='sub'>
                <button onClick={()=>{
                    Setpopap("تم تعديل المهمة",true)
                    handleSaveEdit()
                }}>تعديل</button>
                <button onClick={()=>{
                    setEditingTask(null);
                    handelmodel(false);
                }}>الغاء</button>
            </div>
        </div>
        </div>
        
    )
}