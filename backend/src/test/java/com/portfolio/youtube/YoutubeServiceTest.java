package com.portfolio.youtube;

import static org.junit.jupiter.api.Assertions.assertEquals;

import java.nio.charset.StandardCharsets;
import java.time.Instant;
import java.util.List;
import org.junit.jupiter.api.Test;

class YoutubeServiceTest {
    @Test
    void readsVideosAndDropsHashtags() {
        String xml = """
            <feed xmlns:yt="http://www.youtube.com/xml/schemas/2015" xmlns:media="http://search.yahoo.com/mrss/" xmlns="http://www.w3.org/2005/Atom">
              <link rel="self" href="http://www.youtube.com/feeds/videos.xml"/>
              <entry>
                <yt:videoId>49Pywr1S4EQ</yt:videoId>
                <title>One tap, several steps</title>
                <link rel="alternate" href="https://www.youtube.com/shorts/49Pywr1S4EQ"/>
                <published>2026-12-29T05:01:32+00:00</published>
                <media:group><media:title>x</media:title><media:description>Would you use 301 or 302? #systemdesign #tech</media:description></media:group>
              </entry>
            </feed>""";
        assertEquals(List.of(new Video("49Pywr1S4EQ", "One tap, several steps", "https://www.youtube.com/shorts/49Pywr1S4EQ",
            "Would you use 301 or 302?", Instant.parse("2026-12-29T05:01:32Z"))),
            YoutubeService.parse(xml.getBytes(StandardCharsets.UTF_8)));
    }
}
