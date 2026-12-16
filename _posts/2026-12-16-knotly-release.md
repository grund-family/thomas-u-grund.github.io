---
title: "knotly: collect network data live, on people's phones"
category: Software
image: /assets/news/knotly-screen.jpg
description: "A first version of knotly, a free tool for collecting network data: people answer on their phones and the network appears on your screen. It runs in the web browser, from R and from Stata."
share: "knotly, a free tool for collecting network data live: show a QR code, people answer on their phones, and the network appears on your screen. In the browser, R and Stata:"
---
I have released a first version of [knotly](https://thomas-u-grund.github.io/knotly/), a free tool for collecting network data. You show a QR code, people answer on their phones, and the network appears on your screen as they do.

<a href="https://thomas-u-grund.github.io/knotly/"><img class="fig" src="{{ '/assets/news/knotly-screen.jpg' | relative_url }}" alt="The knotly screen with a QR code and a network of ten invented people" width="1400" height="840" loading="lazy"></a>

<!--more-->

You can use it with a list of names, or ask people to draw their personal networks. It runs in the web browser, from R and from Stata, and the data can be taken into R or [nwcommands](https://nwcommands.org) for analysis.

It is meant for teaching and workshops, and for data collection in research. This is an early version, and I would very much welcome reports of problems and suggestions.

The latest nwcommands release (3.58.0) adds `nwegomerge`, which merges personal networks, and `nwedit`, for changing a network by drawing.
