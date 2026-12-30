---
title: Run KitchenMate on your own computer
category: AI apps
date: 2026-12-30
summary: Start the recipe app with Docker, using a hosted model or a free one that runs on your machine.
tags: [ai, docker, ollama, spring-boot]
cover: /project-images/kitchenmate-1.webp
draft: true
---

KitchenMate suggests recipes from a photo of your fridge or a typed list of ingredients. It is open source, and Docker builds everything, so you do not need Java or Node installed.

## Check what you need

- [Git](https://git-scm.com/downloads) and [Docker Desktop](https://www.docker.com/products/docker-desktop/), with Docker running
- Port `3000` free
- An Anthropic or OpenAI API key, **or** [Ollama](https://ollama.com/download) for a free local model

A local model needs roughly 16 GB of memory and 15 GB of free disk.

## Get the code

```bash
git clone https://github.com/aishuarya/kitchenmate.git
cd kitchenmate
cp .env.example .env
```

## Choose a model

For a hosted model, put your key in `.env`:

```env
LLM_PROVIDER=anthropic
LLM_API_KEY=your-key-here
```

Use `openai` as the provider for an OpenAI key.

For a local model, download the two models first:

```bash
ollama pull llama3.1
ollama pull llama3.2-vision
```

Then set the provider in `.env` and leave the key empty:

```env
LLM_PROVIDER=ollama
LLM_API_KEY=
```

On Linux, Ollama also has to accept connections from Docker. The [project README](https://github.com/aishuarya/kitchenmate) covers that step.

## Start it

```bash
docker compose up --build
```

Open `http://localhost:3000`. The first build takes a few minutes. Your saved recipes stay in a Docker volume, so they survive a restart.

![KitchenMate start screen](/project-images/kitchenmate-1.webp)
![KitchenMate suggesting two recipes](/project-images/kitchenmate-2.webp)
![KitchenMate recipes opened](/project-images/kitchenmate-3.webp)

## Fix common problems

| Problem | Fix |
| --- | --- |
| `Cannot connect to the Docker daemon` | Start Docker Desktop and wait until it is running |
| `Request timed out` | Raise `LLM_TIMEOUT_SECONDS` or use a smaller model |
| `port is already allocated` | Set `KITCHENMATE_PORT=3001` in `.env` |

To see what happened, run `docker compose logs -f backend`.
