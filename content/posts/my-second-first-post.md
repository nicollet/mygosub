+++
title = 'My second first post'
date = 2026-12-08T00:00:00Z
draft = false
hiddenInHomeList = true
tags = ['ai', 'tools']
+++

At the end of 2023, I wrote my [first post](my-first-post) on this blog, but never published it and kept it for myself.

## What I wrote

> Should I use Copilot?

It talks about text editors and some coding projects I worked on.  I went from using [joe](https://en.wikipedia.org/wiki/Joe%27s_Own_Editor), [emacs](https://www.gnu.org/software/emacs/), and finally settled on [vim](https://www.vim.org/).  I admit that most of the time, I switched because of social pressure.
Before that, I was using whatever was available on the system: [edit](https://en.wikipedia.org/wiki/MS-DOS_Editor), [Turbo Pascal](https://en.wikipedia.org/wiki/Turbo_Pascal), [AMOS](https://en.wikipedia.org/wiki/AMOS_(programming_language))...

But with Copilot, social pressure came again.  "Should you be fired for not using Copilot?" I wrote.  I explained how IDEs (Integrated Development Environments) had become more and more popular. We've seen many over the years: from Turbo Pascal to Visual Studio, VS Code, IntelliJ... I also pointed out that [Rob Pike](https://en.wikipedia.org/wiki/Rob_Pike), co-creator of the Go programming language, was [not a big fan of syntax highlighting](https://groups.google.com/g/golang-nuts/c/hJHCAaiL0so/m/kG3BHV6QFfIJ), which we now take for granted everywhere.

> Syntax highlighting is juvenile.
>
> - Rob Pike

What he and others explained, is that bombarding us with colors hides what is important in the code.  The classic example is comments, which are often grayed out.  Why would you fade into the background the parts that are supposed to warn you about dangers, or explain what is not written in the code?  According to them, training your brain to work without that help makes you a better, sharper programmer.

More generally, our tools, like our languages, change the way we think.  Java is well known for heavy factory patterns, and code spread across a large hierarchy of classes over many files.  Unix is known for small tools working together, traditionally written in compact C.

Is it because people did not have access to more modern tools that Unix evolved into a composition of simple commands, and a relatively small list of system calls and concepts?

"In conclusion," I wrote, "I believe that for most, programming is a craft, not something that has been industrialized yet".

## Is software still a craft?

Just a few years later, things are changing dramatically.  

At the time, I was concerned about code bloat, and about how producing low quality code had already become so cheap.  I called it a regression towards the mean.  We can see that open source maintainers are flooded with very verbose patches.  More than ever.  Even the big public code platforms — GitHub, GitLab and others — are shaking.  What worries me is that exceptional code, heavily optimised and carefully thought out, may become rarer, lost in the mass.  Software quality could suffer; the software crisis is still lurking, but it'smutating in something different.

Omarchy is a Linux distribution released in 2025 that is supposed to be way faster.  It feels that way too: the keyboard-driven workflow, the Hyprland compositor, and the fact that it does not ship the full GNOME or KDE stack by default all help.  AI is fully integrated into the distro.  However, the ISO is about 6 GB, which would not really qualify as "light".

The counter-argument comes from the retro scene, which runs on hardware with hard constraints.  There, generative AI already produces ports and enhancements of games for the Amstrad, the Amiga, and the rest, and the results are not bloated, because those machines do not allow it.

But where those hard constraints are absent, latency and code bloat can accumulate.  The tragedy of the commons may be amplified in our smartphones, our web pages, our apps, our desktops.  An old gaming computer, or a TV, is built to run a single task.  A modern operating system, and even a browser, runs a ton of code written by many different authors, each of whom contributes only slightly to the bloat, blind to the compounded effect.

## So what to do about it?

I did set up Copilot in the end, but code completion was never a thing for me.  I then switched to [Pi](https://pi.dev/), which I often spawn within a Vim window.  Those CLI-based coding agents can be tuned and fit my workflow much better.

I still force myself to review as much code as possible, and I vary my use of LLMs: as a reviewer, as an advisor, or as a way to prototype things faster.  I haven't started having the bot work for me when I sleep just yet, as I love learning and would like to feel I am in control for as long as I can.  I am actually afraid to unleash the machine too fast.  I believe we have time to get used to the new ways, and those tools may become better, or nearly obsolete, very quickly.  Claude Code was only released publicly in mid-2025; Pi coding agent was first released in August 2025.

As I write this, companies are firing developers, and I've heard that AI usage has often played a part.  AI is eating the world for breakfast.

I am both sad about what seems to be the end of an era, and excited about the new one.  I feel there is still a lot left for us: the engineers, the scientists, the craft makers.  We fix security bugs, we finally have access to all the information in the world, and we have a personal assistant that can help us, or even take over the most technical parts of our jobs.
We must just remember to stay on the driving seat!

Those in the field at the time of writing are the last ones to have known the world without AI.  We know the intrinsics of our languages and what is considered good style.  We have built our craft and our judgement over many, many hours.  I was lucky enough to know the world before Internet, before smartphones, before social media, and before generalised massive neural network usage.

The world is changing. Who knows how this post will age after a couple of years?
