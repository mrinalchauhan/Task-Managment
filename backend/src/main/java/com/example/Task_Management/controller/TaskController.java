package com.example.Task_Management.controller;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.Task_Management.entity.Status;
import com.example.Task_Management.entity.Task;
import com.example.Task_Management.service.TaskService;

@RestController
@RequestMapping("/api/v1/tasks")
@CrossOrigin(origins = "http://localhost:3000")
public class TaskController {
    
    @Autowired
    TaskService ser;

    @PostMapping
    public Task addTask(@RequestBody Task task){
        return ser.createTask(task);
    }
    
    @GetMapping
    public List<Task> getAllTask(){
        return ser.getAllTask();
    }
    
    @GetMapping("/{id}")
    public Optional<Task> getTaskById(@PathVariable int id){
       return ser.getTaskById(id);
    }
    
    @PutMapping("/{id}/complete")
    public Task completeTask(@PathVariable int id){
        return ser.completeTask(id);
    }
    
    @GetMapping("/status/{status}")
    public List<Task> getTaskByStatus(@PathVariable Status status){
        return ser.getTaskByStatus(status);
    }
    
    @GetMapping("/overdue")
    public List<Task> getoverdueTask(){
        return ser.getoverdueTasks();
    }
    
    @DeleteMapping("/{id}")
   public ResponseEntity<String> deleteTask(@PathVariable int id) {
    boolean deleted = ser.deleteTask(id);
    if (deleted) return ResponseEntity.ok("Task deleted successfully");
    return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Task not found");

  }

  // UPDATE TASK
    @PutMapping("/{id}")
    public Task updateTask(@PathVariable int id, @RequestBody Task taskDetails) {
        Task task = ser.getTaskById(id).orElseThrow(() -> new RuntimeException("Task not found"));
        task.setName(taskDetails.getName());
        task.setDescription(taskDetails.getDescription());
        task.setDueDate(taskDetails.getDueDate()); // Optional, include if frontend allows updating date
        task.setStatus(taskDetails.getStatus());   // Optional, include if status can change
        return ser.createTask(task); // save updated task
    }
}
