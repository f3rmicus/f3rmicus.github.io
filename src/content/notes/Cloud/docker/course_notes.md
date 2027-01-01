---
title: "Course Notes"
description: "Course notes from Udemy"
date: 2026-12-31
---

![](./assets/docker.svg)

:::tip[Installing Docker on Fedora 43+]{collapsible closed}

1. Remove existing packages which might cause conflicts.

```bash
sudo dnf remove docker \
                  docker-client \
                  docker-client-latest \
                  docker-common \
                  docker-latest \
                  docker-latest-logrotate \
                  docker-logrotate \
                  docker-selinux \
                  docker-engine-selinux \
                  docker-engine
```

2. Set up Docker repository

```bash
sudo dnf config-manager addrepo --from-repofile https://download.docker.com/linux/fedora/docker-ce.repo
```

3. Install Docker packages

```bash
sudo dnf install docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
```

4. Start Docker engine

```bash
sudo systemctl enable --now docker
```
:::

## What is Docker?

## What's a Container?