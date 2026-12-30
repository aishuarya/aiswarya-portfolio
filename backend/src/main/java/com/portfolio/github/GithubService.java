package com.portfolio.github;

import com.portfolio.common.Cached;
import com.portfolio.config.PortfolioProperties;
import java.time.Duration;
import java.util.List;
import java.util.Locale;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.http.HttpHeaders;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

@Service
public class GithubService {
    private final RestClient client;
    private final PortfolioProperties properties;
    private final Cached<GithubProject> projects = new Cached<>(Duration.ofMinutes(15), this::load);

    public GithubService(RestClient client, PortfolioProperties properties) {
        this.client = client;
        this.properties = properties;
    }

    public List<GithubProject> projects() { return projects.get(); }

    private List<GithubProject> load() {
        String username = properties.github().username();
        if (username == null || username.isBlank() || username.equals("your-github-username")) {
            return List.of();
        }
        // Star or unstar your own repositories on GitHub to choose which ones the site shows.
        List<GithubProject> starred = client.get()
            .uri("https://api.github.com/users/{username}/starred?per_page=100", username)
            .headers(headers -> {
                headers.set(HttpHeaders.ACCEPT, "application/vnd.github+json");
                headers.set("X-GitHub-Api-Version", "2022-11-28");
                if (properties.github().token() != null && !properties.github().token().isBlank()) {
                    headers.setBearerAuth(properties.github().token());
                }
            })
            .retrieve()
            .body(new ParameterizedTypeReference<List<GithubProject>>() {});
        return starred == null ? List.of() : ownedBy(username, starred);
    }

    /** Leaves out forks and repositories that belong to other people. */
    static List<GithubProject> ownedBy(String username, List<GithubProject> projects) {
        String prefix = username.toLowerCase(Locale.ROOT) + "/";
        return projects.stream()
            .filter(project -> !project.fork() && project.full_name().toLowerCase(Locale.ROOT).startsWith(prefix))
            .toList();
    }
}
