---
title: Teaching a quadruped to walk blind
summary: A DreamWaQ locomotion policy that infers the terrain from its own joint history. Trained in Isaac Gym, deployed on a real 12-DoF quadruped.
result: sim → real
where: RBCCPS, IISc Bangalore
when: May to Jul 2024
role: Implemented the training pipeline and deployed the policy on hardware
advisor: Prof. Shishir Kolathaya
stack: [Python, PyTorch, Isaac Gym, legged_gym, rsl_rl (PPO), ROS2]
tags: [Learning & Control, Simulation]
links:
  - { label: Code, href: "https://github.com/gpranav162/dreamwaq-quadruped-rl" }
  - { label: DreamWaQ paper, href: "https://arxiv.org/abs/2301.10602" }
featured: 1
order: 1
glyph: RL
---

<!-- TODO(Pranav): confirm the robot. The deploy code in the repo is go1_gym_deploy (Unitree Go1 over LCM), while the resume says "custom 12-DoF quadruped via ROS2". Name the robot here if you can. -->

## The problem

A quadruped without cameras or LiDAR can't see the ground. All it knows is how its own joints and body have moved over the last fraction of a second. That turns out to be a lot: a slipping foot, a step that lands early, or a body that pitches forward all carry information about the terrain. The question is whether a policy can learn to read those cues quickly enough to change its gait mid-stride.

![The policy walking on rough ground](hardware-walk)

## What I built

I implemented **DreamWaQ** (Nahrendra et al., ICRA 2023) end to end: training in simulation, then deployment on the robot.

- **Asymmetric actor-critic, trained with PPO.** During training the critic gets privileged information (true body velocity, terrain heights, friction). The actor only gets what the real robot will have: proprioception.
- **Context estimator (CENet), a β-VAE.** It reads a short history of proprioceptive observations and encodes it into two things: an explicit estimate of body linear velocity, and a latent vector that summarises "what the ground feels like". The policy conditions on both. The β term keeps that latent smooth, so nearby terrains map to nearby codes.
- **Thousands of robots in parallel** in Isaac Gym (legged_gym + rsl_rl), with a terrain curriculum that moves from flat ground to slopes, steps, and rough patches as the policy improves, and with randomised friction, payload, and pushes so it doesn't overfit to one simulator.
- **Deployment:** the trained actor and estimator run onboard with the control stack, communicating through ROS2.

![Training curriculum in Isaac Gym](sim-training)

## Results

The policy transferred from simulation to the real robot and walked continuously over unstructured outdoor terrain using proprioception alone.

<!-- TODO(Pranav): add 1-2 specifics: terrains tested (grass, gravel, slope, steps?), command velocities, how long it walked without a fall, anything that failed first. -->

## What I'd do differently

- Log real-robot state at a high rate from day one. Most of sim-to-real debugging is comparing logs side by side, so it pays to have them early.
- Spend more time on actuator modelling (latency, torque limits) and less on reward tuning. The sim-to-real gap is usually in the motors, not the reward.
