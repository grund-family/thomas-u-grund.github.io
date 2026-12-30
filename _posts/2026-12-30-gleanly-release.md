---
title: "gleanly for R: texts from the web as data"
category: Software
image: /assets/news/gleanly-r.jpg
description: "gleanly is a free R package that collects posts, comments, reviews, parliamentary speeches, documents and research abstracts from public interfaces into a data frame."
share: "New, free R package: gleanly collects YouTube comments, posts, reviews, parliamentary speeches and research abstracts as data. One function, one data frame."
---
Text is everywhere, but getting it into a dataset often takes a script of its own for every website. **gleanly** does that step with one R function: you say where to look and what for, and you get a data frame with one text per row.

<a href="https://thomas-u-grund.github.io/gleanly/?lang=r"><img class="fig" style="max-width:640px;border-radius:8px;border:1px solid var(--line)" src="{{ '/assets/news/gleanly-r.jpg' | relative_url }}" alt="The gleanly logo with the words: collect texts from the web as data, in R"></a>

<!--more-->

It reads from 39 sources through their public interfaces, among them Bluesky, Mastodon, YouTube, Hacker News and GitHub, the parliaments of several countries, official documents, research databases, Project Gutenberg and web pages you list. Every source gives the same basic columns, so the results can be combined.

## Install

You need R 4.1 or later. On Windows and Mac it comes ready-built for the current R version and the one before, so you need no compiler; [the website says more](https://thomas-u-grund.github.io/gleanly/?lang=r).

```
install.packages("gleanly", repos = c("https://thomas-u-grund.r-universe.dev",
                                     "https://cloud.r-project.org"))
library(gleanly)
```

## Speeches in a parliament

What was said about housing in the British House of Commons, and the newest speeches in the German Bundestag, with speaker, party, date and text. Neither needs a key.

```
uk <- gleanly("hansard", search = "housing", house = "commons", limit = 200)
de <- gleanly("bundestag", latest = TRUE, limit = 200)
```

## Comments under a YouTube video

Every comment and reply under a video, as far as your limit goes. YouTube needs a free API key first (see below). The option `pseudonymize` replaces account names with codes; it cannot catch every name in the texts.

```
yt <- gleanly("youtube", thread = "https://www.youtube.com/watch?v=jNQXAC9IVRw",
              limit = 200, pseudonymize = TRUE)
```

## Reviews, official documents, research abstracts

Game reviews from Steam with their ratings, documents from the US Federal Register, and abstracts from OpenAlex. All three work right away.

```
games <- gleanly("steam", product = "949230", limit = 200, pseudonymize = TRUE)
rules <- gleanly("federalregister", search = "water", since = "2026-01-01", limit = 200)
works <- gleanly("openalex", search = "populism", limit = 200)
```

## Some sources need a key

Many sources work right away. Others, such as YouTube, the US Congressional Record, regulations.gov and CourtListener, need a free API key: a kind of password that the service gives you so that a program may ask it. SEC filings ask for your name and email, and searching Bluesky needs a free login. **The website describes for each of them, step by step, how to get the key**: see [Keys and logins](https://thomas-u-grund.github.io/gleanly/keys.html?lang=r), or the page of the [source](https://thomas-u-grund.github.io/gleanly/sources.html?lang=r) you want.

Your keys go into one file on your own computer, which `gly_keys()` creates and opens. Never paste a key into a script you share.

## More

This is version 1.0.0, the first public one. Services change their rules and interfaces, so if a source stops working, or you miss one, you can [report it](https://thomas-u-grund.github.io/gleanly/report.html?lang=r) or [suggest a source](https://thomas-u-grund.github.io/gleanly/suggest.html?lang=r) without any account.

Public does not mean free to use: the terms of each source, data protection law and your ethics review decide what you may collect.

It is free and open source (GPL-3): [documentation](https://thomas-u-grund.github.io/gleanly/?lang=r) and [code](https://github.com/thomas-u-grund/gleanly).
