---
name: skydive-arena-challenge
description: >-
  Guides the user step-by-step in a desktop browser through the live Skydive-Arena
  evaluation space on Hugging Face: pick a Core 5 task, copy the standardized model
  prompt, summon Dive Makeup's floating island in AI Auto mode, and inspect or export
  the programmatic 1000-point score breakdown. Use when benchmarking or demoing real
  desktop computer-use workflows.
license: Apache-2.0
compatibility: Skydive-Arena in Chrome, Edge, Safari, Firefox, or Brave on macOS, Windows, or Linux (read-only guide mode)
metadata:
  author: divemakeup-official
  version: "1.0.0"
  category: devops
  tags: "skydive-arena,miniskydive,benchmark,computer-use,cua,evaluation,huggingface"
dive_desktop:
  schema_version: 1
  execution_mode: guide_only
  os:
    - darwin
    - windows
    - linux
  apps:
    - display_name: "Skydive-Arena (Browser)"
      bundle_ids:
        - com.google.Chrome
        - com.apple.Safari
        - org.mozilla.firefox
        - com.microsoft.edgemac
        - com.brave.Browser
        - company.thebrowser.Browser
      executables:
        - chrome.exe
        - msedge.exe
        - firefox.exe
        - brave.exe
        - google-chrome
        - firefox
      wm_classes:
        - google-chrome
        - firefox
        - chromium
        - msedge
      title_patterns:
        - "Skydive-Arena"
        - "SkyDive-Arena"
        - "Hugging Face"
  required_capabilities:
    - screen_read
    - ax_read
  risk_ceiling: L0
  sensitive_policy: default_hard_floor
  steps:
    - id: pick-core5-task
      title: "Select a Core 5 Arena Task"
      instruction: "Open https://lxysl-skydive-arena.static.hf.space in your browser and select D1 Courier, C2 Studio, or E2 Desk from the 13-task lobby."
      precondition:
        active_app_match: true
        window_not_sensitive: true
      anchor_strategy:
        ax:
          role: "button"
          name_contains: ["D1 Courier", "C2 Studio", "E2 Desk", "Courier"]
        vlm:
          visual_desc: "Task lobby cards showing D1 Courier, C2 Studio, and E2 Desk inside the 13-task Skydive-Arena space"
          zoom_crop_hint: false
        relative_roi:
          x: 0.08
          y: 0.22
          width: 0.84
          height: 0.58
      visual_cue:
        kind: spotlight
        color: cyan
        label: "Step 1: Pick D1 Courier, C2 Studio, or E2 Desk"
      postcondition_verify:
        mode: any_of
        checks:
          - kind: ax_label_change
            expected_contains: ["Skydive Prompt", "Reset", "Objective"]
          - kind: roi_pixel_delta
            roi_relative: { x: 0.08, y: 0.22, width: 0.84, height: 0.58 }
            min_delta_ratio: 0.04
          - kind: manual_confirm
        timeout_ms: 45000

    - id: copy-model-prompt
      title: "Copy Standardized Model Prompt"
      instruction: "Click Skydive Prompt in the task bar and choose Copy & Switch to Model so the Arena switches into clean evaluation mode."
      anchor_strategy:
        ax:
          role: "button"
          name_contains: ["Skydive Prompt", "Copy & Switch to Model", "Copy"]
        vlm:
          visual_desc: "Skydive Prompt button and its Copy & Switch to Model dropdown option in the Arena header"
          zoom_crop_hint: true
        relative_roi:
          x: 0.52
          y: 0.06
          width: 0.44
          height: 0.28
      visual_cue:
        kind: ghost_cursor
        color: amber
        label: "Step 2: Skydive Prompt -> Copy & Switch to Model"
      postcondition_verify:
        mode: any_of
        checks:
          - kind: ax_label_change
            expected_contains: ["Copied", "Model Mode", "Model"]
          - kind: roi_pixel_delta
            roi_relative: { x: 0.52, y: 0.06, width: 0.44, height: 0.28 }
            min_delta_ratio: 0.02
          - kind: manual_confirm
        timeout_ms: 30000

    - id: summon-floating-island
      title: "Summon Dive Makeup & Run Prompt"
      instruction: "Switch Dive Makeup to AI Auto mode, press Ctrl+Shift+Space (or Cmd+Shift+Space on macOS), paste the copied prompt, and submit to watch Xiaoqian operate the live canvas."
      anchor_strategy:
        ax:
          role: "group"
          name_contains: ["canvas", "Arena", "Skydive"]
        vlm:
          visual_desc: "Live interactive Skydive-Arena canvas ready for computer-use execution under Dive Makeup's floating island"
          zoom_crop_hint: false
        relative_roi:
          x: 0.06
          y: 0.16
          width: 0.88
          height: 0.72
      visual_cue:
        kind: step_card
        color: blue
        label: "Step 3: Press Ctrl+Shift+Space (Cmd+Shift+Space) & paste prompt"
      postcondition_verify:
        mode: any_of
        checks:
          - kind: roi_pixel_delta
            roi_relative: { x: 0.06, y: 0.16, width: 0.88, height: 0.72 }
            min_delta_ratio: 0.05
          - kind: roi_settled
            roi_relative: { x: 0.06, y: 0.16, width: 0.88, height: 0.72 }
            stable_ms: 900
          - kind: manual_confirm
        timeout_ms: 90000

    - id: review-objective-score
      title: "Review & Export 1000-Point Score"
      instruction: "After the run finishes, inspect the programmatic 1000-point settlement breakdown and optionally export the JSON report for comparison."
      anchor_strategy:
        ax:
          role: "button"
          name_contains: ["Export", "JSON", "Score", "Breakdown"]
        vlm:
          visual_desc: "1000-point objective settlement breakdown card with metric rows and optional Export JSON button"
          zoom_crop_hint: true
        relative_roi:
          x: 0.18
          y: 0.18
          width: 0.64
          height: 0.64
      visual_cue:
        kind: callout
        color: cyan
        label: "Step 4: Review 1000-point score & export JSON"
      postcondition_verify:
        mode: any_of
        checks:
          - kind: ax_label_change
            expected_contains: ["1000", "Score", "Export", "JSON"]
          - kind: roi_settled
            roi_relative: { x: 0.18, y: 0.18, width: 0.64, height: 0.64 }
            stable_ms: 700
          - kind: manual_confirm
        timeout_ms: 45000
