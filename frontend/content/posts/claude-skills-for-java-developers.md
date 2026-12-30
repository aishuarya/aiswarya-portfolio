---
title: Four Claude skills for Java developers
category: Claude skills
date: 2026-12-30
summary: Install my skills for Spring Boot endpoints, Java code review, stack traces and Docker Compose.
tags: [claude, java, spring-boot, docker]
draft: true
---

A skill is a folder of instructions that Claude reads when a task matches it. These four cover jobs that come up often in a Java and Docker project.

## See what each skill does

| Skill | Use it for |
| --- | --- |
| `spring-boot-endpoint` | Adding a REST endpoint with validation, errors and tests |
| `java-code-review` | Reviewing Java changes for real defects |
| `stack-trace-debugging` | Finding the root cause of an error |
| `docker-compose-selfhost` | Packaging an app so others can run it |

## Install them

Copy the folders into Claude Code's personal skills directory:

```bash
git clone https://github.com/aishuarya/claude-dev-skills.git
cd claude-dev-skills
mkdir -p ~/.claude/skills
cp -r skills/* ~/.claude/skills/
```

## Try one

Open a Java project in Claude Code and ask for something the skill covers:

```text
Review the changes on this branch for real defects.
```

The code is on [GitHub](https://github.com/aishuarya/claude-dev-skills) under the MIT license.
