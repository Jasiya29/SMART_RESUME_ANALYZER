package com.example.backend_service.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.multipart.MultipartFile;

// Updated URL to include /api/v1
@FeignClient(name = "aiClient", url = "http://localhost:5001/api/v1") 
public interface AiClient {

    @PostMapping(value = "/analyze", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    String analyzeResume(
        @RequestPart("file") MultipartFile file, 
        @RequestPart("jd") String jd
    );
}