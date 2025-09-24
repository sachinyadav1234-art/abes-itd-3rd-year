let x = 10;
console.log(x);  // 10

x = 20;          // ✅ Reassignment allowed
console.log(x);  // 20

if (true) {
  let y = 50;    // block scope
  console.log(y); // 50
}
// console.log(y); ❌ Error (y is not defined)
