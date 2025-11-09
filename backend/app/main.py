from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List

app = FastAPI()

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Todo model
class Todo(BaseModel):
    task: str

# In-memory storage
todos: List[dict] = []
next_id = 1

def get_next_id():
    global next_id
    result = next_id
    next_id += 1
    return result

@app.get("/todos", response_model=List[dict])
def get_todos():
    return todos

@app.post("/todos", response_model=dict)
def add_todo(todo: Todo):
    new_todo = {"id": get_next_id(), "task": todo.task}
    todos.append(new_todo)
    return new_todo
