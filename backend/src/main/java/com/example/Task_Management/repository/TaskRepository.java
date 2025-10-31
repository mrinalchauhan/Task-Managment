package com.example.Task_Management.repository;

import java.time.LocalDate;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.example.Task_Management.entity.Status;
import com.example.Task_Management.entity.Task;

@Repository
public interface TaskRepository extends JpaRepository<Task, Integer>{
    List<Task> findByStatus(Status status);

    // Overdue Task Query using JPQL
    @Query("SELECT t FROM Task t WHERE t.dueDate < :today AND t.status = 'PENDING'")
    List<Task> findOverdueTasks(@Param("today") LocalDate today);
}

