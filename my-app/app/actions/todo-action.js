"use server"
import { connectDB } from "@/lib/db"
import Todo from "@/components/models/todo"
import { todoSchema } from "@/schemas/todo-schema";
import { JSONSchema } from "zod/v4/core";
export async function addTodo(data){
  await connectDB();
  const validateField=todoSchema.safeParse(data)
  if(!validateField.success){
    return {error:"Invalid Fields"}
  }
  try {
    const newTodo=await Todo.create(validateField.data)
    return JSON.parse(JSON.stringify(newTodo));
  } catch (error) {
 console.error("Failed to Create Todo",error)
 return {error:"Failed to Create todo"}
  }
}
export async function getTodos(){
  await connectDB();
  try {
    const todos=await Todo.find({}).sort({createdAt:-1});
    return JSON.parse(JSON.stringify(todos))
  } catch (error) {
    throw new Error(error);
  }
}
export async function toggleTodos(id,completed){
  await connectDB();
    try{
    const updatedTodos=await Todo.findByIdAndUpdate(
      id,
      {completed},
      {new:true}
    )
    return JSON.parse(JSON.stringify(updatedTodos));
 } catch (error) {
    throw new Error(error)
 }
  }
  export async function deleteTodos(id){
  await connectDB();
    try{
    const updatedTodos=await Todo.findByIdAndDelete(
      id
    )
    return {
      success:true,
    }
 } catch (error) {
    throw new Error(error)
 }
  }
