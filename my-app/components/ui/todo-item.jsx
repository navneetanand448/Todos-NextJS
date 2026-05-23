import React from 'react'
import { Checkbox } from '@/components/ui/checkbox'
import { Button } from '@/components/ui/button' // Added missing Button import
import { Trash } from 'lucide-react'
import { cn } from '@/lib/utils'
import {  useQueryClient ,useMutation} from '@tanstack/react-query'
import { deleteTodos, toggleTodos } from '@/app/actions/todo-action'
import { toast } from 'sonner'

function TodoItem({ todo }) {

  const queryClient = useQueryClient();

  const { mutate: toggle } = useMutation({
    mutationFn: ({ id, completed }) => toggleTodos(id, completed),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] })
    },
    onError: (err) => {
      toast.error(err.message || "Failed to update todo");
    }
  });
 const {mutate:deleteTodo}=useMutation({
  mutationFn:(id)=>deleteTodos(id),
  onSuccess:()=>{
    queryClient.invalidateQueries({queryKey:["todos"]})
  },
  onError:(err)=>{
    toast.error(err.message)
  }
 })
  return (
    <div className="flex items-center justify-between p-4 bg-card border rounded-lg shadow-sm hover:shadow-md transition-shadow mb-3">
      <div className="flex items-center gap-3">
        <Checkbox
          checked={todo.completed}
          onCheckedChange={(checked) => toggle({ id: todo._id, completed: checked })} // Added missing closing parenthesis
          id={`todo-${todo._id}`}
        />

        <label
          htmlFor={`todo-${todo._id}`}
          className={cn(
            "text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer",
            todo.completed && "line-through text-muted-foreground"
          )}
        >
          {todo.title}
        </label>
      </div>

      <Button
        variant="destructive"
        size="icon"
        onClick={(id) => deleteTodo(todo._id)}
      >
        <Trash size={18} />
      </Button>
    </div>
  )
}

export default TodoItem