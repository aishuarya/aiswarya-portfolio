package com.portfolio.youtube;

import java.time.Instant;

public record Video(String id, String title, String url, String description, Instant publishedAt) {}
