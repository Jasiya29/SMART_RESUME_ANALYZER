package com.example.backend_service.model;

import jakarta.persistence.*;

@Entity
@Table(name = "resume_analyses")
public class ResumeAnalysis {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user;
    private String filename;
    
    @Column(columnDefinition = "TEXT")
    private String jdText;

    private int atsScore;

    @Column(columnDefinition = "TEXT")
    private String missingKeywords;

    @Column(columnDefinition = "TEXT")
    private String suggestions;

    // --- NEW FIELDS FOR LLAMA 3 INSIGHTS ---

    @Column(columnDefinition = "TEXT")
    private String roleSuitability;

    @Column(columnDefinition = "TEXT")
    private String powerVerbs;

    private String technicalReadiness;

    private String estimatedMarketLevel;

    // --- Default Constructor ---
    public ResumeAnalysis() {}

    // --- Getters and Setters ---

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }
    public String getFilename() { return filename; }
    public void setFilename(String filename) { this.filename = filename; }

    public String getJdText() { return jdText; }
    public void setJdText(String jdText) { this.jdText = jdText; }

    public int getAtsScore() { return atsScore; }
    public void setAtsScore(int atsScore) { this.atsScore = atsScore; }

    public String getMissingKeywords() { return missingKeywords; }
    public void setMissingKeywords(String missingKeywords) { this.missingKeywords = missingKeywords; }

    public String getSuggestions() { return suggestions; }
    public void setSuggestions(String suggestions) { this.suggestions = suggestions; }

    // --- New Getters and Setters ---

    public String getRoleSuitability() { return roleSuitability; }
    public void setRoleSuitability(String roleSuitability) { this.roleSuitability = roleSuitability; }

    public String getPowerVerbs() { return powerVerbs; }
    public void setPowerVerbs(String powerVerbs) { this.powerVerbs = powerVerbs; }

    public String getTechnicalReadiness() { return technicalReadiness; }
    public void setTechnicalReadiness(String technicalReadiness) { this.technicalReadiness = technicalReadiness; }

    public String getEstimatedMarketLevel() { return estimatedMarketLevel; }
    public void setEstimatedMarketLevel(String estimatedMarketLevel) { this.estimatedMarketLevel = estimatedMarketLevel; }
}