package com.portfolio.config;

import org.springframework.boot.context.properties.ConfigurationProperties;

@ConfigurationProperties(prefix = "portfolio")
public record PortfolioProperties(Github github, Medium medium, Youtube youtube, Cors cors) {
    public record Github(String username, String token) {}
    public record Medium(String username) {}
    public record Youtube(String channelId) {}
    public record Cors(String allowedOrigins) {}
}
