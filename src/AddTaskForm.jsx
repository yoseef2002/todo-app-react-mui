import TextField from '@mui/material/TextField';
import { useState } from 'react';
export default function InputAddItem ({onAdd}){
    let [inputvalue , setinputvalue] = useState("");
    function  handleAdd(){
        onAdd(inputvalue)
        setinputvalue("");
    }
    return(
        <>
        <button type="button" onClick={handleAdd} disabled={inputvalue.length == 0}>اضافة</button>
        <TextField
            className='input'
            label="عنوان المهمة"
            type="text"
            value={inputvalue}
            onChange={(event) => setinputvalue(event.target.value)}
                />
        </>
    )

  
}