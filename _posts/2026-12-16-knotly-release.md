---
title: "knotly: live polling for networks"
category: Software
image: /assets/news/knotly-screen.jpg
description: "knotly is live polling for networks: students answer on their phones and their network appears on the screen. Free, in the web browser, R and Stata."
share: "How do you make network analysis tangible for students, live in the room? knotly is live polling for networks, free in the browser, R and Stata:"
---
I have released [knotly](https://thomas-u-grund.github.io/knotly/), live polling for networks. You ask a question such as *whom do you ask for advice?*, students scan a QR code and answer on their phones, and the network of the class builds up on the screen while they watch. It is free and there is nothing for them to install.

<a href="https://thomas-u-grund.github.io/knotly/"><video class="fig" style="width:100%;height:auto;display:block;margin:1rem 0;border:1px solid var(--line);border-radius:8px" src="{{ '/assets/news/knotly-live.mp4' | relative_url }}" poster="{{ '/assets/news/knotly-screen.jpg' | relative_url }}" width="1100" height="660" autoplay muted loop playsinline aria-label="A network of ten invented people building up on the knotly screen as they answer"></video></a>

[Try knotly](https://thomas-u-grund.github.io/knotly/web/index.html) or [read how it works](https://thomas-u-grund.github.io/knotly/).

<!--more-->

I built it because of a problem I have always faced in teaching: how do you make network analysis tangible for students, live in the room? The tools I knew were far too cumbersome and took too much setting up. Centrality, cliques or homophily are much easier to discuss when students are looking at themselves.

## Use it in your class

- **With a list of names:** everybody picks their name and says whom they are tied to, over one or several questions.
- **Personal networks:** everybody draws the people around them. The drawings appear side by side, and you can merge them live.
- **On your screen:** colour people by an attribute, size them by how often they are named, and replay how the network grew.

## Not only for teaching

knotly also works for workshops and for data collection in research, with a consent text, pseudonyms and a question you can embed in a survey. The data can be taken into R or [nwcommands](https://nwcommands.org) for analysis.

## Web, R and Stata

It runs in any web browser. You can also start it from R or from Stata, and the network comes straight back into your session. It is open source, and the code is on [GitHub](https://github.com/thomas-u-grund/knotly).

This is an early version. I would very much welcome reports of problems and suggestions.
