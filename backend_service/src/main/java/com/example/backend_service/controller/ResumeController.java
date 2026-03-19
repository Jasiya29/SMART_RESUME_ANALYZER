package com.example.backend_service.controller;

import com.example.backend_service.model.ResumeAnalysis;
import com.example.backend_service.service.ResumeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/resumes")
@CrossOrigin(origins = "*") 
public class ResumeController {

    @Autowired
    private ResumeService resumeService;

   @PostMapping("/upload")
public ResponseEntity<ResumeAnalysis> uploadResume(
        @RequestParam("file") MultipartFile file,
        @RequestParam("jd") String jd) {
    try {
        // Change 'processAnalysis' to 'uploadAndAnalyze'
        ResumeAnalysis result = resumeService.uploadAndAnalyze(file, jd); 
        return ResponseEntity.ok(result);
    } catch (Exception e) {
        e.printStackTrace();
        return ResponseEntity.internalServerError().build();
    }
}
}