package com.portfolio.github;

import static org.junit.jupiter.api.Assertions.assertEquals;

import java.util.List;
import org.junit.jupiter.api.Test;

class GithubServiceTest {
    @Test
    void keepsOnlyTheUsersOwnRepositories() {
        var starred = List.of(repo("Aishuarya/kitchenmate", false), repo("someone/else", false), repo("aishuarya/kibana", true));
        assertEquals(List.of("Aishuarya/kitchenmate"),
            GithubService.ownedBy("aishuarya", starred).stream().map(GithubProject::full_name).toList());
    }

    private static GithubProject repo(String fullName, boolean fork) {
        return new GithubProject(1, fullName, fullName, null, "", null, null, 0, 0, List.of(), null, fork);
    }
}
