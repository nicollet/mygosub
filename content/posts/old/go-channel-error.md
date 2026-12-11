+++
title = 'Go Channel Error'
date = 2024-01-11T21:56:01Z
draft = true
+++
## A silly error with go channel (short)

The other day, I wrote a piece of code that looked like this:

```
func consume(c <-chan) {
	for job := range c {
		doSomething(job)
	}
}
```

However, `consume()` may need to be interrupted if the context is cancelled. The parent context could be cancelled because of a timeout, or maybe an error, or a signal.
We want to be able to exit the program smoothly. So I rewrote the function like this:

```
func consume(ctx context.Context, c <-chan) {
	for {
		select {
			case job := <-c:
				doSomething(job)
			case <-ctx.Done():
				return
		}
	}
}
```

So far so good. But now I am missing something important: when there is nothing to do anymore, the producer should naturally close the channel. So I actually wrote a slightly different version:

```
func consume(ctx context.Context, c <-chan) {
	for {
		select {
			case job := <-c:
				doSomething(job)
			case <-ctx.Done():
				return  // Signaled.
			default:
				return  // Nothing to do anymore.
		}
	}
}
```

But this last one, even if it may look good, is completely buggy.

Because a closed channel return the default value. The proper way to write what we want would be:

```
func consume(ctx context.Context, c <-chan) {
	for {
		select {
			case job, ok := <-c:
				doSomething(job)
				if !ok {
					return  // Nothing to be done anymore.
				}
			case <-ctx.Done():
				return  // Signaled.
		}
	}
}
```

If the channel is closed, then we exit the program after dealing with the last element.

However, I would say yet another last thing about this snipper. There is no order guarantee in a `select` call. The language specification only describes a "uniform pseudo-random selection". So if ctx.Done() is not going to be chosen immediately, it will be chosen at some point in the future, no matter if there is something in the channel or not.

If we wanted to exit as soon as possible, we could make c nil, which would block.

https://go.dev/play/p/lGJP3H0qQ7Y

