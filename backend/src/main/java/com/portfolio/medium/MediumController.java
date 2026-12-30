package com.portfolio.medium;

import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class MediumController {
    private final MediumService service;
    public MediumController(MediumService service) { this.service = service; }

    @GetMapping("/api/articles")
    public List<Article> articles() { return service.articles(); }
}
