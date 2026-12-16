---
title: "knotly: live polling for networks"
category: Software
image: /assets/news/knotly-screen.jpg
description: "knotly is live polling for networks: students answer on their phones and their network appears on the screen. Free, in the web browser, R and Stata."
share: "How do you make network analysis tangible for students, live in the room? knotly is live polling for networks, free in the browser, R and Stata:"
---
I have always faced the same problem in teaching: how do you make network analysis tangible for students, live in the room? The tools I knew were far too cumbersome and took too much setting up. So I built [knotly](https://thomas-u-grund.github.io/knotly/): live polling for networks. You show a QR code, students answer on their phones, and their network appears on the screen as they do.

<a href="https://thomas-u-grund.github.io/knotly/"><video class="fig" style="width:100%;height:auto;display:block;margin:1rem 0;border:1px solid var(--line);border-radius:8px" src="{{ '/assets/news/knotly-live.mp4' | relative_url }}" poster="{{ '/assets/news/knotly-screen.jpg' | relative_url }}" width="1100" height="660" autoplay muted loop playsinline aria-label="A network of ten invented people building up on the knotly screen as they answer"></video></a>

<!--more-->

You can use it with a list of names, or ask people to draw their personal networks and then merge them. It runs in the web browser, from R and from Stata, and the data can be taken into R or [nwcommands](https://nwcommands.org) for analysis.

<a href="https://thomas-u-grund.github.io/knotly/"><img class="fig" style="max-width:640px;border:1px solid var(--line);border-radius:8px" src="{{ '/assets/news/knotly-share.jpg' | relative_url }}" alt="The knotly website: Watch a network appear in the room, above the screen with a QR code and a network" width="1400" height="1444" loading="lazy"></a>

Although I built it for teaching, it also works for workshops and for data collection in research. It is free and open source. This is an early version, and I would very much welcome reports of problems and suggestions.
