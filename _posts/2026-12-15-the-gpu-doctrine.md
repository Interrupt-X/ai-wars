---
layout: post
title: "The GPU Doctrine"
date: 2026-12-15
description: "What happens when the ability to rent more compute starts passing for the ability to write better software?"
tags: [Artificial Intelligence, Programming, Performance]
image: /assets/images/gpu-doctrine.svg
image_alt: "A processor with parallel banks of computing units connected by blue and violet circuit traces"
---

*What happens when the ability to rent more compute starts passing for the ability to write better software?*

At 60 frames per second, a game engine has about 16.7 milliseconds to produce a frame. Spend too much of it traversing the scene and there’s less left for animation, physics, and rendering. Miss the budget often enough and the player can feel it. A programmer working under that constraint learns to ask an excellent question: **What work can I avoid doing at all?**

Somewhere between the AI launch demo and the cloud procurement meeting, that question got harder to hear.

The GPU is a remarkable piece of engineering. It can execute vast amounts of parallel arithmetic, and large-scale model training makes excellent use of it. The doctrine starts when that fact gets stretched into a business proposition: every meaningful advance in AI requires more compute, whoever controls that compute controls progress, and everybody else can rent access.

The petrodollar analogy is useful here. Think about who gets paid every time somebody else needs to do business. If your application depends on one provider’s model, that provider’s API, and a stack tuned around one family of accelerators, you may own the repository while someone else sets the terms under which it can run. A prototype can afford that arrangement on promotional credits. A school, a small company, or an independent developer has to live with the bill after the credits expire.

## Quake knew what to leave out

