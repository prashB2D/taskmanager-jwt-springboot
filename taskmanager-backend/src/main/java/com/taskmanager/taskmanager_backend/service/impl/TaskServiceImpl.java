package com.taskmanager.taskmanager_backend.service.impl;

import com.taskmanager.taskmanager_backend.dto.request.TaskRequest;
import com.taskmanager.taskmanager_backend.dto.response.TaskResponse;
import com.taskmanager.taskmanager_backend.entity.Task;
import com.taskmanager.taskmanager_backend.entity.TaskStatus;
import com.taskmanager.taskmanager_backend.entity.User;
import com.taskmanager.taskmanager_backend.exception.ResourceNotFoundException;
import com.taskmanager.taskmanager_backend.exception.UnauthorizedException;
import com.taskmanager.taskmanager_backend.repository.TaskRepository;
import com.taskmanager.taskmanager_backend.repository.UserRepository;
import com.taskmanager.taskmanager_backend.service.TaskService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class TaskServiceImpl implements TaskService {
    
    @Autowired
    private TaskRepository taskRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Override
    @Transactional
    public TaskResponse createTask(TaskRequest request, String userEmail) {
        User user = getUserByEmail(userEmail);
        
        // Safe status parsing
        TaskStatus status = TaskStatus.PENDING;
        if (request.getStatus() != null && !request.getStatus().trim().isEmpty()) {
            try {
                status = TaskStatus.valueOf(request.getStatus().toUpperCase());
            } catch (IllegalArgumentException e) {
                // Default to PENDING if invalid
            }
        }
        
        Task task = new Task();
        task.setTitle(request.getTitle());
        task.setDescription(request.getDescription());
        task.setStatus(status);
        task.setUser(user);
        
        Task savedTask = taskRepository.save(task);
        
        return mapToResponse(savedTask);
    }
    
    @Override
    public List<TaskResponse> getUserTasks(String userEmail) {
        User user = getUserByEmail(userEmail);
        
        return taskRepository.findByUser(user).stream()
            .map(this::mapToResponse)
            .collect(Collectors.toList());
    }
    
    @Override
    public TaskResponse getTask(Long id, String userEmail) {
        User user = getUserByEmail(userEmail);
        
        Task task = taskRepository.findByIdAndUser(id, user)
            .orElseThrow(() -> new ResourceNotFoundException("Task not found with id: " + id));
        
        return mapToResponse(task);
    }
    
    @Override
    @Transactional
    public TaskResponse updateTask(Long id, TaskRequest request, String userEmail) {
        User user = getUserByEmail(userEmail);
        
        Task task = taskRepository.findByIdAndUser(id, user)
            .orElseThrow(() -> new ResourceNotFoundException("Task not found with id: " + id));
        
        // Update fields
        task.setTitle(request.getTitle());
        task.setDescription(request.getDescription());
        
        if (request.getStatus() != null && !request.getStatus().trim().isEmpty()) {
            try {
                task.setStatus(TaskStatus.valueOf(request.getStatus().toUpperCase()));
            } catch (IllegalArgumentException e) {
                // Keep existing status if invalid
            }
        }
        
        Task updatedTask = taskRepository.save(task);
        
        return mapToResponse(updatedTask);
    }
    
    @Override
    @Transactional
    public void deleteTask(Long id, String userEmail) {
        User user = getUserByEmail(userEmail);
        
        Task task = taskRepository.findByIdAndUser(id, user)
            .orElseThrow(() -> new ResourceNotFoundException("Task not found with id: " + id));
        
        taskRepository.delete(task);
    }
    
    private User getUserByEmail(String email) {
        return userRepository.findByEmail(email)
            .orElseThrow(() -> new ResourceNotFoundException("User not found with email: " + email));
    }
    
    private TaskResponse mapToResponse(Task task) {
        TaskResponse response = new TaskResponse();
        response.setId(task.getId());
        response.setTitle(task.getTitle());
        response.setDescription(task.getDescription());
        response.setStatus(task.getStatus().name());
        response.setCreatedAt(task.getCreatedAt());
        response.setUpdatedAt(task.getUpdatedAt());
        return response;
    }
}