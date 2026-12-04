# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Single self-contained HTML file (inline CSS and JS, Literata and Source Sans 3 embedded as woff2 from @fontsource), published as a claude.ai artifact. No build step.

## Users

Students of Obstetricia (midwifery) in Chile taking the Farmacología course. They study both on the phone in short bursts (commute, between classes) and on a computer in long sessions before exams. Equal weight on both.

## Product Purpose

Turn a dense pharmacology course (26 lectures, 10 workshops) into material that is fast and friendly to study: per-class summaries, flip cards, quizzes with explanations, an exam simulator, a pregnancy and lactation drug reference, and dose-calculation practice. Success: a student can open it on any device and make real progress in a few minutes.

## Positioning

Intended as a SaaS product to sell (user's answer). Its differentiator is that every item is mapped to the midwife's scope: each class carries what changes in pregnancy and lactation, and the Chilean regulatory context (Ley 20.418, MINSAL guides, PNI, ISP pharmacovigilance).

## Operating Context

Chilean Spanish. MINSAL guides, Programa Nacional de Inmunizaciones, receta and matrona prescribing scope. Students prepare for written exams with definitions, comparisons, graphs and dose calculations.

## Capabilities and Constraints

- Must keep every current function: class index with progress, per-class Resumen / Tarjetas / Quiz / Embarazo tabs, Simulacro, global Tarjetas, Embarazo y lactancia table with filters and search, 18 dose exercises with checking and worked solutions, Talleres guide.
- Progress is stored only in the viewer's browser (localStorage).
- Open decision: content currently derives from the course lectures by the course teachers; rights to sell it are not confirmed.

## Evidence on Hand

24 class modules (170 cards, 152 questions), 39-row pregnancy table, 18 dose exercises, 10 workshop guides, all in index.html. No testimonials, users, pricing or institutional endorsements exist; none may be invented.

## Product Principles

1. Study progress in a few minutes on any device.
2. Pregnancy and lactation relevance is visible everywhere, not buried.
3. Accuracy over decoration: medical facts must be exact and traceable to a class.
4. Serious but warm: never childish or game-like, never cold or clinical, never cluttered.

## Accessibility & Inclusion

Long reading sessions and small phone screens: body text at least 16px, strong contrast, 44px touch targets, works in light and dark.
