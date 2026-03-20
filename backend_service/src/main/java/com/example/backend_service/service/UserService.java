package com.example.backend_service.service;

import com.example.backend_service.model.User;
import com.example.backend_service.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.Optional;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    public User registerUser(User user) {
        // Direct save without encryption for the demo
        return userRepository.save(user);
    }

    public User loginUser(String username, String password) {
        Optional<User> userOpt = userRepository.findByUsername(username);
        
        if (userOpt.isPresent()) {
            User user = userOpt.get();
            // Check if passwords match exactly
            if (user.getPassword().equals(password)) {
                return user;
            }
        }
        return null;
    }
}