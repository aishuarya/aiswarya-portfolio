package com.portfolio.common;

import static org.junit.jupiter.api.Assertions.assertEquals;

import java.time.Duration;
import java.util.List;
import java.util.concurrent.atomic.AtomicInteger;
import org.junit.jupiter.api.Test;

class CachedTest {
    @Test
    void asksTheSourceOnceWhileTheListIsFresh() {
        var calls = new AtomicInteger();
        var cached = new Cached<>(Duration.ofMinutes(1), () -> List.of(calls.incrementAndGet()));
        cached.get();
        assertEquals(List.of(1), cached.get());
    }

    @Test
    void keepsTheLastListWhenTheSourceFails() {
        var calls = new AtomicInteger();
        var cached = new Cached<String>(Duration.ZERO, () -> {
            if (calls.incrementAndGet() > 1) throw new IllegalStateException("down");
            return List.of("saved");
        });
        cached.get();
        assertEquals(List.of("saved"), cached.get());
    }
}
