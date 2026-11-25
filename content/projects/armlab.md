---
title: ArmLab, vision-guided pick and place
summary: A 6-DOF arm that finds blocks with an overhead RGB-D camera and picks them up. Calibration, perception, and kinematics written from scratch.
result: 1.8 mm FK error
where: ROB 550, University of Michigan
when: Fall 2026
role: Team of four
stack: [Python, OpenCV, AprilTags, Intel RealSense, UFactory Lite6]
tags: [Perception & Estimation, Learning & Control]
links: []
order: 7
glyph: 6DOF
---

<!-- TODO(Pranav): say which parts were yours (e.g. "I wrote the PoE kinematics and the depth-correction step"). Recruiters will ask. -->

## The problem

Pick up a block when all you have is one overhead camera and a click on the screen. Single-camera manipulation is unforgiving: an error in camera calibration turns into an error in the grasp, and errors compound through the whole pipeline.

![The arm picking a block](pick)

## What we built

- **Camera-to-robot calibration:** extrinsics from Perspective-n-Point on four AprilTags at known positions, and a homography to a top-down view so every pixel covers the same distance on the board.
- **Depth correction:** the camera looks at the board at an angle, so we fit a plane to the table in *inverse* depth (1/Z is exactly affine in pixel coordinates for a plane), and subtract a second fitted plane to remove the camera's depth bias.
- **Block detection:** height segmentation plus shape checks (rectangularity, top-face extraction, side-length bounds) to find blocks, size them, and estimate their yaw, including blocks stacked on other blocks.
- **Kinematics, twice:** forward kinematics with both Denavit-Hartenberg and product of exponentials, cross-checked against the vendor model on 300 random configurations, plus a closed-form inverse kinematics solver. A state machine sequences the whole task.

## Results

- Forward kinematics matched the vendor model to within **1.8 mm** on average. Two independent IK solvers agreed to within 10⁻⁴ mm.
- Block centres were within **5.6 mm** on average, and 19 of 22 yaw estimates were within 5°.
- Error analysis showed that **perception error was about three times kinematic error**, so improving camera calibration and depth estimation was the right place to spend effort.
