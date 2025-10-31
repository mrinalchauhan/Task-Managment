package com.example.Task_Management.controller;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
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

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/v1/tasks")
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

}
