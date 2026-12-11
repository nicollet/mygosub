+++
title = 'Code vs Config'
date = 2023-12-29T13:53:56Z
draft = true
+++
### Code vs Config

Everyone seems to be pretty sure what code and configuration files are. They are often treated very differently. For instance code must be unit tested, or sometimes only system administrators/operators are allowed to change the configuration files.

Let me challenge this.

[Wikipedia](https://en.wikipedia.org/wiki/Configuration_file) tells us that:

> In computing, configuration files (commonly known simply as config files) are files used to configure the parameters and initial settings for some computer programs. They are used for user applications, server processes and operating system settings.

Still according to [wikipedia](https://en.wikipedia.org/wiki/Source_code)

> Source code is primarily used as input to the process that produces an executable program

So generally both configuration files and source code are text files written to change the behaviour of the computer. Source code needs an interpreter or a compiler to generate the change. Config files need a program, a script, or an operating system to read them and adapt their behaviours accordingly.

Configurations, in my opinion, are specialized programming languages, for dedicated applications or operating systems. They don't need to be, and generally are not, turring complete.
People tend to be more afraid of them, because their impact is often broader: the port number to bind to, the number of replicas to launch, the schedule of a cron job... So people tend to be more careful with them. But conceptually, everything goes down to a program being executed. Most tunings could be hardcoded. It's sometimes even done: the java virtual machine may just-in-time compile our parameters, eBPF and some firewall rules may be compiled as well.

The line is even more blurry when considering _infrastructure as code_ ideas. Infrastructure for configurations is specified using some relatively generic language: ansible, puppet, chef, terraform... I have mixed feelings with the whole area, but that's for another post.

Now when the infrastructure grows quite a bit, configuration is often, at least partially, generated. And very often abstracted. Two concepts that are familiar to programmers. When I write some configuration, I tend to have all parameters be typed: the number of replicas is an int, not a float, not a string. I also add some sanity checks: we can't have a negative number of replicas, we can't run in less than half of the datacenters, we can't monitor something that does not exist...
And sometimes, I even test those sanity checks: if I enter "-1" or "0.2" replicas for my application, that should raise an error.

Moreover programs often unit test their own various comandline parameters: if I put `rm -f -i` vs `rm -i -f` which flag _wins_?

Modern infrastructure may not use a textual representation at all: Facebook famously uses thrift, whereas Google uses protobuf. That does not mean that humans write protobuf protocol binaries, but the configurations are serialized/compiled to those representations. That gives some standardisation, and a common schema that is understood by applications across many languages (C, go, java, python...) and also by us, the operators.

Some configuration delivery mechanisms, like Google [prodspec/annealing](https://www.usenix.org/publications/loginonline/prodspec-and-annealing-intent-based-actuation-google-production) don't even care about the actual content of the configuration files: the payload is an arbitrary protobuf message, that could well be just a stream of bytes. Here it's not just about the configuration of an individual program running on a machine, but more about how to orchestrate changes on various interconnected systems.

In conclusion, why do I care about all this?

Because configurations are often overlooked. They naturally emerged as a way to facilitate changes on computers. Unforunately in the real world they tend to get very complicated, static, and not backward compatible. Even when they are reduced to command flags, or even hardcoded values in source code, people tend to become religious about them.

I can't write: `os.Sleep(2 * time.Second)` anymore, because `const wait = 2 * time.Second ; os.Sleep(wait)` is supposedly better. Or perhaps I should put all my constants in a `const/` directory? Or should this be a json file? Or was it yaml? And somehow I should treat those files differently than "real code"? And maybe they should actually reside in a different repository. And of course they should have a different delivery mechanism than "real code".

In short, people (probably me included) become dogmatic about configuration styles. Let's focus more on engineering issues, and less on taxonomy "the lowest form of academic work". As Site Reliability Engineers (SRE), we focus quite a lot on the software that delivers changes to production. That is often a feedback loop. Yes, a program that knows how to deliver change to production. Or even better, a program that discovers it.

Instead of being religious, let's allow ourselves some experiments and hardcode. Let's just ship something that changes the behaviour of the computer... and repeat. Let's follow the spirit of those rules, and find new way to operate. That's what engineers do well.
