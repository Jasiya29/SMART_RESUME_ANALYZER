package com.example.backend_service.model;

import jakarta.persistence.*;
import java.util.List;
import com.fasterxml.jackson.annotation.JsonIgnore;


@Entity
@Table(name = "users")
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false)
    private String username;

    @Column(nullable = false)
    private String password;

    @Column(name = "phone_number")
    private String phoneNumber;
    // Inside the User class:
    @OneToMany(mappedBy = "user", cascade = CascadeType.ALL)
    @JsonIgnore // Prevents infinite loops when converting to JSON
    private List<ResumeAnalysis> analyses;
    public User() {}

    public User(String username, String password, String phoneNumber,List<ResumeAnalysis>analyses) {
        this.username = username;
        this.password = password;
        this.phoneNumber = phoneNumber;
        this.analyses = analyses;
    }
    public List<ResumeAnalysis> getAnalyses() { return analyses; }
    public void setAnalyses(List<ResumeAnalysis> analyses) { this.analyses = analyses; }
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }

    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }

    public String getPhoneNumber() { return phoneNumber; }
    public void setPhoneNumber(String phoneNumber) { this.phoneNumber = phoneNumber; }
}