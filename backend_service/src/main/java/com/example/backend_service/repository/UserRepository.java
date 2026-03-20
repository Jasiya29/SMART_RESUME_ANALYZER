package com.example.backend_service.repository;

import com.example.backend_service.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface UserRepository extends JpaRepository<User, Long> {

    /**
     * Finds a user by their username.
     * Used for both Login (to verify credentials) 
     * and Register (to ensure the username isn't taken).
     */
    Optional<User> findByUsername(String username);
    
    // Spring Data JPA automatically generates the SQL for this!
    // Query: SELECT * FROM users WHERE username = ?
}