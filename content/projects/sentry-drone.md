---
title: Sentry, a drone that doesn't have to land
summary: A tethered surveillance drone powered from the ground, with a custom ArduPilot flight mode and an onboard UPS that lands it safely if ground power fails.
result: 8 h continuous flight
where: RMI, NIT Trichy
when: Apr 2024 to Sep 2025
role: Power architecture, ArduPilot flight-mode customisation, and system integration
stack: [ArduPilot (C++), Matek H743, SMPS, LiPo UPS, Sony IMX477, 2-axis gimbal]
tags: [Aerial, Embedded & Hardware]
links: []
order: 6
glyph: AC
---

<!-- TODO(Pranav): team size and your exact part. -->

## The problem

Police set up temporary watchtowers and CCTV at events and crime scenes. A drone could do the same job faster, except that batteries last about 20 minutes. Sentry's goal was a drone a police team could deploy in under five minutes and leave in the air for hours.

![Sentry in flight on its tether](flight)

## What I built

- **Power comes up the tether.** Ground AC power travels up a reinforced power-and-data tether, and an onboard switch-mode power supply converts it to the DC rails for the motors and avionics. With no battery to swap, flight time is effectively unlimited.
- **A UPS in the sky.** A small 2S LiPo is kept on board as an uninterruptible supply. If the tether loses power or is cut, the firmware switches to it and lands the drone automatically.
- **A custom "Tethered Position Hold" mode in ArduPilot.** Stock position hold assumes nothing is pulling on the drone. Ours holds a precise position with GPS while compensating for wind gusts and the constant pull of the tether, and it includes safety logic for tether tension.
- **Video over the wire.** A Sony IMX477 on a 2-axis gimbal streams 4K/30 fps down the tether to a lightweight ground-station app. Sending it over the wire instead of the air means no radio interference and no wireless link to snoop on.

## Results

Validated fault-tolerant auto-landing on loss of ground power, and **8 hours of continuous flight at 15 ft**. In effect, it's a very over-engineered kite.

![Ground station view](gcs)

## What I'd do differently

- Build the automatic tether spooler earlier. Managing slack by hand was the weakest part of every test.
- Put a load cell on the tether, so the controller compensates for measured tension instead of an estimated one.
