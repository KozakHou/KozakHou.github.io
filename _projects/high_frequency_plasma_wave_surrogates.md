---
layout: editorial
ed_active: research
ed_article: true
title: "All ORders Spectral Algorithm (AORSA) – Fokker–Planck Coupling"
description: Full-wave modeling for radio-frequency heating and current drive in tokamak plasmas.
keywords: AORSA, Fokker–Planck, Full-Wave Modeling, RF Heating, Current Drive, Tokamak, Fusion
og_image: /assets/img/aorsa-field.webp
img: assets/img/aorsa-field.webp
permalink: /projects/high-frequency-plasma-wave-surrogates/
importance: 1
---

# {{ page.title }}

<div class="aorsa-overview">
  <div>
    <p>Radio-frequency waves can heat a fusion plasma and drive part of the current that helps confine it. AORSA calculates the electromagnetic field across the device, resolving interference and mode conversion that can be difficult to capture by following rays alone.</p>
    <p>A Fokker–Planck solver models how wave heating and collisions change the particle velocity distribution. That distribution, in turn, affects how the plasma absorbs RF power. Coupling the two calculations helps predict where the power goes and which particles absorb it.</p>
    <p class="aorsa-references">
      <a href="https://github.com/ORNL-Fusion/aorsa">ORNL’s AORSA code</a>
      <a href="https://doi.org/10.1088/0029-5515/46/7/S02">Published AORSA coupling study</a>
    </p>
  </div>
  <figure class="aorsa-field">
    <img src="{{ '/assets/img/aorsa-field.webp' | relative_url }}" width="455" height="713" alt="Red and blue bands show the real part of an RF electric field component across a TST-2 poloidal cross-section.">
    <figcaption>One electric field component from a TST-2 wave calculation.</figcaption>
  </figure>
</div>
