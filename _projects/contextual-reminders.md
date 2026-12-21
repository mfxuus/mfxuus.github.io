---
layout: project
title: "Designing Robots for Families: In-Situ Prototyping for Contextual Reminders on Family Routines"
description: We co-designed contextual reminders for family routines with ten families and deployed a mobile social robot in their homes for four days.
venue: HRI 2026
authors: Michael F. Xu, Enhui Zhao, Yawen Zhang, Joseph Michaelis, Sarah Sebo, and Bilge Mutlu
img: assets/img/projects/contextual-reminders/teaser.png
importance: 3
links:
  - name: Paper
    url: https://doi.org/10.1145/3757279.3788654
  - name: arXiv
    url: https://arxiv.org/abs/2602.22628
  - name: Supplementary materials
    url: https://osf.io/q43da/
---

{% include figure.liquid loading="eager" path="assets/img/projects/contextual-reminders/teaser.png" class="img-fluid rounded" zoomable=true alt="Illustration of a Temi robot reminding a child to help set up the table, labeled with four elements: time, state of the environment, location, and family members." %}

<div class="caption">
  Four elements of a contextual reminder: (A) time, (B) the state of the environment, (C) location, and (D) the family members involved.
  <span class="credit">Illustration based on vector art by macrovector on Freepik.</span>
</div>

> **In short:** Families welcomed a robot that delivered reminders for their routines, and parents appreciated handing off some of the reminding. Yet a reminder alone cannot enforce anything, and family life rarely follows a fixed schedule.

{% include video.liquid path="assets/video/contextual-reminders-overview.mp4" poster="/assets/img/projects/contextual-reminders/video-poster.jpg" class="img-fluid rounded z-depth-1" controls=true title="Narrated overview of the contextual reminders project" %}

<div class="caption">
  A 90-second overview built from the slides of our HRI 2026 talk.
  <span class="credit">Some scenes were generated with AI. The narration uses a synthetic voice.</span>
</div>

## Why contextual reminders?

Consistent routines, such as mealtimes, homework, and bedtime, benefit children and can reduce conflict at home, yet they are hard for families to sustain. Reminders can help, but reminders based only on time often miss the moment. A mobile robot offers a different possibility: it can go to where a routine happens and check whether it is happening. We therefore explored family routines as an entry point for robots to find a sustainable role in everyday family life.

## What we did

We followed a research-through-design approach in two phases, both in families' homes. In co-design sessions with ten families, each with at least one child aged 7–14, families chose about five routines from cards based on the 20 highest-rated items of our [Family-Robot Routines Inventory]({{ '/projects/family-robot-routines-inventory/' | relative_url }}). They described how each routine currently works and where it breaks down, then designed reminders with the robot in the room, partly by imagining themselves as the robot. From these sessions, we identified four contextual factors that shape a reminder: time, location, the family members involved, and the state of the environment.

We then built a system on a Temi robot that followed each family's plan. At a scheduled time, the robot drove to a saved location, took a snapshot, and used object detection and, when needed, a vision-capable language model to decide whether to deliver a reminder. Families could also talk with the robot, and a privacy mode turned on by default after the day's last reminder. Eight families completed the four-day deployment, which ended with interviews with parents (P) and children (C), numbered by family.

<div class="row justify-content-center">
  <div class="col-md-6">
    {% include figure.liquid path="assets/img/publication_preview/example_reminder.png" class="img-fluid rounded" alt="Top-down illustration of the robot moving to a dining table, taking a snapshot of two children doing homework, and suggesting they work separately to focus." %}
  </div>
</div>
<div class="caption">
  An example homework reminder: the robot (1) moves to a saved location, (2) takes a snapshot, (3) analyzes the scene on its controller, and (4) delivers the reminder.
  <span class="credit">Illustration based on vector art by macrovector and sentavio on Freepik.</span>
</div>

## What we found

**Families chose child-focused routines.** The most common were time limits on fun activities (seven families), the morning routine (six), and brushing teeth before bed and a regular bedtime (five each). Across the deployment, the robot delivered 77 reminders, 49 of them proactively after recognizing the scene.

**Reminders helped and offloaded parents.** Families welcomed the reminders, and parents especially appreciated sharing the work of reminding. As C7 put it, "Most of the time, I don't remember, mom doesn't remember, nor dad. So Temi just automatically does it."

**The robot was a friendly, neutral messenger.** Parents felt that reminders from the robot carried less emotional weight than their own. P5 explained, "When I'm asking them to do things constantly, it's like nagging parent mode, but if it's coming from this robot device that kind of feels friendly and fun, they were definitely more receptive."

**A reminder is not authority.** The robot could not enforce anything. P9 noted, "if he doesn't listen to me, turns out he doesn't listen to the robot either," and C6 reasoned that the robot "won't hit me… unless it tells my parents."

**Family life is fluid.** Families wanted narrow time windows so that the robot would neither miss the moment nor interrupt at the wrong one, yet plans changed when a child got sick or dinner moved outside.

**The robot became part of family dynamics.** Beyond reminders, families drew the robot into everyday interactions, such as asking it to talk about family cooperation during a dispute, and most of its mistakes were laughed off.

## What this means for design

Our findings suggest that in-home HRI is an ecosystemic process: family routines shape how a robot can engage, while the robot's presence in turn shifts those routines. We recommend that family robots prioritize proactive reminders, loop in parents to make reminders more effective, and ask the family for help when they are uncertain rather than failing silently. Because the robot sees inside the home, designers should also limit photo capture, process data locally where possible, and give families clear privacy controls.

The deployment was short and involved eight families, so we see these as design implications to explore further rather than as established effects.

## Paper

<div class="publications">
{% bibliography --group_by none --query @*[key=xu2026designing] %}
</div>
