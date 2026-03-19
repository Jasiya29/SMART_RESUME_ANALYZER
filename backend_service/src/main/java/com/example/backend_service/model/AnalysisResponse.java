package com.example.backend_service.model;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.List;

public class AnalysisResponse {

    @JsonProperty("atsScore")
    private int score;

    @JsonProperty("missingKeywords")
    private String missingKeywords; // Changed to String

    @JsonProperty("suggestions")
    private String suggestions; // Changed to String

    @JsonProperty("role_suitability")
    private String roleSuitability;

    @JsonProperty("power_verbs_to_add")
    private List<String> powerVerbsToAdd;

    @JsonProperty("technical_readiness")
    private String technicalReadiness;

    @JsonProperty("estimated_market_level")
    private String estimatedMarketLevel;

    public AnalysisResponse() {}

    // --- GETTERS AND SETTERS ---
    public int getScore() { return score; }
    public void setScore(int score) { this.score = score; }

    public String getMissingKeywords() { return missingKeywords; }
    public void setMissingKeywords(String missingKeywords) { this.missingKeywords = missingKeywords; }

    public String getSuggestions() { return suggestions; }
    public void setSuggestions(String suggestions) { this.suggestions = suggestions; }

    public String getRoleSuitability() { return roleSuitability; }
    public void setRoleSuitability(String roleSuitability) { this.roleSuitability = roleSuitability; }

    public List<String> getPowerVerbsToAdd() { return powerVerbsToAdd; }
    public void setPowerVerbsToAdd(List<String> powerVerbsToAdd) { this.powerVerbsToAdd = powerVerbsToAdd; }

    public String getTechnicalReadiness() { return technicalReadiness; }
    public void setTechnicalReadiness(String technicalReadiness) { this.technicalReadiness = technicalReadiness; }

    public String getEstimatedMarketLevel() { return estimatedMarketLevel; }
    public void setEstimatedMarketLevel(String estimatedMarketLevel) { this.estimatedMarketLevel = estimatedMarketLevel; }
}