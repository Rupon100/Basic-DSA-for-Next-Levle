//// performance check of function
// const startTime = performance.now();
// for(let i = 0; i <= 1000; i++){
//     console.log(i);
// }
// const endTime = performance.now();
// console.log(endTime-startTime);
 

// console.time("task");
// for(let i = 0; i <= 1000; i++){
//     console.log(i);
// }
// console.timeEnd("task");



// const set = new Set();
// set.add(2)
// set.add(3)
// set.add(5)
// console.log(set)
// console.log(set.delete(6));
// console.log(set.has(5))
// console.log(set.size)
// set.clear();
// console.log(set)

// set can store unique values of any type
// // set remove duplicate element
// const set = new Set();
// set.add("Apple");
// set.add("Mango");
// set.add("Orange");
// set.add("Apple");
// // console.log(set);
// console.log(set.size);

// class Counter{
//     constructor(){
//         this._value = 0;
//     }
//     set value(n){
//         this._value = n;
//     }
//     get value(){
//         return this._value;
//     }
// }
// const obj = new Counter();
// obj.value = 12;
// console.log(obj.value);

// const fruits = ["apple", "mango", "orange"];
// const set = new Set(fruits);
// const test = Array.from(set);
// test.push("polo");
// console.log(test);
// console.log(set.has("orange"));
// set.delete("apple");
// console.log(set);

// // Array.form is most underrated but powerful method, its create a new array instance
// const str = "hello";
// const arr = Array.from(str);
// console.log(arr);
// const set = new Set([1,2,3,4]);
// console.log(Array.from(set));
 

// const obj = {
//     hello: {id: 4},
//     "kolo": {id: 900}
// }
// obj.next = {id: 99883};
// obj.true = {id: 1001};
// console.log(obj);
 
// const course1 = {name: "level1"};
// const course2 = {name: "level2"};
// const map = new Map();
// map.set(course1, {id: 1});
// map.set(course2, {id: 2});
// // console.log(map)
// // console.log(map.size);
// // console.log(map.has("course1"))
// // map.clear();
// // console.log(map)
// console.log([...map.entries()]);

 


// const rawApiData = [
//   {
//     id: "p-001",
//     productName: "Quantum Laptop",
//     category: "Electronics",
//     price: 1200,
//     rating: 4.8,
//     stock: 15,
//   },
//   {
//     id: "p-002",
//     productName: "The Art of Code",
//     category: "Books",
//     price: 45,
//     rating: 4.5,
//     stock: 100,
//   },
//   {
//     id: "p-003",
//     productName: "Cyber Hoodie",
//     category: "Clothing",
//     price: 80,
//     rating: 4.7,
//     stock: 50,
//   },
//   {
//     id: "p-004",
//     productName: "4K Drone",
//     category: "Electronics",
//     price: 650,
//     rating: 4.3,
//     stock: 20,
//   },
//   {
//     id: "p-005",
//     productName: "Basic JavaScript",
//     category: "Books",
//     price: 25,
//     rating: 3.8,
//     stock: 200,
//   },
//   {
//     id: "p-006",
//     productName: "Smart Watch",
//     category: "Electronics",
//     price: 250,
//     rating: 4.7,
//     stock: 70,
//   },
//   {
//     id: "p-007",
//     productName: "Classic T-Shirt",
//     category: "Clothing",
//     price: 30,
//     rating: 4.2,
//     stock: 300,
//   },
//   {
//     id: "p-008",
//     productName: "Design Patterns",
//     category: "Books",
//     price: 55,
//     rating: 4.9,
//     stock: 80,
//   },
//   {
//     id: "p-009",
//     productName: "VR Headset",
//     category: "Electronics",
//     price: 400,
//     rating: 4.6,
//     stock: 30,
//   },
//   {
//     id: "p-010",
//     productName: "USB-C Cable",
//     category: "Electronics",
//     price: 15,
//     rating: 4.0,
//     stock: 500,
//   },
//   {
//     id: "p-011",
//     productName: "Noise-Cancelling Headphones",
//     category: "Electronics",
//     price: 300,
//     rating: 4.7,
//     stock: 40,
//   },
//   {
//     id: "p-012",
//     productName: "Algorithms Explained",
//     category: "Books",
//     price: 50,
//     rating: 4.5,
//     stock: 60,
//   },
// ];
// const finalData = rawApiData
// .filter(item => item.category === "Electronics")
// .sort((a,b) => b.rating - a.rating)
// .slice(0, 3)
// .map((item) => ({name: item.productName}))
// console.log(finalData)



