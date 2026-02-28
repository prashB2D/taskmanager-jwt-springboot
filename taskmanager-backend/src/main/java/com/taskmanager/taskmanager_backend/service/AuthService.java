package com.taskmanager.taskmanager_backend.service;

import com.taskmanager.taskmanager_backend.dto.request.LoginRequest;
import com.taskmanager.taskmanager_backend.dto.request.RegisterRequest;
import com.taskmanager.taskmanager_backend.dto.response.JwtResponse;
import com.taskmanager.taskmanager_backend.dto.response.UserResponse;

public interface AuthService {
    UserResponse register(RegisterRequest request);
    JwtResponse login(LoginRequest request);
}