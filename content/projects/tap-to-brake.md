---
title: Tap-to-brake wheelchair wearable
summary: A wrist-worn interface that brakes a power-assist wheelchair on a double tap and idles at about 15 µA. It came with an adaptive PID controller for the drive.
result: ~15 µA idle
where: Thryv Mobility, Chennai
when: Sep 2023 to Jan 2024
role: Firmware, register-level IMU driver, power optimisation, BLE stack, and the adaptive PID controller
stack: [C++, ESP32-C3, ICM-42688-P, BLE GATT, ESP-NOW, EasyEDA, MATLAB, Simulink]
tags: [Embedded & Hardware, Learning & Control]
links:
  - { label: Code, href: "https://github.com/gpranav162/wearable-gesture-interface" }
order: 5
glyph: µA
---

<!-- TODO(Pranav): the Mk.3 schematic's title block lists "Adithya V". If the PCB was a joint effort, change "designed" to "co-designed" below; if it was yours, ignore this. -->

## The problem

Power-assist wheelchair users need a way to brake that doesn't mean reaching for a joystick. The idea was a watch-style wearable: tap your wrist twice and the chair stops. A wearable like that only works if it is reliable, responds quickly, and doesn't need charging every day.

![The Mk.3 wearable](wearable)

## What I built

**Hardware.** I worked on the Mk.3 board: a custom 2-layer PCB with an ESP32-C3 Mini, an ICM-42688-P IMU, TP4056 Li-ion charging, a 3.3 V LDO, USB-C with ESD protection, and a coin vibration motor for haptic confirmation.

**Firmware.** I wrote the IMU driver from scratch, configuring registers directly so that **tap detection runs on the IMU's own APEX motion engine**. The ESP32 stays in deep sleep until the IMU raises an interrupt on a double tap. That design choice is what brings the **quiescent current down to about 15 µA**.

- Tap timing (`TAP_TMAX`, `TAP_TMIN`, `TAP_TAVG`) and thresholds (`TAP_MIN_JERK_THR`, `TAP_MAX_PEAK_TOL`) are set at register level. A calibration mode cycles through threshold presets with a button press, so I could tune sensitivity without reflashing.
- **ESP-NOW vs. BLE:** the first version used ESP-NOW, with latency under 10 ms, but it was too power-hungry when idle. I moved to a **BLE GATT server**, trading a little latency for days of battery life.

![Schematic, Mk.3](schematic)

**Adaptive PID for the drive.** In MATLAB and Simulink, I designed the wheelchair-side controller as a hierarchy:

- **High level:** a state machine that interprets taps from the wearable, switches between three speed settings, and handles connection loss with a safe mode.
- **Low level:** a **5-state gain-scheduling FSM** that picks one of five PID gain sets based on motor current *I* and its rate of change *dI/dt*. This curbs overshoot as the load changes with terrain and slope.

## What I'd do differently

- Measure tap-detection accuracy formally: false positives and misses across users, wrist positions, and while the chair is moving over bumps.
- Add a watchdog heartbeat between the wearable and the chair, so a dead battery is detected instead of being silent.
