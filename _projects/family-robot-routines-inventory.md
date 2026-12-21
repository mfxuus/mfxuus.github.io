---
layout: project
title: "Robots in Family Routines: Development of and Initial Insights from the Family-Robot Routines Inventory"
description: We developed the Family-Robot Routines Inventory (FRRI) and surveyed 150 parents about where a social robot could help in their family routines.
venue: RO-MAN 2024
authors: Michael F. Xu, Bengisu Cagiltay, Joseph Michaelis, Sarah Sebo, and Bilge Mutlu
award: "Finalist: Pioneering Research Award in Robot and Human Interactive Communication"
img: assets/img/projects/family-robot-routines-inventory/teaser.png
importance: 6
links:
  - name: Paper
    url: https://doi.org/10.1109/RO-MAN60168.2024.10731432
  - name: arXiv
    url: https://arxiv.org/abs/2406.11136
  - name: Inventory and materials
    url: https://osf.io/7zha5/
---

{% include figure.liquid loading="eager" path="assets/img/projects/family-robot-routines-inventory/teaser.png" class="img-fluid rounded" zoomable=true alt="Overview of the Family-Robot Routines Inventory: example routine categories, an example meal routine, and the three questions parents answer for each routine." %}

<div class="caption">
  For each routine, parents rated how often it happens, how important it is to their family, and how helpful a robot could be.
  <span class="credit">Illustrations by pch.vector on Freepik.</span>
</div>

> **In short:** Parents saw the most room for a robot in their children's own routines, such as homework and chores, and the least in routines the whole family shares. They also disagreed with one another more about robot helpfulness than about anything else we asked.

{% include video.liquid path="assets/video/family-robot-routines-inventory-overview.mp4" poster="/assets/img/projects/family-robot-routines-inventory/video-poster.jpg" class="img-fluid rounded z-depth-1" controls=true title="Narrated overview of the Family-Robot Routines Inventory project" %}

<div class="caption">
  An 80-second overview built from the slides of our RO-MAN 2024 talk.
  <span class="credit">The narration uses a synthetic voice.</span>
</div>

## Why family routines?

Families who bring home a social robot often stop using it within weeks, and most stop entirely within six months. Earlier efforts to sustain use have focused on richer content, personalization, and robot personality, yet long-term adoption remains a challenge. We argue that a promising path is to integrate robots into what families already do every day: their routines and rituals. However, few studies have examined which routines families would want a robot in, and there was no systematic way to ask them.

## What we did

We developed the _Family-Robot Routines Inventory_ (FRRI) by adapting four established instruments: the Family Routines Inventory, the Child Routines Inventory, the Young Adult Routines Inventory, and the Family Rituals Questionnaire. FRRI contains 48 items: 24 family routines that involve two or more family members, such as eating dinner at the same time each night, and 24 child routines that involve a single child, such as studying for tests or putting toys away. For each item, parents answer three questions on a five-point scale: how _frequently_ the routine happens, how _important_ it is to keeping their family strong, and how _helpful_ a robot could be in getting it done.

Using FRRI, we surveyed 150 parents in the United States, each the primary caregiver of a child aged 5–16. The survey introduced Misty II as an example of a social robot that could move around the home, listen, and speak.

## What we found

**Parents saw robots as more helpful in child routines than in family routines.** Even the lowest-rated child category (_M_ = 2.84) scored above the highest-rated family category (_M_ = 2.69) on helpfulness, while frequency and importance showed no such gap. The five items rated most helpful were all child routines, led by studying for tests (_M_ = 3.47), time limits on fun activities (3.45), and finishing responsibilities before play (3.43). At the other end, parents saw little role for a robot in regularly visiting relatives (_M_ = 1.70) or in bedtime rituals such as a good-night kiss (1.88).

<div class="row justify-content-center">
  <div class="col-md-7">
    {% include figure.liquid path="assets/img/projects/family-robot-routines-inventory/helpfulness.png" class="img-fluid" alt="Stacked bar charts of response distributions for child and family routines on frequency, importance, and helpfulness." %}
  </div>
</div>
<div class="caption">
  Responses for child and family routines. Frequency and importance look similar for the two groups, but parents rated a robot as more helpful in child routines.
</div>

**Parents disagreed most about robots.** Helpfulness ratings varied more (_SD_ = 1.44) than frequency (1.27) or importance (1.28) ratings, and this variation came mainly from differences between parents rather than from differences within each parent's own ratings. Child routines drew the widest spread.

**A common or important routine is not necessarily one where parents want a robot.** Frequency and importance were strongly correlated (_r_ = 0.73), but each was only weakly correlated with helpfulness (_r_ ≈ 0.21–0.22).

**Families have many routines we did not ask about.** Of the 150 parents, 108 added at least one routine of their own, 236 in total. Shared recreation, such as exercising, cooking, or watching TV together, made up about a third of these additions.

## What this means for design

These findings suggest that there is no single set of routines that a family robot should support. Rather, robots may need configurable features and routine-based design patterns that families can adapt to their own practices. We see FRRI as a starting point for this process: designers can use it to quickly identify routines that are of high priority to families in general, and then use it as a shared reference in interviews or co-design sessions with specific families. We took this approach in our later work on [contextual reminders]({{ '/projects/contextual-reminders/' | relative_url }}), where families chose routines from cards based on the 20 highest-rated FRRI items. Because the inventory is modular, it can also be adapted to other technologies or settings, such as eldercare.

Our results reflect parents' expectations rather than their experiences with a robot at home, so we treat them as initial insights rather than as a ranking of where robots will succeed.

## Paper

<div class="publications">
{% bibliography --group_by none --query @*[key=xu2024robots] %}
</div>
