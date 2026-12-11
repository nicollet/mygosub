+++
title = 'My First Post'
date = 2023-12-20T15:19:32Z
draft = false
hiddenInHomeList = true
+++
## This is an old post

Please read [my real first post instead](my-second-first-post). There I talk about those subjects 3 years after. I've never published this one, but I felt I should leave it here just for context.

So, if you are interested in old blog archeology, that predates generative AI, here it is:


## Should I use Copilot?

While vim is now my only editor for coding, and pretty much everything about
text files, that has not always been the case.

Like everyone, I started using whatever was available on the Amstrad, Amiga or
DOS/Windows PC. I don't remember any text editor wars at the time. People were
simply using the only tools that were available to them.
For many, that meant a crude tracker for creating music, a very small palette
to create bitmaps, and maybe some code to render ray tracing.

With time, it looks like everything got _better_. Or at least filled with more 
features.

On the text editor side, somehow it seems things went paradoxically backwards.
On Unix, "ed is the default editor", or is it "vi", or "vim" these days?

I used the joe text editor for a long time, because it was simpler. It did
not support syntax highlighting then. So I was coding in monochrome.
And I learned all the shortcuts that were available to me. And I enjoyed coding
in "C with classes" with it. I wrote assembly code with handcrafted MMX, a software
"3D engine" that supported texture mapping and polygons with more than 3 edges.

How is this related to GitHub Copilot, you might ask?

Nowadays, any text editor, including vim, including your fancy IDE (Integrated Development Environment), will have syntax highlighting.
They will also have auto-completion, integrated near real-time linters, debuggers, directory trees, git integration...

Paradoxically, I switched from Joe to Emacs, then vim, because of social pressure.
This pressure is coming back again. I've even heard people say that they would fire anyone not using Copilot.

## Should you be fired for not using Copilot?

I think I've already heard this refrain. People should be fired if they can't
stand windows, or can't use this specific Linux distro, or even this window
manager. I have personally refused a job because, among other things, my future boss wanted me to use a specific window manager.

Do people code better now with their fully fledged IDEs than the first programmers on their first Unix workstations with ed or its ancestors?
Rob Pike, co-creator of the Go programming language, among other things, is [not a big fan of syntax highlighting](https://groups.google.com/g/golang-nuts/c/hJHCAaiL0so/m/kG3BHV6QFfIJ).

Our tools, with their features and their weaknesses, change the way we think.
A Java coder, used to a heavy IDE, will usually create a lot of small files,
complicated relationships between the various structures, and a ton of (often premature) abstractions.

Is it because people had poor tools that Unix evolved as a composition of simple commands, and a relatively small list of system calls and concepts?
Are the video games of the 90s so good because a few people spent so much time filling all the pixels by hand?

## So what?

In conclusion, I believe that for most, programming is a craft, not something that has been industrialized yet.
At the time of writing, no one really knows which jobs are going to be challenged by the progress of AI.
But it is certain that we are going to need humans to build and run better software for quite some time.
That we will need people to experiment with ways to partition 3D worlds, to compress time series databases, to fight the CAP theorem, or to perfect software releases.

Personally, I don't know if I will put a glimpse of AI assistant when writing code, but I'll continue being [lonely](https://johnwhiles.com/posts/vimming-pains) using vim.

## When do we need help?

If we are not sure if the above-average coder actually needs a tool to generate some code, maybe we could ask the machine to check that the code is right?
After all, a GitHub crawler would have seen more code than most in a lifetime.

I see two main issues with Copilot.

Firstly, currently, ML seems to be used mainly to generate code. I would rather have it review my code.
It looks like [CodeRabbit](https://coderabbit.ai) is going in that direction. In my opinion, it's better to have some linting/automated reviews just before code hits production, rather than being babysat during development. Because focus is all we need when we type code. Any distraction is getting in the way. Do we want to block pipelines because the AI does not agree with our style? Are people going to bikeshed AI results the way they tend to fight about various linters?

Secondly, it's still hard to know what a good solution to a problem is. If people can't agree on which text editor to use, they are also passionate about
style, languages, design... Some will tolerate gotos, some will tolerate shared state, some will swear by the functional way, others by object-oriented programming...
What should programmers focus on? Is generated machine code supposed to be fast, or small? Should we care about execution speed? How much?
Often everything that I haven't written myself, less than 5 minutes ago, is, by definition, ugly.
Stephen C. Johnson and Brian W. Kernighan wrote in Byte magazine (Aug 1983): "first make it work, then make it right, and, finally, make it fast."
Can we train a system to recognise those?

As far as I know, most Copilot-like systems have been trained by reading more code than any human will ever be able to review. But can it recognise good patterns? Can it know when the code is getting too complicated, or not idiosyncratic enough, or when it is elegant?
Is code trained to always compile? To have good tests? Does it have code history in its brain? Does it know when to use arrays, lists, trees and hash maps?
In other words, how does it recognise better than average code? I'm afraid we may discover a big regression toward the mean.

To be honest, now that we have Google, Stack Overflow, high-level languages like Java, PHP and Go, and "smart" IDEs, this regression has already started. I'm afraid this could lead to an acceleration.