---

# Skydive-Arena Challenge Guide

## Overview
This skill walks you through running a reproducible computer-use evaluation inside the live **Skydive-Arena** browser space (`https://lxysl-skydive-arena.static.hf.space`), comparing how Dive Makeup handles standardized desktop tasks with objective programmatic scoring.

## Attribution
Skydive-Arena is adapted from **MiG-NJU/MiniSkydive** (`arXiv:2612.35593`, Apache-2.0). All benchmark tasks, scoring rules, and task definitions remain credited to the original project authors.

## Safety Note
- This checklist itself is strictly **read-only (`L0`, `guide_only`)**. It only guides you through selecting a task, copying the prompt, and reviewing the score.
- When you manually launch Dive Makeup in **AI Auto** mode for Step 3, keep the Arena tab focused and press `Esc` at any time for an immediate emergency stop.
- Avoid sharing screenshots or exported JSON logs that contain personal browser tabs, cookies, or local account identifiers.

## Steps
1. Open the 13-task lobby and choose a Core 5 task such as **D1 Courier**, **C2 Studio**, or **E2 Desk**.
2. Click **Skydive Prompt** -> **Copy & Switch to Model** to copy the standardized prompt and enter clean evaluation mode.
3. Switch Dive Makeup to **AI Auto**, summon the floating island with `Ctrl+Shift+Space` (or `Cmd+Shift+Space`), paste the prompt, and submit to watch Xiaoqian operate the live canvas.
4. Inspect the programmatic 1000-point settlement breakdown and optionally export the JSON report.
