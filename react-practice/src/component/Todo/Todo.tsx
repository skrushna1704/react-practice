import { Box, Button, Flex, Input,Text } from '@chakra-ui/react'
import React, { useState } from 'react'

const Todo = () => {
    const [todo,setTodo]=useState('')
    const [todoList, setTodoList]=useState<{id:number,text:string}[]>([])
    const [editedTodo,setEditedTodo]=useState<boolean>(false)
    const [editingId,setEditingId]=useState<number | null>(null)
    const handleOnChange=(e:React.ChangeEvent<HTMLInputElement>)=>{
        setTodo(e.target.value)
    }

const handleAddTodo=()=>{
    if(todo.trim() === '') {
        alert('Please enter a todo')
        return
    }  
    const newTodo={
        id:Date.now(),
        text:todo
    }
    if(editedTodo && editingId !== null){
        const updatedTodo=todoList.map((item)=>item.id === editingId ? {...item,text:todo} : item)
        setTodoList(updatedTodo)
        setTodo('')
        setEditedTodo(false)
        setEditingId(null)
        return
    }
    setTodoList([...todoList,newTodo])
    setTodo('')
}
console.log(todoList)

const handleDelete=(id:number)=>{
    const deletedTodo=todoList.filter((item)=>item.id !==id)
    setTodoList(deletedTodo)
}

const handleEdit=(id:number)=>{
    const editedTodoFunction=todoList.find((item)=>item.id ===id)
    if(editedTodoFunction){
        setTodo(editedTodoFunction.text)
        setEditedTodo(true)
        setEditingId(id)
    }
}

  return (
    <div>
        <h1>Todo List</h1>
      <Input
        type="text"
        placeholder="Add a new todo"
        value={todo}
        onChange={handleOnChange}
      />
      <Button mt={'30px'} onClick={handleAddTodo}>Add</Button>
      {
        todoList &&todoList.map((item)=>(
            <Flex key={item.id} border={'1px solid black'} p={'10px'} borderRadius={'10px'} justifyContent={'space-between'}>
                <Text>{item.text}</Text> 
                <Flex justifyContent={'space-between' }>
                <Button onClick={()=>handleDelete(item.id)}>Delete</Button>     
                <Button onClick={()=>handleEdit(item.id)}>Edit</Button> 
                </Flex>     
            </Flex>
        ))
      }
    </div>
  )
}

export default Todo
