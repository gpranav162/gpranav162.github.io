---
title: opensim2mujoco
summary: Attach a prosthesis CAD model to a human musculoskeletal model and get one simulation-ready MuJoCo file out.
result: Neurobionics Lab · U-M
where: Neurobionics Lab, University of Michigan (remote)
when: May to Oct 2025
role: Designed and built the package, restructured the Open-Source Leg CAD, and wrote a signal-generator module
advisor: Prof. Elliott Rouse
stack: [Python, OpenSim API, MyoConverter, MuJoCo (MJCF), Onshape, onshape-robotics-toolkit, Python AST]
tags: [Simulation]
links:
  - { label: Open-Source Leg, href: "https://opensourceleg.org" }
featured: 4
order: 4
glyph: MJCF
---

<!-- TODO(Pranav): your internship report lists steps 1-4 below as "Our plan". Make sure each step reads as done; if some were still in progress when you left, say so. -->

## The problem

Prosthetics researchers want to simulate a **person wearing the device**, not just the device. The human model lives in OpenSim, the prosthesis lives in Onshape CAD, and MuJoCo wants a single model file. Doing that merge by hand means editing XML frames, masses, and joint axes until the simulation stops exploding. It also has to be redone for every new subject or every new device revision.

The code is an internal lab tool and isn't public, so this page describes the design.

![Human model with the Open-Source Leg attached, in MuJoCo](combined-model)

## What I built

**opensim2mujoco**, a Python package that runs the whole pipeline:

1. **Scale** a generic OpenSim musculoskeletal model to a subject's measurements with the OpenSim Python API.
2. **Model the amputation:** remove the residual-limb segments and the muscles that no longer have an insertion.
3. **Attach the device:** pull the prosthesis assembly from Onshape with `onshape-robotics-toolkit`, then model the socket connection at the attachment frame.
4. **Export** the combined system to MuJoCo through MyoConverter, so the human and the device come out in one MJCF.

**CAD restructuring.** The Open-Source Leg's Onshape model was one flat assembly, which produced a deeply nested robot description when exported. I reorganised it into hierarchical subassemblies, which **cut the depth of the generated URDF/MJCF tree by about 70%**. That made the export easier to inspect and made it reusable as a module in the pipeline above.

![Generated MJCF tree before and after the restructure](tree-depth)

**Signal generators.** For hardware testing, I wrote a generators module for the `opensourceleg` SDK: step, sine, ramp, square, sawtooth, triangle, exponential, replay of recorded data, and a **custom generator that takes a math expression** such as `0.3*sin(2*pi*1.5*t)`. The expression is parsed with Python's `ast` against a whitelist of operators and functions, so there's no `eval` and nothing unexpected can run on a robot driving real motors. I also rewrote the actuator module's documentation to match its updated API.

## What I'd do differently

- Add a regression test that simulates a standing pose for each new device revision, so a CAD change that breaks the model is caught immediately.
- Model the socket as a compliant interface instead of a rigid weld. The interaction forces there are the interesting part.
