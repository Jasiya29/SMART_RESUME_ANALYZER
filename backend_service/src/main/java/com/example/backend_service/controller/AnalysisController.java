package com.example.backend_service.controller;

import com.example.backend_service.model.ResumeAnalysis;
import com.example.backend_service.model.User;
import com.example.backend_service.repository.AnalysisRepository;
import com.example.backend_service.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/analysis")
@CrossOrigin(origins = "http://localhost:5173") // Ensure this matches your React port
public class AnalysisController {

    @Autowired
    private AnalysisRepository analysisRepository;

    @Autowired
    private UserRepository userRepository;

    /**
     * Saves a new resume analysis and links it to a specific user.
     * URL: POST http://localhost:8080/api/analysis/save?userId=1
     */
    @PostMapping("/save")
    public ResponseEntity<?> saveResult(@RequestBody ResumeAnalysis analysis, @RequestParam Long userId) {
        try {
            // 1. Fetch the user from the database
            User user = userRepository.findById(userId).orElse(null);
            
            if (user == null) {
                return ResponseEntity.status(HttpStatus.NOT_FOUND).body("User with ID " + userId + " not found.");
            }

            // 2. Attach the user object to the analysis (Sets the Foreign Key)
            analysis.setUser(user);

            // 3. Save the analysis record
            ResumeAnalysis saved = analysisRepository.save(analysis);
            
            System.out.println("Analysis saved successfully for user: " + user.getUsername());
            return new ResponseEntity<>(saved, HttpStatus.CREATED);

        } catch (Exception e) {
            System.err.println("Error saving analysis: " + e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Error saving to database.");
        }
    }

    /**
     * Retrieves all past analyses for a specific user.
     * URL: GET http://localhost:8080/api/analysis/history/1
     */
    @GetMapping("/history/{userId}")
    public ResponseEntity<?> getHistory(@PathVariable Long userId) {
        try {
            List<ResumeAnalysis> history = analysisRepository.findByUserId(userId);
            
            if (history.isEmpty()) {
                return ResponseEntity.ok("No history found for this user.");
            }
            
            return ResponseEntity.ok(history);
            
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Error fetching history.");
        }
    }
    
    /**
     * Optional: Delete a specific analysis record
     */
    @DeleteMapping("/delete/{id}")
public ResponseEntity<String> deleteAnalysis(@PathVariable Long id) {
    if (analysisRepository.existsById(id)) {
        analysisRepository.deleteById(id);
        // Explicitly returning a String body and OK status
        return ResponseEntity.ok("Analysis with ID " + id + " has been deleted successfully.");
    }
    
    // Using NOT_FOUND (404) if the ID doesn't exist in the database
    return ResponseEntity.status(HttpStatus.NOT_FOUND)
                         .body("Delete failed: Analysis ID " + id + " not found.");
}
}