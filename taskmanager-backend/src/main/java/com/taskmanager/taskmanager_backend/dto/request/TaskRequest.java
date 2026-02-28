package com.taskmanager.taskmanager_backend.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class TaskRequest {
    
    @NotBlank(message = "Title is required")
    @Size(min = 3, max = 100)
    private String title;
    
    @Size(max = 500)
    private String description;
    
    private String status;
    
    public TaskRequest() {}
    
    public TaskRequest(String title, String description, String status) {
        this.title = title;
        this.description = description;
        this.status = status;
    }
    
    // Getters and Setters
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
}