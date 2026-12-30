package com.portfolio.github;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.time.Instant;
import java.util.List;

public record GithubProject(
    long id,
    String name,
    String full_name,
    String description,
    String html_url,
    String homepage,
    String language,
    int stargazers_count,
    int forks_count,
    List<String> topics,
    Instant updated_at,
    @JsonProperty("fork") boolean fork
) {}
