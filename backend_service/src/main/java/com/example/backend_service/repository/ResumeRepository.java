package com.example.backend_service.repository;

import com.example.backend_service.model.ResumeAnalysis;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ResumeRepository extends JpaRepository<ResumeAnalysis, Long> {
    // JpaRepository already includes: save(), findById(), findAll(), delete()
}