// const fruits = ["Banana", "apple", "Cherry", "date"];
// const final = fruits.sort((a,b) => a.localeCompare(b));
// console.log(final)


// const arr = [1, 2, 3, [4, 5, [6, 7, [8, 9, [10, 11]]]]];
// const final = arr.flat(Infinity);
// console.log(final)

 
// const tagsFromPosts = [
//   ["javascript", "react", "css"],
//   ["node", "express"],
//   ["css", "html", "react"],
// ];
// const arr = tagsFromPosts.flat();
// const sortArr = arr.sort((a,b) => a.localeCompare(b));
// const unique = new Set(sortArr);
// console.log(unique);

// const numbers = [1, 50, 3, 7, 5];
// const hasEven = numbers.some(n => n%2 == 0);
// console.log(hasEven);


// const currentUserRoles = ["manager"];
// const featureAccessRoles = ["admin", "manager"];
// const canAccess = currentUserRoles.some(user => 
//     featureAccessRoles.includes(user)
// )
// console.log(canAccess);


// const arr = Array.from({length: 5}, (_, i) => i+1);
// console.log(arr);


// const cartItems = [
//   { id: "p-001", name: "Daraz Laptop Bag", price: 1500, quantity: 1 },
//   { id: "p-002", name: "Walton USB-C Cable", price: 350, quantity: 2 },
//   { id: "p-003", name: "Aarong Kurta", price: 2200, quantity: 1 },
// ];
// const st = cartItems.reduce((ttl, acc) => {
//     return ttl+acc.price*acc.quantity;
// },0)
// console.log(st);



//// reduce method
// const players = [
//   { name: "Jamal Bhuyan", score: 88 },
//   { name: "Shekh Morsalin", score: 81 },
//   { name: "Rakib Hossain", score: 95 },
//   { name: "Topu Barman", score: 91 },
//   { name: "Sohel Rana", score: 72 },
// ];
// const bestScore = players.reduce((bestPlayer, currentPlayer) => {
//     if(bestPlayer.score > currentPlayer.score){
//         return bestPlayer;
//     }
//     return currentPlayer;
// }, players[0]);
// console.log(bestScore);


// const postsArray = [
//   { id: "p-101", title: "Intro to SQL", author: "Alex" },
//   { id: "p-102", title: "Data Structures in JS", author: "Beth" },
//   { id: "p-103", title: "Understanding Reduce", author: "Chris" },
//   { id: "p-104", title: "CSS Grid Tricks", author: "Alex" },
// ];
// const lookUpTable = postsArray.reduce((table, post) => {
//     table[post.id] = post;
//     return table;
// }, {});
// console.log(lookUpTable);
// console.log(lookUpTable["p-101"]);


// const surveyResponses = [
//   "A",
//   "C",
//   "B",
//   "A",
//   "B",
//   "B",
//   "C",
//   "A",
//   "B",
//   "D",
//   "A",
//   "C",
//   "B",
//   "A",
// ];
// const count = surveyResponses.reduce((table, current) => {
//     table[current] = (table[current] || 0)+1;
//     return table;
// }, {});
// console.log(count);

// const sales = [
//   { category: "Electronics", item: "Laptop", price: 1200, quantity: 1 },
//   { category: "Books", item: "JS Basics", price: 30, quantity: 2 },
//   { category: "Electronics", item: "Mouse", price: 25, quantity: 2 },
//   { category: "Home", item: "Chair", price: 150, quantity: 1 },
//   { category: "Books", item: "React Deep Dive", price: 50, quantity: 1 },
//   { category: "Electronics", item: "Keyboard", price: 80, quantity: 1 },
// ];
// const result = sales.reduce((table, current) => {
//     const {category, price, quantity} = current;
//     if(!table[category]){

//         table[category] = {
//             totalRevenue: 0,
//             itemCount: 0
//         }
//     }
//     table[category].totalRevenue+=price*quantity;
//     table[category].itemCount+=quantity;
//     return table;
// }, {});
// console.log(result);


//// create array of object
// const posts = [
//   { id: 1, userId: 102, title: "My first post" },
//   { id: 2, userId: 101, title: "React Hooks" },
//   { id: 3, userId: 101, title: "Data Structures" },
//   { id: 4, userId: 103, title: "CSS is fun" },
//   { id: 5, userId: 102, title: "Node.js streams" },
// ];
// const postByUserId = posts.reduce((table, post) => {
//     const { userId } = post;
//     if(!table[userId]){
//         table[userId] = [];
//     }
//     table[userId].push(post);
//     return table;
// }, {})

