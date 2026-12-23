---
title: "nwglobe: a network on a globe, from Stata"
category: Software
image: /assets/news/nwglobe.jpg
description: "nwglobe, new in nwcommands 3.62, draws a network whose nodes are places on Earth as a globe you can turn with the mouse, and can write a video of it."
share: "Latest graph made with nwcommands in Stata: 700 airports and 12,000 airline routes on a globe you can turn with the mouse. Two lines of code:"
---
Many networks are about places: airline routes, trade, migration, who writes to whom across the world. The new command `nwglobe` in [nwcommands](https://nwcommands.org) draws such a network on a globe. It writes one web page that you turn with the mouse, with the ties as arcs above the surface, a slider for how strongly they show, and the names of the places when you point at them.

<video class="fig" style="width:100%;max-width:560px;height:auto;display:block;margin:1rem 0;border-radius:8px" src="{{ '/assets/news/nwglobe.mp4' | relative_url }}" poster="{{ '/assets/news/nwglobe.jpg' | relative_url }}" autoplay muted loop playsinline></video>

<!--more-->

The example is the 700 busiest airports of 2014 and the 12,174 routes between them, now shipped with the package as the network `airlines`. Two lines are enough:

```
. nwwebuse airlines, nwclear
. nwglobe airlines, latitude(Lat) longitude(Lon) edgeopacity(55)
```

Options add country outlines (`borders`), a white page (`light`), a tie value that shows as width and transparency (`strength()`), and control over the moving lights on the ties (`flow()`). With `video(airlines.mp4)` Stata also writes a video of the globe turning once, which is how the clip above was made. That needs Google Chrome and ffmpeg.

It is part of nwcommands 3.62.0, free and open source: [nwcommands.org](https://nwcommands.org). The airline data are from [OpenFlights](https://openflights.org/data) (2014).
