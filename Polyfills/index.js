// created basic polyfill
Array.prototype.customAt = function (index) {
  if (index >= this.length || index < 0) return;
  return this[index];
};

const arr = [1, 3, 4, 5, 6];
console.log(arr.customAt(3));
const newArray = arr.map((num) => 2 * num);

Array.prototype.customMap = function (cb) {
  let len = this.length;
  const res = Array(len);
  for (let i = 0; i < len; i++) {
    res[i] = cb(this[i]);
  }
  return res;
};

let xty = arr.customMap((el) => {
  return el * el;
});

console.log(xty);

// let x = nums.flat();
// console.log(x); // [ 1, 2, 2, 4, 4, 9, [ 10, 20 ] ]

let nums = [1, 2, [2, 4], [4, 9, [10, 20]]];
Array.prototype.customFlat = function () {
  let len = this.length;
  let res = [];
  for (let i = 0; i < len; i++) {
    let num = this[i];

    if (isFinite(num)) res.push(num);
    else {
      let l = num.length;
      for (let i = 0; i < l; i++) {
        let x = l[i];
        if (isFinite(x)) {
          res.push(x);
        }
        // else {
        //     let l = x.length;
        //     for (let i = 0; i < l; i++) {
        //         res.push(x[i]);
        //     }
        // }
      }
    }
  }
  return res;
};

let y = nums.customFlat();
console.log(y);