// const users = [
//   { id: 101, name: "Alice" },
//   { id: 102, name: "Bob" },
//   { id: 103, name: "Charlie" },
// ];
// const userWithPosts = users.map((user) => {
//     return {
//         ...user,
//         posts: postByUserId[user.id] || [],
//     }
// })
// console.log(JSON.stringify(userWithPosts));


// //* Binning (Resampling) Time Series Data

// // Scenario: You have a long list of user click events.
// // You need to "bin" these events into 30-minute intervals and count them to see engagement over time.

// //? Input
// const events = [
//   { timestamp: "2025-10-22T10:01:00Z", type: "click" },
//   { timestamp: "2025-10-22T10:05:00Z", type: "scroll" },
//   { timestamp: "2025-10-22T10:14:00Z", type: "click" },
//   { timestamp: "2025-10-22T10:31:00Z", type: "click" },
//   { timestamp: "2025-10-22T10:45:00Z", type: "scroll" },
//   { timestamp: "2025-10-22T11:02:00Z", type: "click" },
// ];

// //? Output
// // binnedEvents = {
// //   "2025-10-22T10:00:00.000Z": { "total": 3 },
// //   "2025-10-22T10:30:00.000Z": { "total": 2 },
// //   "2025-10-22T11:00:00.000Z": { "total": 1 }
// // }






//---------------------module 3---------------------

// stateless(cannot hold data-function) vs stateful(can hold data-objects)
// const counter = (amount) => { // stateless
//   let count = 0;
//   count+=amount;
//   return count;
// }
// console.log(counter(2));
// console.log(counter(5));

// const counter = { // stateful
//   count: 0,
//   add(amount){
//     this.count = this.count + amount;
//   },
//   print(){
//     console.log(this.count);
//   }
// }
// counter.add(2);
// counter.add(3);
// counter.print();

// // better way (closure) ****
// const createCounter = () => {
//   let count = 0;
//   return (amount) => {
//     count+=amount;
//     return count;
//   }
// }
// const counter = createCounter();
// console.log(counter(3));
// console.log(counter(5));


// // class (best)
// class Counter {
//   constructor(count){
//     this.count = count;
//   }
//   add(amount){
//     this.count = this.count + amount;
//   }
//   print(){
//     console.log(this.count);
//   }
// }
// // const counter1 = new Counter(10);
// const counter1 = new Counter(0);
// counter1.add(2);
// counter1.add(3);
// counter1.print();

// const counter2 = new Counter(10);
// counter2.add(20);
// counter2.add(30);
// counter2.print();

// // stack
// class Stack {
//   constructor(){
//     this.items = [];
//   }

//   isEmpty(){
//     return this.items.length === 0;
//   }

//   push(value){
//     this.items.push(value);
//   }

//   pop(){
//     if(this.isEmpty()){
//       console.log("Empty!");
//     }
//     return this.items.pop();
//   }

//   peek(){
//     if(this.isEmpty()){
//       return undefined;
//     }
//     return this.items[this.items.length - 1];
//   }

//   display(){
//     console.log(this.items)
//   }

// }
// const stack = new Stack();
// stack.pop();
// stack.push(4);
// stack.push(5);
// stack.display();
// stack.push(6);
// console.log(stack.isEmpty());
// stack.display();
// console.log(stack.peek());//---
// stack.pop();
// stack.display()


// // queue
// class Queue {
//   constructor(){
//     this.items = [];
//   }

//   isEmpty(){
//     return this.items.length === 0;
//   }

//   enqueue(value){
//     this.items.push(value);
//   }

//   dequeue(){
//     if(this.isEmpty()){
//       return undefined;
//     }
//     return this.items.shift();
//   }

//   peek(){
//     if(this.isEmpty()){
//       return undefined;
//     }
//     return this.items[0];
//   }

//   display(){
//     console.log(`start - ${this.items.slice().join('->')} - end`)
//   }

// }
// const queue = new Queue();

// queue.enqueue(10);
// queue.enqueue(13);
// queue.enqueue(15);
// queue.enqueue(17);

// queue.display();

// queue.dequeue();
// queue.display()
// queue.dequeue();
// queue.dequeue();
// queue.dequeue();
// queue.dequeue();
// queue.display();


