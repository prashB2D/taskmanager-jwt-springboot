package com.taskmanager.taskmanager_backend.service;

import com.taskmanager.taskmanager_backend.dto.request.TaskRequest;
import com.taskmanager.taskmanager_backend.dto.response.TaskResponse;
import java.util.List;

public interface TaskService {
    TaskResponse createTask(TaskRequest request, String userEmail);
    List<TaskResponse> getUserTasks(String userEmail);
    TaskResponse getTask(Long id, String userEmail);
    TaskResponse updateTask(Long id, TaskRequest request, String userEmail);
    void deleteTask(Long id, String userEmail);
}