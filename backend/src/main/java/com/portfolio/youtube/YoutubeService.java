package com.portfolio.youtube;

import com.portfolio.common.Cached;
import com.portfolio.config.PortfolioProperties;
import java.io.ByteArrayInputStream;
import java.time.Duration;
import java.time.OffsetDateTime;
import java.util.ArrayList;
import java.util.List;
import javax.xml.parsers.DocumentBuilderFactory;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;
import org.w3c.dom.Element;

/** The channel's newest videos from YouTube's public feed. It needs no API key and holds the latest 15. */
@Service
public class YoutubeService {
    private static final String YT = "http://www.youtube.com/xml/schemas/2015";
    private static final String MEDIA = "http://search.yahoo.com/mrss/";
    private static final String ATOM = "http://www.w3.org/2005/Atom";

    private final Cached<Video> videos;

    public YoutubeService(RestClient client, PortfolioProperties properties) {
        String channelId = properties.youtube().channelId();
        this.videos = new Cached<>(Duration.ofMinutes(15), () -> {
            if (channelId == null || channelId.isBlank()) return List.of();
            return parse(client.get().uri("https://www.youtube.com/feeds/videos.xml?channel_id={id}", channelId)
                .retrieve().body(byte[].class));
        });
    }

    public List<Video> videos() { return videos.get(); }

    static List<Video> parse(byte[] xml) {
        try {
            var factory = DocumentBuilderFactory.newInstance();
            factory.setNamespaceAware(true);
            factory.setFeature("http://apache.org/xml/features/disallow-doctype-decl", true);
            var entries = factory.newDocumentBuilder().parse(new ByteArrayInputStream(xml)).getElementsByTagNameNS(ATOM, "entry");
            List<Video> videos = new ArrayList<>();
            for (int i = 0; i < entries.getLength(); i++) {
                Element entry = (Element) entries.item(i);
                videos.add(new Video(
                    text(entry, YT, "videoId"),
                    text(entry, ATOM, "title"),
                    ((Element) entry.getElementsByTagNameNS(ATOM, "link").item(0)).getAttribute("href"),
                    text(entry, MEDIA, "description").replaceAll("#[^\\s#]+", "").replaceAll("\\s+", " ").trim(),
                    OffsetDateTime.parse(text(entry, ATOM, "published")).toInstant()));
            }
            return videos;
        } catch (Exception exception) {
            throw new IllegalStateException("Unable to read the YouTube feed", exception);
        }
    }

    private static String text(Element parent, String namespace, String name) {
        var nodes = parent.getElementsByTagNameNS(namespace, name);
        return nodes.getLength() == 0 ? "" : nodes.item(0).getTextContent().trim();
    }
}
