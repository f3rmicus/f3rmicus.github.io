---
title: Virtualization and Containerization
description: Virtualization, Linux namespaces, cgroups, filesystems, containers and networking.
date: 2027-01-01
---
![](./assets/cargo.jpg)

These notes cover the concept of virtualization and Type I and II hypervisors. It also covers containerization and the kernel features it relies on, namespace and cgroups. These notes are indended to be used as reference and may not be accurate.

---

## What is Virtualization?

**Virtualization** is the process or abstracting physical resources and creating virtual representations of them to allocate to and run multiple isolated environments. The software responsible for this is called a **hypervisor** (a.k.a **Virtual Machine Monitor (VMM)**), which acts as the "middleman" between the physical hardware and the operating system.

:::example[Virtual Desktop Infrastructure]{collapsible}

Imagine a company with an IT department where each employee requires a virtual desktop to work on (e.g. setting up development environment, testing and QA, etc.). 

Without virtualization, every employee would require a dedicated server to host their desktop. A company with 200 employees would need 200 servers; not only is this expensive, but it's also hard to maintain, scale, and coordinate, and it can rack up power and cooling bills. Moreover, desktops would only use a small percentage of the available physical resources provided by the server, while a significant amount of hardware capacity would remain idle and go to waste.

However, with virtualization, those physical resources can be virtualized and allocated to and shared across multiple virtual desktops running on the same server, significantly reducing the amount of physical infrastructure required to accommodate all the employees. This allows for centralized management, making it easier for IT administrators to update and troubleshoot software; it also provides a scalable and cost-efficient infrastructure.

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

**Containerization** is a form of operating-system-level virtualization that allows application and their dependencies to run in isolated environments called "containers". Think of it as bundling together software code with all the libraries, frameworks, and other dependencies required to run it.

A **container** is a set of 1 or more processes isolated from the rest of the system. Each container has an **application**, **dependencies and libraries** required to run the application, and an **isolated execution environment**.

> *"Hey it's not working!"*...
> *"But it works on my machine??"*

The "lightweight" or portability characteristic of a container comes from their ability to share the host machine's operating system kernel, negating the need for a separate operating system for each container, allowing the application to run the same on any infrastructure.

This also makes it particularly useful in environments where an application might work on one developer's machine but not on another's. Making development and deployment of containerized apps across operating systems much more simple.




with the help of 2 kernel features:

1. **Namespace** (what the container sees)
2. **cgroups** (how much hardware can the container use)




### Linux Namespaces


## References

- Virtualization: [Microsoft Azure: What is Virtualization?](https://azure.microsoft.com/en-in/resources/cloud-computing-dictionary/what-is-virtualization), [Red Hat: What is Virtualization?](https://www.redhat.com/en/topics/virtualization/what-is-virtualization)