Open the GPL source release of *Quake* and look at the software renderer. The engine uses precomputed visibility information to rule out parts of the world that cannot be seen from the player’s current region. That is a design decision made well before anyone worries about how fast the inner drawing loop runs. The cheapest wall to draw is a wall the renderer never has to consider. [Quake source code on GitHub](https://github.com/id-Software/Quake)

<figure style="margin:2em 0">
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 284" role="img" aria-label="A floor plan shows a player in room A, an open doorway into B, and a solid wall separating room C." style="width:100%;display:block;border-radius:12px">
    <rect width="720" height="284" fill="#0b1529"/>
    <path fill="#153951" d="M36 38H463V207H36Z"/>
    <path fill="#24263c" d="M463 38H684V207H463Z"/>
    <path d="M108 125L250 94 463 48V202L250 156Z" fill="#55dceb" opacity=".24"/>
    <path d="M36 38H684V207H36ZM250 38V94M250 156V207M463 38V207" stroke="#adc3dc" stroke-width="7" fill="none"/>
    <circle cx="108" cy="125" r="10" fill="#64efff"/>
    <path d="M129 115L145 125 129 135Z" fill="#64efff"/>
    <g fill="#ecf6ff" font-family="system-ui,sans-serif" font-size="21" text-anchor="middle"><text x="143" y="78">A</text><text x="356" y="78">B</text><text x="574" y="78">C</text><text x="143" y="251">Player</text><text x="356" y="251">Potentially visible</text><text x="574" y="251">Excluded</text></g>
  </svg>
  <figcaption style="font-size:.85em;line-height:1.55;margin-top:.7em">A simplified visibility map. From A, the renderer keeps B for further checks. The solid wall rules out C before drawing begins.</figcaption>
</figure>

The same thinking belongs in a modern C++ engine. Cull objects before submitting draw calls. Keep data that is traversed together close in memory. Give the CPU something useful to do while the GPU is busy. Each decision starts with an understanding of where the machine spends its time. Add a faster graphics card and the same well-designed engine can put that extra performance to work.

Now apply the question to an ordinary AI application. Why does a request to extract six fields from an invoice start with a general-purpose model reading the whole document? If the layout is predictable, a parser can handle the common cases and send ambiguous pages to the model. The meaningful performance measure is the cost of extracting those six fields correctly across a representative set of invoices. A chart showing a higher token rate leaves the most interesting part of that story untold.

## Python can be fast if you know where the loop runs

The language debate usually starts one level too high. A Python loop that manipulates individual Python objects pays interpreter and object overhead on every iteration. A Python application that hands a contiguous array to a well-chosen NumPy operation can spend nearly all its runtime inside compiled native code. For that operation, the hot loop *is* native code. The same abstraction can hurt when a broadcasted operation materializes a huge intermediate array and spends most of its time moving bytes. [NumPy manual on broadcasting](https://numpy.org/doc/stable/user/basics.broadcasting.html)

That is why counting libraries tells you so little. A good library can embody years of careful work on vectorization and memory layout. The trouble starts when a team can name every framework on its architecture slide and nobody can explain which process owns the data, how many times it gets copied, or why memory usage triples under load. Every layer can make a locally reasonable decision and the application can still end up doing the same work three times.

C++ gives you more control over those decisions. It also gives you plenty of room to squander that control. I’d take a measured Python pipeline with a well-chosen native kernel over a C++ rewrite that preserves the same unnecessary passes through memory.

## AI already has its Quake moments

**FlashAttention** is a case worth studying. A conventional implementation can materialize a large attention matrix in GPU memory and move intermediate results back and forth. FlashAttention processes attention in tiles, keeping more of the work in fast on-chip memory and reducing traffic to high-bandwidth memory. It computes the same attention operation, subject to ordinary floating-point differences. The accelerator was already there. The speedup came from thinking harder about how to use its memory. [FlashAttention paper on arXiv](https://arxiv.org/abs/2205.14135)

**`llama.cpp`** asks a different question. How much hardware do you actually need to *run* a model you already have? Its CPU backends use vector instructions, and quantized weights can cut the amount of data that has to fit in memory and move through it during inference. Lower precision can affect output quality, so you measure that against the work you want the model to do. You can run on a CPU, offload to a GPU, or split the work depending on the machine and model. The runtime gives the person at the keyboard those choices. [llama.cpp on GitHub](https://github.com/ggml-org/llama.cpp)

I ran into a version of this while building [TokenScope](https://interrupt-x.github.io/applications/), a visualizer for exploring what happens inside a language model. A quantized half-billion-parameter model was enough to draw relationships between token embeddings using cosine similarity. A larger model was interesting to explore, but the smaller one already let me demonstrate the idea. Once I understood what the application had to show, I could make a much better decision about what it had to run.

<figure style="margin:2em 0">
  <img src="https://raw.githubusercontent.com/masoodsaleem-cangel/NED-PGD-Data-Science-and-AI/main/TokenScope/ts_preview.gif" loading="lazy" style="width:100%" alt="Animated preview of TokenScope exploring a language model in 3D">
  <figcaption style="font-size:.85em;line-height:1.55;margin-top:.7em"><a href="https://github.com/masoodsaleem-cangel/NED-PGD-Data-Science-and-AI/tree/main/TokenScope">TokenScope</a> in action. The lines in the embedding view connect tokens according to cosine similarity.</figcaption>
</figure>

## Look at the incentives before looking for a conspiracy

Chip vendors earn revenue when customers buy accelerators. Cloud operators earn revenue when customers rent them. A team that halves memory traffic might save its employer a fortune and earn a line in a release note. A company that announces a vast new cluster gets a headline. The incentives are sitting in plain sight.

The AI race often looks like a viral reel. A twenty-second clip can show the best result from a demo. It rarely shows how many attempts it took, what each useful result cost, or how the system behaves on an ordinary machine. Meanwhile, when a company cuts the engineers who understand its performance bottlenecks and approves another compute purchase, it gives up expertise it may spend years buying back. Those engineers knew which parts could be deleted, which parts should be rewritten, and when the workload truly justified more hardware.

This is where open source has teeth. A readable runtime, a documented model format, and a benchmark you can reproduce give you options when the price changes or a service disappears. You can inspect a slow path, improve it, share the patch, and move the workload. That freedom matters just as much to the engineer in a small lab as it does to the company negotiating its next infrastructure contract.

Before calling the next AI launch progress, I want to see the same workload run on last year’s hardware. Show me how many outputs passed the quality bar, how much memory it took, and what it cost to get each useful result. Then show me which work the engineers managed to eliminate.

That last number may tell us more about the future of computing than the size of the next data center.
