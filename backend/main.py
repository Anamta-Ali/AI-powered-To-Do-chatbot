from fastapi import FastAPI
from typing import List, Optional
from pydantic import BaseModel

app = FastAPI()

# Task ka structure
class Task(BaseModel):
    id: int
    title: str
    completed: bool = False
    due_date: Optional[str] = None
    priority: Optional[str] = "Medium"

# Temporary list (abhi database nahi)
tasks_list: List[Task] = []

# Test route
@app.get("/")
def home():
    return {"message": "Backend working successfully"}

# Task add karna
@app.post("/tasks")
def add_task(task: Task):
    tasks_list.append(task)
    return {"message": "Task added", "task": task}

# Sare tasks dekhna with optional filters
@app.get("/tasks")
def get_tasks(completed: Optional[bool] = None, priority: Optional[str] = None):
    results = tasks_list
    if completed is not None:
        results = [t for t in results if t.completed == completed]
    if priority is not None:
        results = [t for t in results if t.priority == priority]
    return results

# Task update / mark complete
@app.put("/tasks/{task_id}")
def update_task(task_id: int, updated_task: Task):
    for t in tasks_list:
        if t.id == task_id:
            t.title = updated_task.title
            t.completed = updated_task.completed
            t.due_date = updated_task.due_date
            t.priority = updated_task.priority
            return {"message": "Task updated", "task": t}
    return {"message": "Task not found"}

# Task delete karna
@app.delete("/tasks/{task_id}")
def delete_task(task_id: int):
    global tasks_list
    tasks_list = [t for t in tasks_list if t.id != task_id]
    return {"message": "Task deleted"}