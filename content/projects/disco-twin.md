---
title: DisCo-Twin, a supply chain that diagnoses itself
summary: Anomaly detection, fault diagnosis, and time-to-recovery prediction for a simulated supply chain, using an autoencoder and a dual-decoder Transformer.
result: F1 0.83
where: B.Tech thesis, NIT Trichy
when: 2025 to 2026
role: Co-author (team of two). Outstanding UG Final Year Project, top 10% of the department
stack: [Python, PyTorch, SimPy, scikit-learn]
tags: [Machine Learning]
links:
  - { label: Code, href: "https://github.com/gpranav162/disco-twin" }
order: 8
glyph: TTR
---

## The problem

Lean supply chains run with very little buffer, so a single disruption ripples through the whole network. Existing "cognitive" digital twins use LSTMs to flag anomalies. When two disruptions overlap, though, their signatures mix, and a sequential model struggles to separate them.

## What we built

- **A discrete-event simulation** of a multi-echelon make-to-order supply chain (SimPy), used to generate labelled data with single and concurrent disruptions.
- **Fast trigger:** an autoencoder trained only on normal operation, plus a one-class SVM on the reconstruction error, flags that something is wrong.
- **Diagnosis and prognosis:** a **dual-decoder Transformer** looks at the flagged window as a whole. One decoder classifies which disruptions are happening (multi-label), and the other regresses the time to recovery.
- **Explainability:** attention weights are projected into heatmaps that show which signals drove each diagnosis.
- **Closing the loop:** the predicted recovery times feed a buffer-reallocation rule that redistributes inventory automatically.

![Attention heatmap for a two-fault disruption](attention)

## Results

- Multi-fault classification **F1 of 0.83** and time-to-recovery **MAE of about 4 days**, well ahead of the LSTM baseline.
- Transferred the learned attention to a larger 5-echelon network with **66% less training data**, keeping detection recall around 0.90.

It isn't robotics, but it's the same core problem as state estimation: figuring out what's wrong in a dynamic system from noisy time series.
