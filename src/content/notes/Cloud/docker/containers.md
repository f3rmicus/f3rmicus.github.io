---
title: Virtualization and Containerization
description: Virtualization, Linux namespaces, cgroups, filesystems, containers and networking.
date: 2027-01-01
---
![](./assets/cargo.jpg)

These notes cover the concept of virtualization and Type I and II hypervisors. It also covers containerization and the kernel features it relies on, namespace and cgroups. These notes are indended to be used as reference and may not be accurate.

---

## What is Virtualization?

References: [Microsoft Azure: What is Virtualization?](https://azure.microsoft.com/en-in/resources/cloud-computing-dictionary/what-is-virtualization), [Red Hat: What is Virtualization?](https://www.redhat.com/en/topics/virtualization/what-is-virtualization)

**Virtualization** is the process or abstracting physical resources and creating virtual representations of them to allocate to and run multiple isolated environments on. The software responsible for this is called a **hypervisor** (a.k.a **Virtual Machine Monitor (VMM)**), which acts as the "middleman" between the physical hardware and the operating system.

:::example[Virtual Desktop Infrastructure]{collapsible}

Take for example an IT adminstrator responsible for configuring virtual desktops for every employee at a company. To do this they can allocate each server to a virtual desktop. But a compnay with 500 employees would require 500 servers which is expensive to purchase, maintain, scale and difficult to coordinate. Moreover, only a small percentage of resources will be used by the desktop, leaving a significant amount of hardware capacity to waste.

With virtualization, the physical resources can be virtualized and distributed amongst multiple virtual desktops running on the same server, this reducing the amount of infrastructure required to accommodate the employees, saving up on consts. Furthermore, this allows for centralized management and scalable infrastructure.

This is called [Virtual Desktop Infrastructure (VDI)](https://azure.microsoft.com/en-in/resources/cloud-computing-dictionary/what-is-virtual-desktop-infrastructure-vdi).

:::

### Type 1 and 2 Hypervisors

![](./assets/hypervisor.png)

A hypervisor can sit on top of an operating system (like a laptop) or be installed directly onto hardware (like a server). The physical hardware, when used as a hypervisor, is called the **host**, while the many VMs that use its resources are **guests**.

A hypervisor which runs directly on physical hardware is called a **Type 1 (bare-metal) hypervisor**. It takes the place of a host operating system, and VM resources are scheduled directly onto the hardware by the hypervisor. This is the most common type in enterprise datacenters or other server-based environments. Examples of Type 1 hypervisors:

- VMWare ESXi
- Microsoft Hyper-V
- Xen
- Kernel Virtual Machine (KVM)

**Type 2 (hosted) hypervisors** runs as an application on top of an existing operating system. Resources are abstracted against the host operating system, which is executed against the hardware. This is better for individuals who want to run multiple operating systems on a personal computer. Think, running Kali Linux and Windows on VMWare Workstation. Examples of Type 2 hypervisors:

- Oracle VirtualBox
- VMWare Workstation Pro

---

## Containerization

Reference: [Docker Containers](https://docs.docker.com/learn/content/what-is-a-container/?path=get-started-with-docker-containers)

**Containerization** is a form of OS-level virtualization which packages an application with its libraries, frameworks, dependencies and other necessary user-space components into an isolated environment called a **container**. Unlike virtual machines, containers aren't completely isolated because they share the host operating system's kernel with other containers.

:::note[What is a Container?]

A **container** is an ordinary process on your computer that runs in isolation. It gets it own filesystem and it's own isolated view of the system.  Because everything the app needs is inside, a container doesn't depend on what's installed on your machine.

This is different from a traditional virtual machine. VMs isolate software by "pretending" to be a whole computer running on top of a hypervisor. They boot their own OS, including its own kernel. A container on the other hand is a process, just like other containers, they share the machine's kernel, which is why it's more lightweight.

![](./assets/diff.png)

:::

The main reason for containerization is to provide a consistent runtime environment across different systems. An application might work perfectly on one machine but fail on another because of dependency, configuration or software version conflicts. Containers help eliminate these inconsistencies by packaging an application's environment alongside it. As long as the target system has a compatible container runtime, OS and CPU architecture, the application can run consistently. 

### Container Isolation

Container isolation is primarily achieved through two Linux kernel mechanisms: **namespaces and cgroups**.

**Namespaces** control what a process inside a container can see and interact with by providing isolated views of system resources. These include process IDs, network interfaces, filesystem mount points, hostnames and user IDs.

:::example[Cake analogy]{collapsible closed}

Imagine you have a giant cheesecake (the Linux host), and you want to serve it to multiple people (containers). So you divide the cake into slices, and each person gets their own slice. Each person can now only see and interact with (eat) their own slice, even though they're all sharing the same cake.

Just like the cake analogy, each container gets its own isolated view of certain system resources through Linux namespaces. These include process IDs (PID), network interfaces, filesystem mount points, hostnames and user IDs.

Essentially, namespaces are Linux kernel mechanisms that isolate what processes can see and interact with, allowing containers to operate independently while sharing the same underlying host kernel.

:::

**Cgroups (control groups)** account for and control how much of certain system resources a group of processes can consume. These include CPU time, memory, disk I/O and the number of processes.

Together, these mechanisms allow containers to operate independently while sharing the same underlying host kernel. Additional security mechanisms provide further isolation and protection.

### Containers and microservices

Containers are commonly used to package and deploy **microservices**. A microservice is a small, independently deployable component of an application that performs a specific business function.

Multiple containerized microservices can be coordinated, deployed, scaled and managed using container orchestration platforms such as **Kubernetes** and **Red Hat OpenShift**.

**Docker** is a platform that provides tools to build, distribute and run containers. It simplifies the process of packaging applications into container images and managing their execution as containers. Check out my course notes on [docker](./course_notes)

## Container Images

Reference: [Docker: What is a container?](https://docs.docker.com/learn/content/what-is-a-container/?path=get-started-with-docker-containers)

We build containers from immutable, packaged templates called a **container image**. This contains everything an application needs to run, such as:

- Application source code
- Required libraries and dependencies
- Runtime environment (Python, Node.js, Golang, etc.)
- Filesystem structure
- Configuration and metadata
- Instructions defining how an application should start

Think of images as blueprints, and a container as an instance created from that blueprint. We can build images with a set of instructions (a.k.a recipe), these are specified in our `Dockerfile`. For example:

```dockerfile
FROM python:3.13-slim

WORKDIR /app

COPY requirements.txt .

RUN pip install --no-cache-dir -r requirements.txt

COPY app.py .

CMD ["python", "app.py"]
```

Then to build the image we run:

```bash
docker build -t python-app .
```

### Image Layers and Build Cache

Reference: [Docker: How image layers and the build cache work](https://docs.docker.com/learn/content/how-image-layers-and-the-build-cache-work/)

Another property of container images is that they are made up of immutable layers. Each layer represents a set of file changes (e.g. Layer 3: Delete info.txt, add license, modify README.md). *But what does this mean?*

Think of an image as a **stack of filesystem diffs**, a bit like git commits. Each layer records only what changed from the one below: files added, modified, or deleted, just as a git commit represent changes from the last commit.

When we build an image a **union filesystem** (such as OverlayFS on Linux) merges these layers together, so the container sees one normal directory tree.

:::important

The layers aren't literally "merged" by the union filesystem. They remain separated on the physical disk. Instead the union filesystem presents (gives the illusion) those separate layers as a unified filesystem view, which the container/process sees.

:::

An important characteristic of image layers are that they're **immutable**, which means they cannot be changed. *So what happens when a container writes when you modify a layer?* 

When a container is starts (`docker run`), it uses the image layers as they are and adds an empty thin **writable layer** on top of the existing ones. Anything the running app writes, such as new data in its database, goes into the writable layer not into the image. This is orchestrated by OverlayFS and is called **Copy-on-Write (CoW)**.

*What if a file is deleted?* Because a layer is read-only, it's simply marked deleted with a **whiteout** marker. This hides it from the container, giving the "illusion" that it's deleted. However a file that's created in the writable layer, when deleted, is actually deleted.

:::note

Container images are stored in the physical disk but are immutable. When a file is copied over into the writable layer it's stored in a new location on the disk. Where this location is depends on the OS you're running, on Linux this location is `var/lib/docker` or `/var/lib/containerd`, this is why it doesn't disappear even after a container is stopped (`docker stop`). However they're deleted when a container is deleted (`docker rm`), to prevent this, **volumes** are used.

:::

An important concept to remember is that **images are shared**. A new container isn't a copy of the image it's created from but rather shares its layer with other containers made from the same image. Instead, the writable layer belongs to the container. Deleting the container, and all the data along with the writable layer is deleted. To keep data, you store it outside a container with **volumes and bind mounts**.

## Container Registry

---
## Random Notes

Docker commands

| Commands                                   | Description                                       |
| ------------------------------------------ | ------------------------------------------------- |
| **Building** an image.                     | `docker build`                                    |
| **Creating** a container.                  | `docker create`                                   |
| **Starting** an existing container.        | `docker start`                                    |
| **Creating** and **starting** a container. | `docker run`                                      |
| **Stopping** a container.                  | `docker stop`                                     |
| **Deleting** a container.                  | `docker rm`                                       |
| Giving an image a **tag**.                 | `docker built -t <tag name> .`                    |
| Giving a container a name                  | `docker run --name <container name> <image name>` |


