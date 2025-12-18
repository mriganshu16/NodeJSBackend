//Something which does async tasks for us
//Stack : Data structure which follows LIFO(Last In First Out) principle
/*CALL STACK:
F1{
.
.
.
.
-F2
...
}
F2{
.
.
.
.
-F3
...
}
F3{
.
.
.
.
}
*/

//STACK TRACE: EXAMPLE
/*
function a() {
  b();
}
function b() {
  c();
}
function c() {
  console.log("Hello");
  throw new Error("An error occurred");
}
try {
  a();
} catch (error) {
  console.error(error.stack);
}*/



//Heap : Used for dynamic memory allocation
//Queue : Data structure which follows FIFO(First In First Out) principle
//Callback Queue / Task Queue / Message Queue
//Event Loop : It is a constantly running process which checks the Stack and the Queue. If the Stack is empty, it takes the first task from the Queue and pushes it to the Stack.
/*You shouted STACK TRACE, so here we go. No fluff, no therapy session.

⸻

What a stack trace actually is

A stack trace is JavaScript listing who called whom, in what order, and where it all went wrong.
Think of it as a crime scene report for your code.

It shows:
	•	The Call Stack
	•	Function call order
	•	File names
	•	Line numbers
	•	Where things collapsed emotionally

⸻

Call Stack basics (before it breaks)

JavaScript uses a stack. Last in, first out. Like bad decisions.

Example:

function one() {
  two();
}

function two() {
  three();
}

function three() {
  console.log("Hello");
}

one();

Call Stack builds like this:

three()
two()
one()

Then unwinds in reverse once console.log finishes.

⸻

Stack trace when something explodes

Now add a mistake:

function one() {
  two();
}

function two() {
  three();
}

function three() {
  throw new Error("Boom");
}

one();

Console output (stack trace):

Error: Boom
    at three (app.js:10)
    at two (app.js:6)
    at one (app.js:2)

Read it bottom → top

This is where most people mess up.
	•	one() called two()
	•	two() called three()
	•	three() caused the error

So the bug is in three(), not in your feelings.

⸻

Stack trace with async code (where confusion starts)

console.log("start");

setTimeout(() => {
  throw new Error("Timeout error");
}, 0);

console.log("end");

Output:

start
end
Uncaught Error: Timeout error
    at app.js:5

Notice something missing?
No start, no end, no call chain.

Why?

Async callbacks run after the original call stack is gone.
So JS can’t show you who scheduled it. Only where it ran.

Cold. Efficient. Slightly rude.

⸻

Stack trace vs Event Loop (important distinction)
	•	Stack trace → shows synchronous call chain
	•	Event loop → decides when async code enters the stack

Async breaks stack continuity. That’s not a bug. That’s JavaScript’s personality.

⸻

How to see a stack trace manually

Anywhere in code:

console.trace("Checkpoint");

Output:

Checkpoint
    at functionName (file.js:line)
    at anotherFunction (file.js:line)

Use this when debugging deep function calls instead of staring at the screen like it owes you money.

⸻

Mental model to keep forever
	•	Stack trace ≠ execution timeline
	•	Stack trace = current call stack snapshot
	•	Async = new stack, old history gone

⸻

One-line takeaway

A stack trace tells you how execution reached a point, not how long it took, not what you meant, and definitely not why you’re tired.

If you want, I’ll:
	•	Read a real stack trace you’re stuck on
	•	Explain stack traces from Node, browsers, or React
	•	Show how to debug async stack loss like a professional

No mercy for bugs. Only clarity.    */