// // basic stack linked list
// class Node {
//   constructor(value){
//     this.value = value;
//     this.next = null;
//   }
// }
// class LinkedList{
//   constructor(){
//     this.head = null;
//     this.tail = null;
//     this.length = 0;
//   }
//   append(value){
//     const newNode = new Node(value);
//     if(this.head == null){
//       this.head = newNode;
//       this.tail = newNode;
//     }else{
//       this.tail.next = newNode;
//       this.tail = newNode;
//     }
//     this.length++;
//   }

//   prepend(value){
//     const newNode = new Node(value);
//     if(this.head == null){
//       this.head = newNode;
//       this.tail = newNode;
//     }else{
//       newNode.next = this.head;
//       this.head = newNode;
//     }
//     this.length++;
//   }

//   insert(index, value){
//     if(index < 0 || index > this.length){
//       console.log("Out of bound!");
//       return undefined;
//     }

//     // if at beginning
//     if(index == 0){
//       return this.prepend(value);
//     }

//     // if at end
//     if(index == this.length){
//       return this.append(value);
//     }

//     // for any middled position
//     const newNode = new Node(value);
//     let prev = this.head;
//     let i = 0;
//     while(i < index - 1){
//       prev = prev.next;
//       i++;
//     }
//     newNode.next = prev.next;
//     prev.next = newNode;
//     this.length++;
//   }

//   remove(index){
//     if(index < 0 || index >= this.length){
//       console.log("Out of bound!");
//       return undefined;
//     }

//     // remove head
//     if(index == 0){
//       const removed = this.head;
//       this.head = this.head.next;
//       this.length--;
//       if(this.length == 0) this.tail = null;
//       return removed.value;
//     }

//     // traverse the node before the one to remove
//     let prev = this.head;
//     let i = 0;
//     while(i < index-1){
//       prev = prev.next;
//       i++;
//     }

//     const removed = prev.next;
//     prev.next = removed.next; // skipped the removed node

//     // if removed node was the tail
//     if(index == this.length - 1){
//       this.tail = prev;
//     }

//     this.length--;
//     return removed.value;
//   }

//   display(){
//     if(this.head == null){
//       console.log("Empty!");
//     }else{
//       const arr = [];
//       let head = this.head;
//       while(head != null){
//         arr.push(head.value);
//         head = head.next;
//       }
//       console.log(arr.join(" -> "), " -> null");
//     }
//   }

// }
// const linkedList = new LinkedList();
// linkedList.append(10);
// linkedList.append(20);
// linkedList.append(30);
// linkedList.display();
// linkedList.prepend(90);
// linkedList.prepend(80);
// linkedList.display();
// linkedList.insert(2, 99);
// linkedList.display();
// linkedList.remove(3);
// linkedList.display();
 

// // implement queue using linked list
// class Node{
//   constructor(value){
//     this.value = value;
//     this.next = null;
//   }
// }
// class Queue{
//   constructor(){
//     this.front = null;
//     this.rear = null;
//     this.length = 0;
//   }
//   // peek
//   peek(){
//     return this.first ? this.first.value : undefined;
//   }
//   // enqueue
//   enqueue(value){
//     const newNode = new Node(value);
//     if(this.length === 0){
//       this.front = newNode;
//       this.rear = newNode;
//     }else{
//       this.rear.next = newNode;
//       this.rear = newNode;
//     }
//     this.length++;
//   }

//   // dequeue
//   dequeue(){
//     if(this.length == 0) return null;
//     const temp = this.front;
//     this.front = this.front.next;
//     this.length--;

//     // if dequeue becomes empty
//     if(this.length == 0){
//       this.rear = null;
//     }

//     return temp.value;
//   }

//   // check if isEmpty
//   isEmpty(){
//     return this.length === 0;
//   }

//   // display
//   display(){
//     let temp = this.front;
//     const elements = [];
//     while(temp){
//       elements.push(temp.value);
//       temp = temp.next;
//     }
//     console.log("Queue: ", elements.join(" <- "));
//   }

// }
// const queue = new Queue();
// queue.enqueue(4);
// queue.enqueue(5);
// queue.enqueue(6);
// queue.display();
// queue.dequeue();
// queue.display();






// ----------------------- cache implementation with map --------------------
// const  dataCache = new Map();
// const expensiveTask = (id) => {
//     console.log("Run expensive task for id: ", id);
//     return {
//         id: id,
//         data: `Data for id: ${id}`,
//         timeStamp: new Date().getTime()
//     }
// }

