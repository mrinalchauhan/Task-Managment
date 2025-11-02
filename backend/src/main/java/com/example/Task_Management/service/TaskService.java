package com.example.Task_Management.service;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.Task_Management.entity.Status;
import com.example.Task_Management.entity.Task;
import com.example.Task_Management.repository.TaskRepository;


@Service
public class TaskService {
    
    @Autowired
    TaskRepository repo;

    public TaskService(TaskRepository repo) {
        this.repo = repo;
    }

    public Task createTask(Task task){
        task.setStatus(Status.PENDING);
        return repo.save(task);
        
    }

    public List<Task> getAllTask(){
        return repo.findAll();
    }

    public Optional<Task> getTaskById(int id){
       return repo.findById(id);
    }

    public List<Task> getTaskByStatus(Status status){
        return repo.findByStatus(status);
        
    }  
    
    public Task completeTask(int id){
        Task task=repo.findById(id).orElse(null);
        if(task == null){
          System.out.println("Task is null");
          return null;
        }
        else if(task.getStatus()==Status.PENDING){
            task.setStatus(Status.COMPLETED);
            repo.save(task);
        }
        else{
            System.out.println("task is completed");
        }
        return task;
    }

    public List<Task> getoverdueTasks(){
        LocalDate today=LocalDate.now();
        return repo.findOverdueTasks(today);
    }

    public boolean deleteTask(int id) {
    if (repo.existsById(id)) {
        repo.deleteById(id);
        return true;
    }
    return false;
}
}
