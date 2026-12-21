---
layout: project
title: Developing Robot Prototypes to Explore Robot-Facilitated Family Routines
description: We co-designed two compact, low-cost, screen-free social robot prototypes, a flowerpot and a teddy bear, to support family routines and long-term in-home HRI studies.
venue: HRI 2025 LBR
authors: Xinning He, Michael F. Xu, Bengisu Cagiltay, and Bilge Mutlu
img: assets/img/projects/family-robot-prototypes/renders.png
importance: 4
links:
  - name: Paper
    url: https://doi.org/10.1109/HRI61500.2025.10974104
  - name: Code and 3D models
    url: https://github.com/hxn111/family-robot
---

<div class="row justify-content-center">
  <div class="col-sm-8 col-md-6">
    {% include figure.liquid loading="eager" path="assets/img/projects/family-robot-prototypes/renders.png" class="img-fluid" alt="Renders of two white robot prototypes: a flowerpot with a daisy and a teddy bear, each with a front camera and an LED light ring." %}
  </div>
</div>
<div class="caption">
  The two prototypes share the same hardware: the Flowerpot (left), inspired by a parent's wish for a robot that can "grow with her," and the Teddybear (right), based on Winnie the Pooh.
</div>

> **In short:** We co-designed two compact, screen-free robot prototypes, a flowerpot and a teddy bear, that are designed to support family routines such as brushing teeth and getting ready for bed. Each costs about $165 in parts, and the design is open for other researchers to build on.

## Why build our own robots?

Daily routines create a predictable environment that guides children's behavior and supports their development, yet families often struggle to establish and maintain them. Robot platforms such as Pepper, Nao, Temi, and Misty are effective at delivering social interventions, but they are large and expensive, which limits their suitability for long-term placement in family homes. We therefore set out to design compact, portable, and cost-effective prototypes that could support family routines and serve as a research platform for long-term in-home studies.

## What we did

Through a literature review and brainstorming, we identified three design requirements:

- **Intelligence and interactivity:** Children tend to favor objects that seem alive and socially engaging, so the robot should respond expressively, for example through movement or lighting changes.
- **Portability for children:** A robot about the size of a familiar children's toy can be carried between activities and rooms, such as the kitchen table and the bathroom.
- **Design with families in mind:** The robot should collect images and audio for research while protecting privacy, letting families review, access, and redact data that is stored locally. It should also work for adults, adolescents, and young children alike.

Our minimal viable prototype was a simple cup-shaped container that housed a Raspberry Pi. We chose QR code scanning as its primary input because it is more reliable than voice recognition with young children, more flexible than on-device input such as touch, and easy to place around the home.

We then held an 80-minute co-design session with a father and his nine-year-old daughter. The father preferred not to add electronic screens to the home and expected "very light conversation," such as "make sure you get up early tomorrow!" His daughter imagined a robot with eyes "kind of like lights, just different color for different motions." The father also hoped for a robot that could "grow with her," and suggested that if it took the form of characters she already knew, "she would immediately connect with the robot and feel comfortable interacting with it."

## The prototypes

These insights led us to distinguish two kinds of familiarity: _ecological familiarity_, which builds on recognition of an existing character or object, and _progressive familiarity_, which builds through repeated interactions over time. To explore how familiarity shapes children's interactions, we designed two form factors on the same base hardware. Both have slots for a camera and an LED light ring, and a head that swivels from side to side, and their exteriors can be customized into other characters that a family knows.

<div class="row justify-content-center">
  <div class="col-sm-6 col-md-4">
    {% include figure.liquid path="assets/img/projects/family-robot-prototypes/hardware.png" class="img-fluid" alt="Cutaway diagram of the flowerpot prototype labeling the rotatable flower, servo, camera, microphone, Raspberry Pi, speaker, battery, light ring, and charger." %}
  </div>
</div>
<div class="caption">
  The base hardware inside the Flowerpot: a Raspberry Pi 4 with a robot HAT and rechargeable battery, a camera for video and QR code scanning, a microphone, a speaker, a servo that moves the flower (or head), and an LED light ring.
</div>

| Component | Part                                              | Cost (USD) |
| --------- | ------------------------------------------------- | ---------: |
| Computing | Raspberry Pi 4 Model B (4GB)                      |        $62 |
| Power     | SunFounder Robot HAT with battery (incl. speaker) |        $35 |
| Power     | L-shaped USB-C cable                              |         $8 |
| Movement  | 9g servo (pack of 4)                              |         $8 |
| Lights    | WS2812 16-LED ring                                |         $8 |
| Audio     | USB microphone (pack of 2)                        |         $8 |
| Camera    | OV5693 camera                                     |        $38 |
| Storage   | 64GB microSD card                                 |         $8 |
| **Total** |                                                   |   **$165** |

The 3D models and code are available on [GitHub](https://github.com/hxn111/family-robot).

## Interaction design

The prototypes have no screens. Instead, they rotate their head or flower while giving instructions and use their LED lights to express themselves. We designed interactions in four phases. The robot first _initiates_ the interaction by stating the goal of the day. It then _reinforces existing routines_ through repeated steps, confirmations, and encouragement, and _establishes new routines_ by guiding the user through unfamiliar tasks with clear instructions and gentle reminders. Finally, it _concludes_ with lights, gestures, and encouragement to continue the next day. After each step, such as "brushing teeth for two minutes" or "putting on pajamas," the user scans a QR code card with an icon of the routine, which serves as a progress tracker.

<div class="row justify-content-center">
  <div class="col-md-8">
    {% include figure.liquid path="assets/img/projects/family-robot-prototypes/storyboard.png" class="img-fluid" alt="Storyboard sketches of a child brushing teeth with the flowerpot robot, a parent doing a skincare routine, and a child carrying the robot to the bedroom for a bedtime routine." %}
  </div>
</div>
<div class="caption">
  Early storyboard of the interaction flow, in which family members use the robot for hygiene routines in the bathroom and carry it to the bedroom for bedtime.
</div>

## What we learned

Our co-design session points to the potential role of familiarity in sustaining long-term interactions within family routines. It also suggests that some elements common in social robots, such as screens and arms, may not be essential for family robots. We presented this work as a late-breaking report to gather feedback from the HRI community on our design process and research platform.

## Paper

<div class="publications">
{% bibliography --group_by none --query @*[key=he2025developing] %}
</div>