// const getData = (id) => {
//     if(dataCache.has(id)){
//         console.log("Cache hit for id: ", id);
//         return dataCache.get(id);
//     }
//     console.log("Cache miss for id: ", id);
//     const data = expensiveTask(id);
//     dataCache.set(data);
//     return data;
// }
// console.log(getData(1234))
// console.log(getData(1234))
// console.log(dataCache)
// console.log(getData(9999))
 


// // mutual friends counter set
// const user_count = 5000;
// const usersA = [];
// const usersB = [];
// const createUser = (id) => ({id: `user_${id}`, name: `new User${id}`});
// for(let i = 0; i < user_count; i++){
//     usersA.push(createUser(i));
//     usersB.push(createUser(i+2500))
// }
// const commonFriends = (usersA, usersB) => {
//     const startTime = performance.now();
//     const commonFrnds = [];
//     const idListA = new Set(usersA.map(user => user.id));
//     // console.log(idListA);
//     // constant time O(1)
//     usersB.forEach(userB => {
//         if(idListA.has(userB.id)){
//             commonFrnds.push(userB);
//         }
//     })
//     const endTime = performance.now();
//     return {TotalCommon: commonFrnds.length, time: endTime-startTime};
// }

// console.log(commonFriends(usersA, usersB));





// // valid parentheses 
// const validParentheses = (s) => {
//     const stack = [];
//     const map = {
//         ')' : '(',
//         '}' : '{',
//         ']' : '['
//     };

//     for(let char of s){
//         if(char === '(' || char === '{' || char === '['){
//             stack.push(char);
//         }else{
//             const last = stack.pop();
//             if(map[char] !== last){
//                 return false;
//             }
//         }
//     }
//     return stack.length === 0;

// }
// console.log(validParentheses("()"));      // true
// console.log(validParentheses("()[]{}"));  // true
// console.log(validParentheses("(]"));      // false
// console.log(validParentheses("([)]"));    // false
// console.log(validParentheses("{[]}"));    




// // two sum (do using hashmap)
// const twoSum = (arr, target) => {
//     const numMap = new Map();
//     for(let i = 0; i < arr.length; i++){
//         const currentNumber = arr[i];
//         const complement = target - currentNumber;
//         if(numMap.has(complement)){
//             return [numMap.get(complement), i];
//         }
//         numMap.set(currentNumber, i);
//         console.log(numMap);
//     }
//     return undefined;
// }
// console.log(twoSum([2, 9, 11, 7], 9))


// palindrome
// const isPalindrome = (str) => {
//     const normal = str.toLowerCase();
//     const reverse = normal.split("").reverse().join("");
//     return reverse === normal;
// }
// console.log(isPalindrome("amma"));

// // isPalindrome 2 pointer O(n/2)
// const isPalindromeTwoPointer = (str) => {
//     const normal = str.toLowerCase(); // javascript string are array like, but immutable(meaning can't modify them)
//     let left = 0;
//     let right = normal.length - 1;
//     while(left < right){
//         if(normal[left] !== normal[right]){
//             return false;
//         }
//         left++;
//         right--;
//     }
//     return true;
// }
// console.log(isPalindromeTwoPointer("ammma"));


// const binarySearch = (arr, target) => {
//     let start = 0;
//     let end = arr.length - 1;
//     while(start <= end){
//         let mid = Math.floor((start + end) / 2);
//         if(arr[mid] == target){
//             return true;
//         }else if(target < arr[mid]){
//             end = mid-1;
//         }else{
//             start = mid+1;
//         }
//     }
//     return false;
// }
// console.log(binarySearch([1,2,3,4,5,6,8], 9));


// // selection sort
// const selectionSort = (arr) => {
//     for(let i = 0; i < arr.length; i++){
//         let minIndex = i;
//         for(let j = i; j < arr.length; j++){
//             if(arr[j] < arr[minIndex]){
//                 minIndex = j;
//             }
//         }
//         if(minIndex !== i){
//             let temp = arr[i];
//             arr[i] = arr[minIndex];
//             arr[minIndex] = temp;
//         }
//     }
//     console.log(arr);
// }
// console.log(selectionSort([4,2,9,1]));


// // insertion sort
// const insertionSort = (arr) => {
//     for(let i = 0; i < arr.length; i++){
//         let min = arr[i];
//         let j = i - 1;
//         while(j >= 0 && arr[j] > min){
//             arr[j+1] = arr[j];
//             j--;
//         }
//         arr[j+1] = min;
//     }
//     return arr;
// }
// console.log(insertionSort([8,1,4,0]))
