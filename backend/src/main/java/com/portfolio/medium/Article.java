package com.portfolio.medium;

import java.time.Instant;
import java.util.List;

public record Article(String title, String url, String description, List<String> tags, Instant publishedAt) {}
