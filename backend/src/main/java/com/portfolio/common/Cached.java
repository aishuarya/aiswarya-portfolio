package com.portfolio.common;

import java.time.Duration;
import java.time.Instant;
import java.util.List;
import java.util.function.Supplier;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/**
 * Keeps the last list from another service for a while, so visitors do not each trigger a request.
 * If the service fails, visitors keep getting the last good list.
 */
public class Cached<T> {
    private static final Logger log = LoggerFactory.getLogger(Cached.class);
    private static final Duration RETRY = Duration.ofMinutes(1);

    private final Duration keep;
    private final Supplier<List<T>> source;
    private List<T> value = List.of();
    private Instant refreshAt = Instant.MIN;

    public Cached(Duration keep, Supplier<List<T>> source) {
        this.keep = keep;
        this.source = source;
    }

    public synchronized List<T> get() {
        if (Instant.now().isBefore(refreshAt)) return value;
        try {
            value = source.get();
            refreshAt = Instant.now().plus(keep);
        } catch (RuntimeException exception) {
            log.warn("Keeping the last saved list: {}", exception.toString());
            refreshAt = Instant.now().plus(RETRY);
        }
        return value;
    }
}
