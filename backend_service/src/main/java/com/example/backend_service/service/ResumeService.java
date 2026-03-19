package com.example.backend_service.service;

import com.example.backend_service.client.AiClient;
import com.example.backend_service.model.ResumeAnalysis;
import com.example.backend_service.repository.ResumeRepository;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import com.example.backend_service.model.AnalysisResponse;
// @Service
// public class ResumeService {

//     @Autowired
//     private ResumeRepository repository;

//     @Autowired
//     private AiClient aiClient;

//     public ResumeAnalysis uploadAndAnalyze(MultipartFile file, String jd) throws Exception {
//         // 1. Call AI Service
//         String jsonResponse = aiClient.analyzeResume(file, jd);

//         // 2. Map JSON String to Object
//         ObjectMapper mapper = new ObjectMapper();
//         ResumeAnalysis analysis = mapper.readValue(jsonResponse, ResumeAnalysis.class);

//         // 3. Set metadata
//         analysis.setFilename(file.getOriginalFilename());
//         analysis.setJdText(jd);

//         // 4. Save to MySQL via Repository
//         return repository.save(analysis);
//     }
// }
@Service
public class ResumeService {

    @Autowired
    private ResumeRepository repository;

    @Autowired
    private AiClient aiClient;

    public ResumeAnalysis uploadAndAnalyze(MultipartFile file, String jd) throws Exception {
        // 1. Call AI Service (Flask)
        String jsonResponse = aiClient.analyzeResume(file, jd);
        
        // DEBUG: Printing this will show you exactly what Llama 3 sent
        System.out.println("AI RAW DATA: " + jsonResponse);

        // 2. Map JSON String to the DTO (AnalysisResponse)
        // This class has the @JsonProperty tags to handle snake_case
        ObjectMapper mapper = new ObjectMapper();
        mapper.configure(com.fasterxml.jackson.databind.DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES, false);
        AnalysisResponse dto = mapper.readValue(jsonResponse, AnalysisResponse.class);

        // 3. Create the Database Entity and transfer data from DTO
        ResumeAnalysis entity = new ResumeAnalysis();
        
        entity.setAtsScore(dto.getScore());
        entity.setMissingKeywords(dto.getMissingKeywords());
        entity.setSuggestions(dto.getSuggestions());
        
        // Handle the NEW fields
        entity.setRoleSuitability(dto.getRoleSuitability());
        entity.setTechnicalReadiness(dto.getTechnicalReadiness());
        entity.setEstimatedMarketLevel(dto.getEstimatedMarketLevel());

        // Convert List of verbs to a single String for MySQL TEXT column
        if (dto.getPowerVerbsToAdd() != null) {
            entity.setPowerVerbs(String.join(", ", dto.getPowerVerbsToAdd()));
        }

        // 4. Set metadata
        entity.setFilename(file.getOriginalFilename());
        entity.setJdText(jd);

        // 5. Save to MySQL
        return repository.save(entity);
    }
}