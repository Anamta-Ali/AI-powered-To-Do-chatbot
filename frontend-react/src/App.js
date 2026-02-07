import React, { useState, useEffect } from 'react';
import { TextField, Button, Select, MenuItem, Typography, Paper, List, ListItem, ListItemText, ListItemSecondaryAction, IconButton, Box } from '@mui/material';
import { Delete, CheckCircle } from '@mui/icons-material';
import axios from 'axios';

const API_URL = "http://127.0.0.1:8000";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [search, setSearch] = useState("");
  const [filterPriority, setFilterPriority] = useState("All");

  // Fetch tasks
  const fetchTasks = async () => {
    let res = await axios.get(`${API_URL}/tasks`);
    let data = res.data;

    // Filter by priority
    if(filterPriority !== "All"){
      data = data.filter(t => t.priority === filterPriority);
    }

    // Search by title
    if(search.trim() !== ""){
      data = data.filter(t => t.title.toLowerCase().includes(search.toLowerCase()));
    }

    setTasks(data);
  };

  useEffect(() => { fetchTasks(); }, [search, filterPriority]);

  // Add Task
  const addTask = async () => {
    if(!title) return alert("Enter task title!");
    const id = Math.floor(Math.random() * 100000);
    await axios.post(`${API_URL}/tasks`, { id, title, completed:false, due_date:dueDate, priority });
    setTitle(""); setDueDate(""); setPriority("Medium");
    fetchTasks();
  };

  // Complete Task
  const completeTask = async (task) => {
    await axios.put(`${API_URL}/tasks/${task.id}`, { ...task, completed:true });
    fetchTasks();
  };

  // Delete Task
  const deleteTask = async (task) => {
    await axios.delete(`${API_URL}/tasks/${task.id}`);
    fetchTasks();
  };

  return (
    <Box sx={{padding:4, maxWidth:600, margin:"auto"}}>
      <Typography variant="h3" align="center" gutterBottom>Todo App</Typography>
      
      <Paper sx={{padding:2, marginBottom:2}}>
        <TextField fullWidth label="Task Title" value={title} onChange={e=>setTitle(e.target.value)} sx={{marginBottom:1}}/>
        <TextField fullWidth label="Due Date (YYYY-MM-DD)" value={dueDate} onChange={e=>setDueDate(e.target.value)} sx={{marginBottom:1}}/>
        <Select fullWidth value={priority} onChange={e=>setPriority(e.target.value)} sx={{marginBottom:1}}>
          <MenuItem value="Low">Low</MenuItem>
          <MenuItem value="Medium">Medium</MenuItem>
          <MenuItem value="High">High</MenuItem>
        </Select>
        <Button variant="contained" color="primary" fullWidth onClick={addTask}>Add Task</Button>
      </Paper>

      <Paper sx={{padding:2, marginBottom:2}}>
        <TextField fullWidth placeholder="Search by title..." value={search} onChange={e=>setSearch(e.target.value)} sx={{marginBottom:1}}/>
        <Select fullWidth value={filterPriority} onChange={e=>setFilterPriority(e.target.value)} sx={{marginBottom:1}}>
          <MenuItem value="All">All Priorities</MenuItem>
          <MenuItem value="Low">Low</MenuItem>
          <MenuItem value="Medium">Medium</MenuItem>
          <MenuItem value="High">High</MenuItem>
        </Select>
      </Paper>

      <List>
        {tasks.map((t) => (
          <ListItem key={t.id} sx={{backgroundColor:"#f5f5f5", marginBottom:1, borderRadius:1}}>
            <ListItemText 
              primary={t.title} 
              secondary={`Due: ${t.due_date || "N/A"} | Priority: ${t.priority}`} 
              sx={{textDecoration: t.completed ? "line-through" : "none"}} 
            />
            <ListItemSecondaryAction>
              {!t.completed && <IconButton edge="end" color="success" onClick={()=>completeTask(t)}><CheckCircle/></IconButton>}
              <IconButton edge="end" color="error" onClick={()=>deleteTask(t)}><Delete/></IconButton>
            </ListItemSecondaryAction>
          </ListItem>
        ))}
      </List>
    </Box>
  );
}

export default App;