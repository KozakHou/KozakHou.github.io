---
layout: editorial
title: About
permalink: /
ed_active: about
description: PoHan (Kozak) Hou (侯博瀚) is a PhD student at the University of Tokyo working on scientific machine learning for fusion plasma simulations.
keywords: Kozak Hou, PoHan Hou, 侯博瀚, Hou PoHan, Hóu Bó-Hàn, Reg-PINNs, PINN, Neural Operator, Physics-Informed Neural Operator, Fusion Science, University of Tokyo, UTokyo, Imperial College London, National Central University, Scientific Computing, Scientific Machine Learning, TST-2, Nuclear Fusion, Plasma, Lower Hybrid Wave, HPC
og_image: /assets/img/selfie.jpg
nav_order: 1
---

<div class="personal-home">
  <section class="personal-intro" aria-labelledby="home-title">
    <div class="personal-intro-copy">
      <h1 id="home-title">Computing for<br>fusion.</h1>
      <p class="personal-lede">
        I’m PoHan (Kozak) Hou, a fusion researcher and co-founder of ORIGO Fusion.
      </p>
      <p>
        At the <a href="https://orchidhare82.sakura.ne.jp/fusion-pro/en/" target="_blank" rel="noopener">University of Tokyo</a>,
        I study how radio-frequency waves propagate through tokamak plasmas and how to make those simulations faster.
      </p>
      <nav class="personal-inline-links" aria-label="Profile links">
        <a class="personal-primary-link" href="{{ '/projects/' | relative_url }}">Explore research</a>
        <a href="{{ '/CV/' | relative_url }}">View CV</a>
        <a href="mailto:{{ site.email }}">Email</a>
      </nav>
    </div>

    <figure class="personal-portrait">
      <button class="portrait-flip" data-portrait-flip type="button" aria-label="Alternate portrait" aria-describedby="portrait-caption" aria-pressed="false" disabled>
        <span class="portrait-faces">
          <img class="portrait-front" src="{{ '/assets/img/hou-portrait.webp' | relative_url }}" width="768" height="1024" fetchpriority="high" decoding="async" alt="Kozak Hou in a navy jacket in front of an arched entrance at the University of Tokyo">
          <img class="portrait-back" src="{{ '/assets/img/selfie.webp' | relative_url }}" width="768" height="1024" loading="lazy" decoding="async" alt="Kozak Hou outdoors, with Florence in the background">
        </span>
      </button>
      <figcaption id="portrait-caption">UTokyo, Japan, 2026</figcaption>
    </figure>
  </section>

  <section id="rf-power" class="wave-feature" aria-labelledby="wave-title">
    <div class="wave-feature-copy">
      <h2 id="wave-title">Where does the RF power go?</h2>
      <p>Coupling AORSA to a Fokker–Planck solver connects the wave field to the particles it heats.</p>
      <a class="personal-text-link" href="{{ '/projects/high-frequency-plasma-wave-surrogates/' | relative_url }}">Read about AORSA coupling</a>
    </div>
    <div class="wave-figure" data-wave-figure>
      <img src="{{ '/assets/img/rf-wave-still.webp' | relative_url }}" alt="" width="900" height="680" loading="lazy">
      <canvas aria-hidden="true"></canvas>
      <figure class="wave-lab-photo">
        <picture>
          <source media="(hover: none) and (pointer: coarse), (max-width: 700px)" srcset="{{ '/assets/img/tokamak-lab-mobile.webp' | relative_url }}" width="768" height="1024">
          <img src="{{ '/assets/img/tokamak-lab.webp' | relative_url }}" alt="Kozak Hou working beside the tokamak" width="1280" height="1025" loading="lazy" decoding="async">
        </picture>
        <figcaption>At the tokamak</figcaption>
      </figure>
    </div>
  </section>

  <section class="personal-work" aria-labelledby="work-title">
    <header class="personal-section-heading">
      <h2 id="work-title">Selected research</h2>
    </header>

    <div class="personal-project-list">
      <a class="personal-project" href="{{ '/projects/physics-based-ml-2d-lower-hybrid-wave-tst2/' | relative_url }}">
        <div class="personal-project-place">London, UK</div>
        <div class="personal-project-copy">
          <h3>Making lower-hybrid-wave simulation fast enough to iterate on</h3>
          <p>A physics-informed neural-operator surrogate for TST-2, with a 498 MB footprint and up to 281.8× faster inference.</p>
          <span>MSc research · fusion plasma</span>
        </div>
        <img src="{{ '/assets/img/TST2.webp' | relative_url }}" width="880" height="660" loading="lazy" decoding="async" alt="TST-2 spherical tokamak">
      </a>

      <a class="personal-project" href="{{ '/projects/pretrained-fourier-neural-operator-for-non-newtonian-fluid-dynamics/' | relative_url }}">
        <div class="personal-project-place">Moldex3D · 2023</div>
        <div class="personal-project-copy">
          <h3>Replacing hours of mold-flow simulation with seconds of inference</h3>
          <p>A Fourier neural operator for non-Newtonian fluid dynamics, tested against a production simulation workflow at under 3% error.</p>
          <span>Industry R&amp;D · operator learning</span>
        </div>
        <img src="{{ '/assets/img/cae.webp' | relative_url }}" width="885" height="646" loading="lazy" decoding="async" alt="Mold-flow analysis result">
      </a>

      <a class="personal-project" href="{{ '/projects/regression-based-physics-informed-neural-networks-for-magentopause-tracking/' | relative_url }}">
        <div class="personal-project-place">Taiwan/UK · 2025</div>
        <div class="personal-project-copy">
          <h3>Teaching a neural network where the magnetopause ought to be</h3>
          <p>Reg-PINNs combine an empirical physics model with a neural network and reduce RMSE by roughly 30% over Shue et al. [1998].</p>
          <span>Published research · space physics</span>
        </div>
        <img src="{{ '/assets/img/mag.jpg' | relative_url }}" width="316" height="160" loading="lazy" decoding="async" alt="Magnetopause simulation">
      </a>
    </div>

    <a class="personal-all-work" href="{{ '/projects/' | relative_url }}">See all research and projects <span aria-hidden="true">→</span></a>
  </section>

  <section class="personal-origo" aria-labelledby="origo-title">
    <h2 id="origo-title">ORIGO Fusion</h2>
    <div>
      <p>I co-founded ORIGO Fusion to make high-fidelity simulation practical for exploring fusion reactor designs.</p>
      <a class="personal-text-link" href="https://origofusion.com/">Visit ORIGO Fusion</a>
    </div>
  </section>

  <section class="personal-coordinates" aria-labelledby="coordinates-title">
    <header>
      <h2 id="coordinates-title">Taiwan → London → Tokyo</h2>
      <p>The subjects changed along the way. The habit of moving between physics and software did not.</p>
    </header>
    <ol>
      <li>
        <span>Japan</span>
        <strong>University of Tokyo</strong>
        <small>PhD · nuclear fusion research</small>
      </li>
      <li>
        <span>UK</span>
        <strong>Imperial College London</strong>
        <small>MSc · applied computational science</small>
      </li>
      <li>
        <span>Taiwan</span>
        <strong>National Central University</strong>
        <small>BSc · space science &amp; engineering</small>
      </li>
    </ol>
  </section>
</div>

<script type="module" src="{{ '/assets/js/rf-wave.js' | relative_url | bust_file_cache }}"></script>
<script type="module" src="{{ '/assets/js/portrait-flip.js' | relative_url | bust_file_cache }}"></script>
