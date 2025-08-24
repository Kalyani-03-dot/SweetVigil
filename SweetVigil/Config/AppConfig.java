package com.SweetVigil.Config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.security.MessageDigest;
import java.security.NoSuchAlgorithmException;

@Configuration
public class AppConfig {

    @Bean
    public MessageDigest passwordHasher() throws NoSuchAlgorithmException {
        // Using SHA-256 for hashing passwords manually
        return MessageDigest.getInstance("SHA-256");
    }
}
