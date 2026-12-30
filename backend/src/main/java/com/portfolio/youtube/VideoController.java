package com.portfolio.youtube;

import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class VideoController {
    private final YoutubeService service;
    public VideoController(YoutubeService service) { this.service = service; }

    @GetMapping("/api/videos")
    public List<Video> videos() { return service.videos(); }
}
