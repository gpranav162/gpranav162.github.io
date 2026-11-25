---
title: Five ways to do LiDAR odometry on a budget
summary: Calibrated a rotating single-beam LiDAR and benchmarked five scan-matching odometry methods on it. Became my first paper.
result: Springer LNICST
where: Autonomous Vehicles Lab, IIT Madras
when: May to Jul 2025
role: First author. Calibration pipeline, all five algorithms, experiments, and analysis
advisor: Prof. P.V. Manivannan
stack: [Python, NumPy, SciPy, KD-trees, Arduino]
tags: [Perception & Estimation]
links:
  - { label: Preprint (PDF), href: "/papers/lidar-odometry-preprint.pdf" }
featured: 2
order: 2
glyph: ICP
---

## The problem

Commercial 2D LiDARs are accurate, and they're expensive. The lab had a cheaper alternative: a **Garmin LiDAR-Lite v3HP**, a single-point rangefinder, spun on a servo-driven platform with a 600 CPR encoder and a Hall-effect sensor. It produces a full scan about 10 times a second, but every mechanical imperfection shows up in the point cloud.

So there were two questions. First, how do you turn that stream of raw (distance, encoder count) pairs into a clean scan? Second, once you have scans, which odometry algorithm should you trust on hardware like this, and what does each one cost in runtime?

![The rotating LiDAR rig](rig)

## What I built

**Calibration pipeline.** The Hall sensor fires once per revolution, so it gives a zero-angle reference that doesn't drift. I segment the stream into full revolutions at each Hall transition, map encoder counts within that revolution linearly onto 0 to 2π, project into Cartesian coordinates, and apply the mounting offset. Because the reference resets every turn, angular error can't build up from one scan to the next. This builds on the calibration method of R. Rajesh and Prof. Manivannan, who designed the rig.

![Ten consecutive calibrated scans](scans)

**Five scan matchers in one evaluation harness**, chosen so that each represents one of the main families of 2D scan matching:

| Method | How it aligns two scans |
|---|---|
| ICP | Nearest-neighbour point pairs (KD-tree), closed-form SVD for the transform, repeat |
| Multi-feature ICP | Classifies points by curvature and extracts tangent vectors at edges and corners. ICP solves for translation, while an SVD over matched tangent pairs solves for rotation |
| NDT | Models the reference scan as a grid of Gaussians, then maximises the likelihood of the new scan by gradient ascent |
| Line features | Extracts walls by split-and-merge, then solves for the pose with point-to-line distances (Powell's method) |
| Grid branch-and-bound | Multi-resolution occupancy grids, searched coarse to fine. Pruning keeps the exhaustive search tractable |

Every method started from the same pose and used only range data, with no wheel odometry. I compared them against a ground-truth path measured to millimetre accuracy on the lab floor, over straight lines, 90° turns, and full loops.

## Results

Rectangular-loop trajectory:

| Method | Translation RMSE | Rotation RMSE | Time / scan |
|---|---|---|---|
| ICP | 0.12 m | 1.8° | ~30 ms |
| Multi-feature ICP | 0.09 m | 1.0° | ~60 ms |
| NDT | 0.08 m | 1.1° | ~80 ms |
| Line features | 0.10 m | 1.3° | ~150 ms |
| Grid branch-and-bound | **0.07 m** | **0.9°** | ~200 ms |

![Estimated trajectories of all five methods against ground truth](trajectories)

- **Feature-based ICP fixes plain ICP's main weakness.** Compared with standard ICP, it cut translational error by 25% and rotational error by 44%, and halved convergence failures (17 → 8 per 100 runs). Most of the gain comes from estimating yaw from the tangent pairs.
- **The most accurate method is the slowest.** Grid search was best on accuracy but too slow for 10 Hz odometry. It's better suited to periodic relocalisation inside a SLAM back end.
- **For this hardware, NDT and multi-feature ICP are the practical picks:** 0.08 to 0.09 m RMSE at moderate cost.

## What I'd do differently

- **De-skew the scans with an IMU.** A single beam takes 100 ms to sweep a full scan, so fast turns smear it.
- **Port the hot loops to C++.** Everything ran in Python on a laptop i5, and NDT and grid search need to get under 100 ms to run in real time.
- **Run a parameter-sensitivity study.** The NDT cell size and the grid resolution move the results more than the choice of algorithm does.
