+++
title = 'Test in Prod'
date = 2023-12-24T23:07:37Z
draft = true
+++
### Always test in prod

When I started as a system administrator (SRE had not been invented yet), it was considered standard practice to copy files to a web server using FTP.
Some where simply even editing files directly on the servers.

People were afraid of pushing a bit late in the afternoon, especially on Fridays. Yes, people were afraid of having production being broken during a whole day, or even during the weekend. By the way, Friday was "documentation writing" day, but don't worry, documentation was still lacking. So still to this day, I'm actually still asking myself what people were actually doing the last working day of the week!

As my career advanced, more and more complicated processes between developpers keyboards and production servers were added.
Now we have a revision system, continuous builds, continuous unit and integration tests, linting, and slow-rolls to dev/prod.

So we see more tools to deploy, time to prod is increasing, but our confidence about our changes increased as the percieved risk decreased.
However, to be sure we're not going to destroy the production environment, it is well known that we should test in a prelive/preproduction/staging environment before going to prod.

The problem is that we must make that environment as close as possible from production. That can be tricky because: preprod may not have the same code, the same hardware, the same configuration, nor the same traffic load/pattern.
It's often easy to "see" when production is not behaving well, as it's our main goal to monitor it, and make sure that the published level of service is met.

It is also considered as a burden by developpers, who consciously or not, assume that dev is slightly different than production, broken, or not monitored as well as production. The development environment is rarely shown on design documents, and the road from dev to prod is rarely automated.

So we should make dev as close to prod as possible, right?

That means having the same servers, the same configuration files and pipelines, the same traffic, or something similar to production. Reliability, if not equal, should be comparable to the production environment, otherwise, it will be difficult to differentiate between infrastructure failures and code failure.

At this point, we can monitor the development environment and tag it as such, preventing too aggressive paging when it is down. Sometimes it's possible to give it some shadow traffic from the real production. But very often, I would argue that it is worth taking a very small percentage of the production traffic, and test the new changes directly there. That's called a canary. And I think our field should use them more, and forget about the chimeras of dev / prelive / staging environments.
Rather than faking production in a test bed, we should really test in production.

Note that there are cases where it's impossible to do this: when the code is going to run on the moon. Similarily, sometimes building a decent test environment is hard: when the scale is so big that no representative database can fit on a dev environment. Or when production moves so fast that dev becomes obsolete very quickly.

The [DORA](https://dora.dev/) metrics include "lead time for changes" that is key here: as much as we want to run unit tests and perform some code review, probably before the final commit, as soon as the code is commited, it should flow as fast as possible to production. There is a tension here between seeing the results of our actions and running some more integration tests. Maybe at this point we want to run some integration tests, launch some initial tests on a dev environment with shadow traffic, but we also reach the first canary as soon as possible.

Why? Because reaching production let us reduce the size of our batches, leading to incremental changes, that are reviewed and deployed to the customers faster. That's the devops way. That's the Toyota way.

Now it's possible that being able to deploy to prod faster leads to more minor bugs. That's what the traditional sysadmin spirit was trying to remove, when we banned direct access to prod via FTP. But slow deploys leads to people being very far from the production environment, and batches that are so big that people are afraid. It's a vicious cycle. Developpers may work longer on things users don't even want. We need even more tests, maybe more Product Manager time to know what the users really need, etc.


