---
layout: project
title: Supporting Family-School Partnerships with Robot-Facilitated Home-Based Activities
description: We co-designed a social robot with families to support school-related communication at home and deployed it for a week in ten homes.
venue: IDC 2026
authors: Michael F. Xu, Qiyao Yang, Heather Kirkorian, and Bilge Mutlu
img: assets/img/projects/family-school-partnerships/teaser.png
importance: 2
links:
  - name: Paper
    url: https://doi.org/10.1145/3773077.3806112
  - name: arXiv
    url: https://arxiv.org/abs/2604.23978
  - name: Supplementary materials
    url: https://osf.io/fcqr4/
---

<div class="row justify-content-center">
  <div class="col-sm-8 col-md-5">
    {% include figure.liquid loading="eager" path="assets/img/projects/family-school-partnerships/teaser.png" class="img-fluid rounded" alt="A Misty II robot surrounded by example prompts for School Talk, Plan for Next Day, reminders, and entertainment." %}
  </div>
</div>
<div class="caption">
  The robot supported core activities, such as School Talk and Plan for Next Day, and auxiliary features, such as reminders and entertainment.
  <span class="credit">Illustrations based on vector art from Freepik.</span>
</div>

> **In short:** A social robot that ran short daily routines (a morning checklist, an after-school chat, and evening planning) helped parents learn more about their children's school day and keep track of school logistics. How well it fit depended on each family's routines and parenting style.

{% include video.liquid path="assets/video/family-school-partnerships-overview.mp4" poster="/assets/img/projects/family-school-partnerships/video-poster.jpg" class="img-fluid rounded z-depth-1" controls=true title="Narrated overview of the family-school partnerships project" %}

<div class="caption">
  A 95-second overview built from the slides of our IDC 2026 talk.
  <span class="credit">The narration uses a synthetic voice.</span>
</div>

## Why family-school partnerships?

Strong partnerships between families and schools are associated with better academic, behavioral, and social outcomes for children. Yet families face barriers such as limited time, fragmented communication, and few opportunities for meaningful engagement. Families in our study described two problems: _getting_ information, since school updates are generic and children often say their day "was fine," and _managing_ it across emails, portals, flyers, and calendars. We explored a complementary approach that requires no changes from schools: a social robot that facilitates activities at home.

## What we did

We worked with 14 families, each with at least one child aged 9–12, through interviews and hands-on co-design sessions with a work-in-progress prototype. Informed by both parents and children, we developed a modular system on a Misty II robot with three core activities:

- **Morning Rush:** a robot-led checklist and run-through of the day's schedule.
- **School Talk:** reflective prompts about the school day, including questions that parents add, which parents can join or listen to.
- **Plan for Next Day:** a family review of tomorrow's plan, which feeds the next Morning Rush.

The robot also offered auxiliary features, such as proactive reminders, jokes, dances, spelling quizzes, and messages between family members. Parents configured names, schedules, and prompts through a shared spreadsheet. We then deployed the robot in ten homes for about a week, collecting interaction logs and exit interviews with parents (P) and children (C), numbered by family.

{% include figure.liquid path="assets/img/projects/family-school-partnerships/activities.png" class="img-fluid" zoomable=true alt="Example dialogues between the robot and family members for the Morning Rush, School Talk, and Plan for Next Day activities." %}

<div class="caption">
  Example dialogues from the three core activities, with children's names replaced by &lt;child&gt;.
  <span class="credit">Illustrations based on vector art from Freepik.</span>
</div>

## What we found

**Activities anchored in routines stuck.** Seven of ten families said the robot fit naturally into their routines, especially Morning Rush. As P5 described, "that's a very specific [...] one hour where everything's going on, and so that it was easy to add her (Misty) to the morning routine." Activities without a fixed time, such as School Talk, were more often skipped, typically for lack of time.

**Parents offloaded tasks.** Several parents valued the robot's help during busy moments. P5 noted, "I'm not trying to hand you off to a robot [...] but you know, it's nice to have a robot friend who can help you with some of this stuff while I'm taking care of breakfast."

**Parental facilitation shaped use.** About half of the families were child-led. In one strongly parent-led family, use was consistent but felt like a chore, yet it still surfaced school experiences that the father would not otherwise have heard about. Most families settled on a balance: some parental encouragement, with the child leading.

**Families learned about school with less probing.** Nine of ten families said the robot made it easier to get and manage school information. P6 described it as "almost like an osmotic way of learning of what's happening in the school rather than having to probe the kid."

**Fun features faded but built rapport.** Jokes and dances dropped off quickly, but families felt they helped build rapport and the habit of using the robot, while core activities held up better.

**Children's receptiveness raised questions.** Parents saw the robot as "almost sort of a neutral third party" (P11), and children often listened to it. This also raised concerns about attachment over longer periods: "That is one week. What if the robot is there for one year?" (P6).

## What this means for design

These findings suggest that a robot can act as a neutral communicator that supports parents' passive awareness of their children's school life. To do so well, it needs better awareness of context and family state, support for negotiation among multiple users, and integration with the calendars and school platforms that families already use, with fine-grained privacy controls. Fun, relational features may also serve as infrastructure that supports the robot's utility. At the same time, such a robot should complement rather than displace conversations between parents and children, and longer deployments will need to plan for how a robot leaves a family's life.

Our sample was small and mostly affluent, and the deployment lasted one week, so these findings point to design opportunities rather than long-term outcomes.

## Paper

<div class="publications">
{% bibliography --group_by none --query @*[key=xu2026supporting] %}
</div>
