package com.taskmanager.taskmanager_backend.security;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.taskmanager.taskmanager_backend.entity.User;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import java.util.Collection;
import java.util.List;

public class UserDetailsImpl implements UserDetails {
    
    private static final long serialVersionUID = 1L;
    
    private Long id;
    private String name;
    private String email;
    
    @JsonIgnore
    private String password;
    
    private String role;
    private Collection<? extends GrantedAuthority> authorities;
    
    // Default constructor
    public UserDetailsImpl() {}
    
    // Constructor with all fields
    public UserDetailsImpl(Long id, String name, String email, String password, 
                           String role, Collection<? extends GrantedAuthority> authorities) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.password = password;
        this.role = role;
        this.authorities = authorities;
    }
    
    // Static builder method
    public static UserDetailsImpl build(User user) {
        List<GrantedAuthority> authorities = List.of(
            new SimpleGrantedAuthority("ROLE_" + user.getRole().name())
        );
        
        return new UserDetailsImpl(
            user.getId(),
            user.getName(),
            user.getEmail(),      // This provides the email
            user.getPassword(),
            user.getRole().name(),
            authorities
        );
    }
    
    // GETTERS (ALL NEEDED METHODS)
    public Long getId() { 
        return id; 
    }
    
    public String getName() { 
        return name; 
    }
    
    // THIS WAS MISSING - ADD THIS METHOD
    public String getEmail() { 
        return email; 
    }
    
    public String getRole() { 
        return role; 
    }
    
    @Override
    public String getUsername() {
        return email;  // Spring Security uses this as username
    }
    
    @Override
    public String getPassword() {
        return password;
    }
    
    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        return authorities;
    }
    
    @Override
    public boolean isAccountNonExpired() {
        return true;
    }
    
    @Override
    public boolean isAccountNonLocked() {
        return true;
    }
    
    @Override
    public boolean isCredentialsNonExpired() {
        return true;
    }
    
    @Override
    public boolean isEnabled() {
        return true;
    }
}