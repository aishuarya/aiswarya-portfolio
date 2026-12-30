package com.portfolio.medium;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import org.junit.jupiter.api.Test;

class MediumServiceTest {
    @Test
    void turnsArticleHtmlIntoPlainSentences() {
        assertEquals("Kafka & pods. It works.",
            MediumService.excerpt("<figure>x</figure><p>Kafka &amp; <b>pods</b></p><p>It works.</p>"));
    }

    @Test
    void cutsLongTextAtAWord() {
        String text = MediumService.excerpt("<p>" + "word ".repeat(100) + "</p>");
        assertTrue(text.length() <= 201 && text.endsWith("word…"));
    }
}
