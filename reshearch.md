An **event loop** is a way for a program to handle many tasks without waiting for each one to finish before starting another.

It repeatedly checks for events—such as a button click, a message arriving, or a timer finishing—and runs the code associated with each event.

For example, a web browser can keep responding to clicks while it waits for data from the internet. The event loop handles the click when it happens, then handles the data when it arrives.

In short: **the event loop waits for events and runs the right code when they occur.**