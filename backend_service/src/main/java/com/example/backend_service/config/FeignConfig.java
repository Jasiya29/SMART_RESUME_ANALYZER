package com.example.backend_service.config;

import feign.Request;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.concurrent.TimeUnit;

@Configuration
public class FeignConfig {

    /**
     * Configures the connection and read timeouts.
     * Connection: 30 Seconds
     * Read (AI Processing): 20 Minutes
     */
    @Bean
    public Request.Options options() {
        return new Request.Options(
            30, TimeUnit.SECONDS, 
            20, TimeUnit.MINUTES, 
            true
        );
    }
}