# PromptAtlas

PromptAtlas is a small digital humanities research prototype for analyzing generative-AI prompts in conceptual design.

It treats prompting as an emerging design language: a way for designers, students, and researchers to think with AI tools through natural language. The prototype analyzes a design prompt and identifies cues related to material, form, function, sustainability, fabrication, atmosphere, site, and creative reference.

## Research Motivation

Generative AI tools are increasingly used in architecture, design, and creative education. Many of these tools are controlled through language: designers describe materials, spaces, atmospheres, constraints, references, and fabrication logics through prompts.

PromptAtlas explores the following question:

> How can prompts be studied as traces of human-AI co-creation in conceptual design?

The prototype is inspired by research themes in computational tools for design and architecture, AI-supported conceptual design, creative education, prompt engineering, and digital humanities.

## Features

- Analyze architecture and design prompts.
- Detect design dimensions:
  - material
  - form
  - function
  - sustainability
  - fabrication
  - atmosphere
  - site
  - creative reference
- Generate a prompt specificity score.
- Visualize detected prompt cues as a prompt map.
- Suggest revisions for stronger conceptual design prompts.
- Export a plain-text analysis report.
- Provide built-in sample prompts.

## Example

Input:

```text
Design a lightweight pavilion made of mycelium panels, inspired by coral reefs, with natural ventilation and modular assembly for a coastal public park.
```

PromptAtlas detects:

- Material: mycelium
- Form: pavilion, modular
- Sustainability: natural ventilation
- Fabrication: assembly
- Site: coastal public park
- Reference: coral reefs

## Intended Use

PromptAtlas is not a commercial prompt optimizer. It is a research-oriented prototype for:

- digital humanities research on prompt language
- HCI studies of AI-mediated design workflows
- creative education studies
- qualitative analysis of human-AI co-creation
- corpus-based studies of design prompts

## Methodological Direction

This prototype could be extended into a research workflow using:

- prompt corpus collection
- corpus linguistics
- qualitative interviews with design students
- observation of AI-assisted design sessions
- prompt revision analysis
- critical discourse analysis of human-AI co-creation

## Limitations

The current version uses transparent keyword-based analysis rather than machine learning. This is intentional for a first research prototype: the categories are inspectable, editable, and easy to adapt for a small-scale study.

Future versions could include:

- user-defined category dictionaries
- prompt comparison across design stages
- annotation export for qualitative analysis
- integration with image-generation workflows
- a small corpus dashboard

## Project Status

Prototype version: 0.1

Built as an AI-assisted static web prototype using HTML, CSS, and JavaScript.
