// const p = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     resolve(10);
//   }, 1000);
// });

// p.then((result) => {
//   console.log("10:", result);
//   let sum1 = result + 5;
//   console.log("15:", sum1);
//   let multi = sum1 * 2;
//   console.log("Ko'paytmasi: ", multi);
// });

const p1 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("1-tugadi");
  }, 1000);
});

const p2 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("2-tugadi");
  }, 2000);
});

const p3 = new Promise((resolve, reject) => {
  setTimeout(() => {
    resolve("3-tugadi");
  }, 3000);
});

p1.then((res1) => {
  console.log(res1);
  return p2;
});

p2.then((res2) => {
  console.log(res2);
  return p3;
});

p3.then((res3) => {
  console.log(res3);
});

Promise.all([p1, p2, p3]).then((val) => {
  console.log(val);
});
