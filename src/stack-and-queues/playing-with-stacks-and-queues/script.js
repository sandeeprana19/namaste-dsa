// =============================================
// Problem: 01
// =============================================
// Playing with stacks and queues:

// Stacks:

// Solution:
// push() and pop():
// =============================================
// Use case: 01
// =============================================
// let stack = [];

// stack.push(1);
// stack.push(2);
// stack.push(3);

// console.log(stack);

// =============================================
// Use case: 02
// =============================================
// let stack = [];

// stack.push(1);
// stack.push(2);
// stack.push(3);

// stack.pop();
// stack.pop();

// console.log(stack);

// =============================================
// Use case: 03
// =============================================
// let stack = [];

// stack.push(1);
// stack.push(2);
// stack.push(3);

// console.log(stack);

// stack.pop();
// stack.pop();

// console.log(stack);

// =============================================
// Use case: 04
// =============================================
// let stack = [];

// stack.push(1);
// stack.push(2);
// stack.push(3);

// console.log(stack);

// stack.pop();
// stack.pop();

// console.log(stack);

// stack.push(7);

// console.log(stack);

// stack.push(10);

// console.log(stack);

// =============================================
// Use case: 05
// =============================================
// let stack = [];

// stack.push(1);
// stack.push(2);
// stack.push(3);

// console.log(stack);

// stack.pop();
// stack.pop();

// console.log(stack);

// stack.push(7);

// console.log(stack);

// stack.push(10);

// console.log(stack);

// stack.pop();

// console.log(stack);

// peek/top:
// =============================================
// Use case: 01
// =============================================
// let stack = [];

// stack.push(1);
// stack.push(2);
// stack.push(3);

// console.log(stack);

// stack.pop();
// stack.pop();

// console.log(stack);

// stack.push(7);

// console.log(stack);

// stack.push(10);

// console.log(stack);

// stack.pop();

// console.log(stack);

// console.log(stack[stack.length - 1]);

// =============================================
// Use case: 02
// =============================================
// let stack = [];

// stack.push(1);
// stack.push(2);
// stack.push(3);

// console.log(stack);

// stack.pop();
// stack.pop();

// console.log(stack);

// stack.push(7);

// console.log(stack);

// stack.push(10);

// console.log(stack);

// stack.pop();

// console.log(stack);

// console.log(stack[stack.length - 1]);

// stack.push(8);

// console.log(stack);

// console.log(stack[stack.length - 1]);

// =============================================
// Use case: 03
// =============================================
// let stack = [];

// stack.push(1);
// stack.push(2);
// stack.push(3);

// stack.pop();

// console.log(stack);

// const topEle = stack[stack.length - 1];

// console.log(topEle);

// =============================================
// Use case: 04
// =============================================
// let stack = [];

// stack.push(1);
// stack.push(2);
// stack.push(3);

// stack.pop();
// stack.push(4);
// stack.push(5);
// stack.push(6);
// stack.push(8);

// console.log(stack);

// const topEle = stack[stack.length - 1];
// console.log(topEle);

// =============================================
// Use case: 05
// =============================================
// let stack = [];

// stack.push(1);
// stack.push(2);
// stack.push(3);
// stack.push(4);
// stack.push(5);
// stack.push(6);
// stack.push(8);

// console.log(stack[3]); // Invalid stack operation

// Queues:

// Solution:
// enqueue(add) by using push():
// =============================================
// Use case: 01
// =============================================
// let q = [];

// q.push(1);
// q.push(2);
// q.push(3);
// q.push(4);

// console.log(q);

// dequeue(remove) by using shift():
// =============================================
// Use case: 01
// =============================================
// let q = [];

// q.push(1);
// q.push(2);
// q.push(3);
// q.push(4);

// q.shift();

// console.log(q);

// =============================================
// Use case: 02
// =============================================
// let q = [];

// q.push(1);
// q.push(2);
// q.push(3);
// q.push(4);

// q.shift();
// q.shift();

// console.log(q);

// =============================================
// Use case: 03
// =============================================
let q = [];

q.push(1);
q.push(2);
q.push(3);
q.push(4);

q.shift();
q.shift();

const front = q[0];

// NEVER DO THIS: q.pop() q[3] - Invalid queue operation

console.log(q);
console.log(front);
