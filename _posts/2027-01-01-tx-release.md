---
title: "tx: text analysis in Stata"
category: Software
image: /assets/news/tx.jpg
description: "tx is a free suite of Stata commands for text analysis: preparing texts, dictionaries, sentiment, topic models, scaling, classification, local AI models and collecting texts from the web. Now available as a public beta."
share: "New and just released: tx, free text analysis commands for Stata. From word counts to topic models, classifiers and local AI models, with your texts staying in your dataset."
---
<a href="https://thomas-u-grund.github.io/tx/"><img src="{{ '/assets/logo-tx.svg' | relative_url }}" alt="tx logo" width="88" height="88" style="border-radius:16px"></a>

Much of what social scientists would like to study is written down: speeches, open survey answers, news, reviews, posts. Analysing it has usually meant leaving Stata for R or Python. **tx** is a suite of Stata commands that keeps the whole path in one place, from a variable of texts to a regression. It is new, free and now public as a beta.

<a href="https://thomas-u-grund.github.io/tx/"><img class="fig" style="max-width:640px;border-radius:8px;border:1px solid var(--line)" src="{{ '/assets/news/tx.jpg' | relative_url }}" alt="The front page of tx: text analysis for Stata, with the two lines that install it"></a>

<!--more-->

## What it does

- **Read and prepare texts**: spreadsheets, folders of files, PDFs; tokens, stopwords, stemming, word matrices.
- **Describe and measure**: frequencies, keyness, words in context, dictionaries, sentiment, similar and copied texts.
- **Model**: topic models (including structural topic models), scaling, classifiers trained on your own hand codes.
- **Use language models on your own computer**: sort texts into categories you name, or fine-tune a small model. No text leaves your machine.
- **Check the machine**: validate against hand codes, and correct regressions for the errors of automatic coding.
- **Collect texts**: parliaments, news, research abstracts, social media and more, through [gleanly]({{ '/news/2026/gleanly-release/' | relative_url }}).

The results are ordinary variables and frames, so what you already know in Stata works on them.

## Install

You need Stata 17 or later. Type in Stata:

```
net install tx, from("https://raw.githubusercontent.com/thomas-u-grund/tx/main/") replace
tx install
```

## Start with an example

```
tx webuse inaugural, clear
tx dtm, name(m) stopwords(english)
tx freq, dtm(m) top(10)
```

## Learn it

The [website](https://thomas-u-grund.github.io/tx/) has [25 tutorials](https://thomas-u-grund.github.io/tx/tutorials.html) with commands, output and graphs, among them [a whole study from start to finish](https://thomas-u-grund.github.io/tx/tutorial-study.html), and [exercises with solutions](https://thomas-u-grund.github.io/tx/teaching.html) for teaching.

## A beta: please check and report

Much of tx has been compared with established R and Python packages, and the website and repository say where results agree and where they differ. It is still a beta. Syntax may change, and it has been used mainly on macOS; on Windows and Linux it installs and passes its tests but has had little practical use. Check results before you rely on them.

If something goes wrong, or a method you need is missing, I would like to hear about it: [report it on GitHub](https://github.com/thomas-u-grund/tx/issues) or write to me.
