import React, { useState } from 'react';
import './DragAndDrop.css';

interface Task {
  id: string;
  text: string;
  status: 'todo' | 'in-progress' | 'completed';
}

const DragAndDrop = () => {
  const [tasks, setTasks] = useState<Task[]>([
    { id: '1', text: 'Learn React', status: 'todo' },
    { id: '2', text: 'Build a project', status: 'todo' },
    { id: '3', text: 'Write documentation', status: 'in-progress' },
    { id: '4', text: 'Deploy to production', status: 'completed' },
    { id: '5', text: 'Get user feedback', status: 'todo' },
  ]);

  const [draggedTask, setDraggedTask] = useState<string | null>(null);

  const handleDragStart = (e: React.DragEvent, taskId: string) => {
    setDraggedTask(taskId);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/html', taskId);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e: React.DragEvent, newStatus: 'todo' | 'in-progress' | 'completed') => {
    e.preventDefault();
    
    if (draggedTask) {
      setTasks(prevTasks =>
        prevTasks.map(task =>
          task.id === draggedTask
            ? { ...task, status: newStatus }
            : task
        )
      );
    }
    
    setDraggedTask(null);
  };

  const getTasksByStatus = (status: 'todo' | 'in-progress' | 'completed') => {
    return tasks.filter(task => task.status === status);
  };

  const columns = [
    { id: 'todo', title: 'To Do', status: 'todo' as const },
    { id: 'in-progress', title: 'In Progress', status: 'in-progress' as const },
    { id: 'completed', title: 'Completed', status: 'completed' as const },
  ];

  return (
    <div className="task-board-container">
      <h1 className="task-board-title">Task Board</h1>
      
      <div className="task-board">
        {columns.map((column) => (
          <div
            key={column.id}
            className={`task-column ${column.id}`}
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, column.status)}
          >
            <h2 className="column-title">{column.title}</h2>
            
            <div className="task-list">
              {getTasksByStatus(column.status).map((task) => (
                <div
                  key={task.id}
                  draggable
                  onDragStart={(e) => handleDragStart(e, task.id)}
                  className={`task-item ${
                    draggedTask === task.id ? 'dragging' : ''
                  }`}
                >
                  {task.text}
                </div>
              ))}
            </div>
            
            {getTasksByStatus(column.status).length === 0 && (
              <div className="empty-column">No tasks</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default DragAndDrop;
