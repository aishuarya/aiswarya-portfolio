package com.portfolio.github;

import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class GithubController {
    private final GithubService service;
    public GithubController(GithubService service) { this.service = service; }

    @GetMapping("/api/projects")
    public List<GithubProject> projects() {
        return service.projects();
    }
}
