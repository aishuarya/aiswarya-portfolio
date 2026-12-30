package com.portfolio.medium;

import com.portfolio.common.Cached;
import com.portfolio.config.PortfolioProperties;
import com.rometools.rome.feed.synd.SyndCategory;
import com.rometools.rome.feed.synd.SyndEntry;
import com.rometools.rome.io.SyndFeedInput;
import com.rometools.rome.io.XmlReader;
import java.net.URI;
import java.time.Duration;
import java.time.Instant;
import java.util.List;
import java.util.regex.Pattern;
import java.util.stream.Collectors;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;
import org.springframework.web.util.HtmlUtils;

@Service
public class MediumService {
    private static final Pattern PARAGRAPH = Pattern.compile("<p>(.*?)</p>", Pattern.DOTALL);
    private static final int MAX_EXCERPT = 200;

    private final RestClient client;
    private final PortfolioProperties properties;
    private final Cached<Article> articles = new Cached<>(Duration.ofMinutes(15), this::load);

    public MediumService(RestClient client, PortfolioProperties properties) {
        this.client = client;
        this.properties = properties;
    }

    public List<Article> articles() { return articles.get(); }

    private List<Article> load() {
        String username = properties.medium().username();
        if (username == null || username.isBlank()) return List.of();
        try {
            byte[] xml = client.get().uri("https://medium.com/feed/@{username}", username)
                .retrieve().body(byte[].class);
            if (xml == null) return List.of();
            var feed = new SyndFeedInput().build(new XmlReader(new java.io.ByteArrayInputStream(xml)));
            return feed.getEntries().stream().limit(20).map(entry -> new Article(
                entry.getTitle(),
                entry.getLink().split("\\?")[0],
                excerpt(html(entry)),
                entry.getCategories().stream().map(SyndCategory::getName).toList(),
                entry.getPublishedDate() == null ? null : Instant.ofEpochMilli(entry.getPublishedDate().getTime())
            )).toList();
        } catch (Exception exception) {
            throw new IllegalStateException("Unable to retrieve Medium feed", exception);
        }
    }

    /** Medium puts the article in content:encoded, and only some feeds fill in a description. */
    private static String html(SyndEntry entry) {
        if (!entry.getContents().isEmpty()) return entry.getContents().get(0).getValue();
        return entry.getDescription() == null ? "" : entry.getDescription().getValue();
    }

    /** Opening sentences as plain text. Matches excerpt() in frontend/scripts/sync-content.mjs. */
    static String excerpt(String html) {
        String text = PARAGRAPH.matcher(html).results().limit(4)
            .map(match -> HtmlUtils.htmlUnescape(match.group(1).replaceAll("<[^>]+>", "")).replaceAll("[\\s\\u00a0]+", " ").trim())
            .filter(paragraph -> !paragraph.isEmpty())
            .map(paragraph -> paragraph.matches(".*[.!?:…]") ? paragraph : paragraph + ".")
            .collect(Collectors.joining(" "));
        if (text.length() <= MAX_EXCERPT) return text;
        int cut = text.lastIndexOf(' ', MAX_EXCERPT);
        return text.substring(0, cut > 0 ? cut : MAX_EXCERPT).replaceAll("[.,;:]$", "") + "…";
    }
}
