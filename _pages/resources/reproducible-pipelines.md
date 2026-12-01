---
layout: detail
permalink: /resources/reproducible-pipelines/
nav: resources
eyebrow: What we build
title: "Reproducible pipelines"
summary: "Acquisition, cleaning, and validation workflows documented end to end so anyone can rerun them."
back: /resources/
back_label: Resources
---
A finding nobody can reproduce is only an assertion. Every number we publish should trace back to its source and regenerate with one command, by us or by a skeptic, so our pipelines follow [The Turing Way](https://the-turing-way.netlify.app/reproducible-research/reproducible-research.html), an open handbook for reproducible research:

- **One command, end to end.** Acquisition, cleaning, validation, and output run as one automated workflow.
- **Version everything.** Code and data live in Git, so nothing depends on a file only one person has.
- **Pin the environment.** Recorded software versions keep the pipeline running the same way next year.
- **Check as you go.** Automatic checks on each field catch bad inputs before they reach a chart.
- **Show the work.** [Jupyter](https://jupyter.org/) notebooks put code, results, and explanation side by side.

Anyone can then audit, correct, and rerun the pipeline when the source data updates, and we can hand it off without a phone call. The [data liberation toolkit](/resources/data-liberation/) packages these principles, our [tooling & code](/resources/tooling-code/) applies them, and finished outputs become [durable archives](/resources/durable-archives/).

[Bring a workflow to the help desk](/get-involved/#desk).
