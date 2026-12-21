---
layout: project
title: "Designing Robots to Support Parent-Child Connections: Opportunities Through Robot-Mediated Communication"
description: Through in-home technology probes and a lab study with 20 families, we explored how robot-mediated communication can create opportunities for parent-child connection.
venue: IDC 2026
authors: Michael F. Xu, Bengisu Cagiltay, Yaxin Hu, Anjun Zhu, and Bilge Mutlu
img: assets/img/publication_preview/family_connection_teaser.png
importance: 1
links:
  - name: Paper
    url: https://doi.org/10.1145/3773077.3810976
  - name: arXiv
    url: https://arxiv.org/abs/2604.23976
  - name: Supplementary materials
    url: https://osf.io/re3uh/
---

<div class="row justify-content-center">
  <div class="col-sm-8 col-md-5">
    {% include figure.liquid loading="eager" path="assets/img/publication_preview/family_connection_teaser.png" class="img-fluid" alt="Illustration of a family drawing on a wall while robots observe, respond to a request, offer to take a picture, and share the moment with a remote parent and grandparent." %}
  </div>
</div>
<div class="caption">
  We examined two design dimensions: the robot's behavior strategy (passive, reactive, or proactive) and its mode of communication (synchronous or asynchronous).
  <span class="credit">Illustration based on vector art by macrovector on Freepik.</span>
</div>

> **In short:** A mobile robot that brings video calls and clips to family members, hands-free, can create new opportunities for connection. Families, however, want control over when the robot acts, and the right behavior depends on the moment.

{% include video.liquid path="assets/video/parent-child-connections-overview.mp4" poster="/assets/img/projects/parent-child-connections/video-poster.jpg" class="img-fluid rounded z-depth-1" controls=true title="Narrated overview of the parent-child connections project" %}

<div class="caption">
  A 95-second overview built from the slides of our IDC 2026 talk.
  <span class="credit">The narration uses a synthetic voice.</span>
</div>

## Why robot-mediated communication?

A sense of family connectedness, built through open communication, shared time, and mutual support, is associated with individual well-being, resilience, and healthy family functioning. However, as technologies advance, they often replace human-human interaction rather than nurture it. Earlier family communication technologies were mostly disembodied channels, and they struggled with mismatched expectations between parents and children and with busy schedules. Robots add mobility, interactivity, and physical presence, which raises the question of how they might instead create new occasions for families to connect.

## What we did

We conducted two studies with families with children aged 5–12. First, we explored the design space through in-home technology probe sessions with six families, in which a remotely operated robot captured and shared moments while families did an activity together. Across visits, the probe evolved from a passive roaming recorder to a robot that also responded to commands and proactively offered to capture moments, such as a photo of a child's creation.

These probes inspired two interaction design dimensions: the robot's _behavior strategy_ (passive, reactive, or proactive) and its _mode of communication_ (synchronous video calls or asynchronous video clips). We then conducted a laboratory study with 20 families, in which family members spent time in two separate rooms and connected through a Temi robot in one room and a tablet in the other. Half of the families used synchronous calls and half used asynchronous clips, and each family experienced both the reactive and the proactive strategy. We label families by condition and number, such as S3 for a synchronous family and A4 for an asynchronous family.

## What we found

**Families saw value in robot-mediated connection.** Eighteen of the 20 families saw value in the robot for connection, and many appreciated that it worked hands-free. As the father in A4 put it, the robot "would just come to me."

**Embodiment made remote family members feel present.** The son in S11 described a call: "it made me feel like the robot is my mom… it did feel like you were right there."

**Calls and clips involve trade-offs.** Synchronous calls supported real-time, two-way exchange but required both people to be available. Asynchronous clips did not require shared availability and created a kind of digital memory, but all ten asynchronous families likened the system to a baby monitor, and privacy concerns were more common in this condition.

**Who initiates matters.** Eleven families preferred the reactive strategy because it gave them control: "I can control when to contact him" (the mother in S3). Five synchronous families found proactive calls disruptive, while asynchronous families valued proactive capture of candid moments, such as "a random video of your kid reading a book on the couch" (the father in A2). Initiation also carried social meaning: when a family member started a call, "it feels like they want to connect with you" (the son in S13).

**Families imagined opportune moments.** Families pointed to milestones such as birthdays, children showing new skills, emergencies, and silly everyday moments, and they imagined benefits for grandparents, distant relatives, and family members who travel.

**Children played with the robot.** Children also turned the robot into a playmate, for example in games of hide-and-seek, and this play coexisted with, and sometimes extended, connection.

## What this means for design

Our findings point to five design opportunities: recognizing opportune moments for connection, adjusting the behavior strategy and mode of communication to the context, reducing the effort of establishing and maintaining a connection, anticipating unexpected family-robot engagements, and accounting for a family ecosystem that evolves as children grow. Because who initiates an interaction carries social meaning, we suggest conservative defaults with a path toward personalization.

These findings should be understood as evidence of perceived value and design opportunity, rather than as a direct demonstration of improved family connectedness.

## Paper

<div class="publications">
{% bibliography --group_by none --query @*[key=xu2026connections] %}
</div>
