"use client"
import React from 'react'
import TodoItem from './todo-item'
import { getTodos } from '@/app/actions/todo-action'
import { useQuery } from '@tanstack/react-query'
import { Loader2 } from 'lucide-react'
import { QueryClient } from '@tanstack/react-query'

function TodoList() {
  const {data:todos,isPending,error}=useQuery({
    queryKey:["todos"],
    queryFn:()=>getTodos()
  })
if(isPending){
    return (
        <Loader2 className='animate-spin'/>
    )
}

if(error){
    return (
        <div className='flex justify-center p-8'>
            Failed to load todos. {error}
        </div>
    )
}

if(!todos && todos.length === 0){
    return (
        <div className='text-center p-8 text-muted-foreground'>
            No task yet, Add one to get Started
        </div>
    )
}

return (
    <div className='space-y-1'>
        {
            todos.map((todo)=>(
                <TodoItem key={todo._id} todo={todo}/>
            ))
        }
    </div>
)
}
export default TodoList