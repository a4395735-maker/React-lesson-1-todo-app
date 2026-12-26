import React from 'react'

function Todoform({todos, onToggle, onDelete})  {

    
  return (
    <div>
      {todos.length === 0 ? (
        <p>Список дел</p>
      ) : (
        <ul>
            {todos.map((todo) => {
                <li key ={todo.id}>
                    <label>
                        <input type="checkbox"
                         checked={todo.done} 
                         onChange={() => onToggle(todo.id)}
                         />
                            <span>{todo.text}</span>
                    </label>
                    <button onClick={() => onDelete(todo.id)}></button>                
                </li>
            })}
        </ul>
      )}
    </div>
  )
}

export default Todoform
