import { useState } from 'react'

function Todoform({onAdd}) {
    const[text, setText] = useState(``)

    const handleSumbit = (e) => {
        e.preventDefault()
        if(text.trim() == "") return
        onAdd(text.trim())
        setText(``)
    }
    
  return <form onSubmit={handleSumbit}>
    <input type="text"
    value={text}
     onChange={(e) => setText(e.target.value)}
     placeholder='Новая задача' 
     />
     <button type='sumbit'> добавить</button>
  </form>

}

export default Todoform
