---
title: Five drones, one plan
summary: Leader-follower formation flight with an EKF on every drone and a handshake protocol so nobody moves before everyone is ready.
result: Top 5 · Robofest 4.0
where: RMI, NIT Trichy · Robofest 4.0 Gujarat
when: Feb 2024 to Mar 2025
role: Swarm algorithm, EKF localisation, and the ESP-NOW synchronisation protocol
stack: [ROS2, Gazebo, PX4 SITL, ArduPilot, MAVLink, ESP32-S3, ESP-NOW, EKF]
tags: [Aerial, Perception & Estimation, Embedded & Hardware]
links: []
featured: 3
order: 3
glyph: 5×
---

<!-- TODO(Pranav): team size and what exactly was yours vs. teammates'. Add a code link if any of it is public. -->

## The problem

Formation flight is easy in simulation, because every drone knows every other drone's exact state instantly. Real life adds GPS that wanders by metres, radio packets that go missing, and the risk that one drone starts a manoeuvre before the others are ready. That last one is how you learn why separation distances exist.

We built a five-quadcopter swarm for the national Robofest 4.0 competition, where we placed in the top 5 of 115+ teams.

![Five drones in formation](formation)

## What I built

- **Hardware:** F330 frames with 2212 920 kV motors and 3S 3300 mAh packs. Each drone has a flight controller (Pixhawk 2.4.8 or SpeedyBee F405) and an **ESP32-S3 companion**, which talks to it over MAVLink and handles localisation and drone-to-drone links. The lead drone also carries a Raspberry Pi 4 to coordinate tasks.
- **Localisation: EKF fusing IMU and GPS** on every drone. It reached **under 1 m position error**, which we validated first on a differential-drive ground robot before trusting it in the air.
- **Leader-follower control:** followers track an offset from the leader's estimated pose, sharing positions in real time.
- **A synchronisation barrier over ESP-NOW:** every drone broadcasts its mission state, and nobody moves to the next state until all five have confirmed the same one. It's a small distributed handshake, and it's the difference between a formation and five independent drones.
- **Simulation first:** the full mission ran in ROS2, Gazebo, and PX4 SITL before any propellers spun.

![The same mission in Gazebo](simulation)

## Results

- Swarm behaviour validated in simulation, then in physical flight tests of the five-drone fleet.
- EKF localisation under 1 m error.
- Top 5 of 115+ teams nationally, advancing through the ideation and proof-of-concept stages.

## What I'd do differently

- Use RTK GPS or UWB anchors for relative positioning. A 1 m absolute error is fine for a field, but tight formations need centimetre-level relative position.
- Add timeouts and a degraded mode to the barrier, so one drone dropping out doesn't freeze the whole swarm.
