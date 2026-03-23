import { useContext } from 'react';
import {CreateItem} from './context/TaskContext'
export default function Deletemodel({className}){
    let {HandelModelDelete , HandelButtonDelete , taskToDelete,setTaskTodelete,Setpopap} = useContext(CreateItem);
    return(
        <div className={`model ${className}` }>
            <div className="delet-content">
            <h3>هل انت متاكد في رغبتك في حذف المهمة</h3>
            <p>لا يمكن التراجع عن الحذف في حال اختيار زر حذف</p>
                <div className="control">
                    <button onClick={()=>{
                        Setpopap("تم الحذف بنجاح",true)
                        HandelButtonDelete(taskToDelete)
                        setTaskTodelete(null)
                        HandelModelDelete(false)
                    }}>حذف</button>
                    <button onClick={()=>{
                        setTaskTodelete(null)
                        HandelModelDelete(false)}}>إالغاء</button>
                </div>
            </div>
        </div>
        
    )
}