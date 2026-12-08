+++
title = 'My second first post'
date = 2026-12-08T00:00:00Z
draft = false
tags = ['ai', 'tools']
+++

At the end of 2023, I wrote my first post on this blog, but never published it and kept it for myself.

## What I wrote back then

The title was: *"Should I use Copilot?"*.

It talks about my journey with text editors and some coding projects I did in the past.  I went from using joe, emacs, and now vim.  I recognise that most of the time, I switched because of the social pressure.

But with Copilot, social pressure came again.  "Should you be fired for not using Copilot?" I wrote back then.  I explained how IDEs (Integrated Development Environments) had become more and more popular. We've seen many over the years: from Turbo Pascal to Visual Studio, VS Code, IntelliJ... I also pointed out that Rob Pike, co-creator of the Go programming language, was [not a big fan of syntax highlighting](https://groups.google.com/g/golang-nuts/c/hJHCAaiL0so/m/kG3BHV6QFfIJ) that we take for granted everywhere now.

Our tools, like our languages, change the way we think.  Java is well known for heavy factory patterns, and code spread over a big hierarchy of classes over many files.  Unix is known for small tools working together, traditionally written in compact C.

Is it because people did not have access to more modern tools that Unix evolved as a composition of simple commands, and a relatively small list of system calls and concepts?

"In conclusion," I wrote, "I believe that for most, programming is a craft, not something that has been industrialized yet".

## Is it happening?

A few years later, that sentence is way less true.  I then wrote about code bloat, and about how producing average code has become cheap, so a lot of average code is being produced.  I called it a regression towards the mean.  What worries me is not the average, it is the tails: exceptional code, and the exceptional coders who write it, may become rarer, lost in the mass of standard output.  Software quality could suffer, and the first place I would expect to feel it is the latency of what we use every day.

One example: Omarchy is a Linux distribution released in 2025 that is supposed to be way faster.  It feels like it too: the keyboard-driven handling, the Hyprland compositor, and the fact that it does not ship the full GNOME or KDE framework by default all help.  AI is totally integrated in the distro.  However, the ISO is about 6 GB, which would not really qualify as "light".

The counter-argument comes from the retro scene, which runs on hardware with hard constraints.  There, generative AI already produces ports and enhancements of games to the Amstrad, the Amiga, and the rest, and the results are not bloated, because the machine does not allow it.

So, will it happen?  My point is that the places where it can happen are the places without a fixed budget.  An old gaming computer, or a TV, is built to run a single task.  A modern operating system, and even a browser, is not: it runs a ton of code written by many different authors, each of whom contributes only slightly to the bloat, and none of whom feels the compounded effect.  That is where the average code accumulates.  I will probably elaborate on that in a later post.

## Where I landed

I did set up Copilot in the end, but code completion was too hard for me.  I then switched to [Pi](https://pi.dev/), which I often spawn within a Vim window.

I still force myself to review as much code as possible, and I vary my use of LLMs: as a reviewer, as an advisor, or as a way to prototype things faster.  I haven't started having the bot work for me when I sleep yet, as I love learning and would like to feel I am in control for as long as I can.

I will probably learn, and as I write this, companies are firing developers and I've heard that AI usage has sometimes been taken into account.

I am both sad about what seems to be the end of an era, and also excited about the new one.  I feel there is still a lot for us, the engineers, the scientists, the craft makers.

Who knows how this post will age after a couple of years?
