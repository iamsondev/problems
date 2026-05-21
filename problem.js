// 1. Reverse a String

// Take a string input and reverse it.
// Example: "hello" → "olleh"

const str = "hello";
const reverseStr = (str) => {
  const reverse = str.split("").reverse().join("");
  return reverse;
};
console.log(reverseStr("hello"));

// 2. Palindrome Check
// Check whether a string is a palindrome or not.
//  Example: "madam" → true

const Str = "MaDam";
const palindromeStr = (str) => {
  const reverseStr = str.split("").reverse().join("");
  return str.toLowerCase() === reverseStr.toLowerCase();
};

console.log(palindromeStr(Str));

// 3. Find Duplicate Values in an Array
// Find duplicate elements from an array.
//  Example: [1,2,2,3,4,4] → [2,4]
const findDuplicate = (arr) => {
  let duplicate = [];
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] === arr[j] && !duplicate.includes(arr[i])) {
        duplicate.push(arr[i]);
      }
    }
  }
  return duplicate;
};
console.log(findDuplicate([1, 2, 2, 3, 4, 4]));

// Pagination Logic Split an array into pages based on page size. Example: Array: [1,2,3,4,5,6], pageSize = 2 Output: [[1,2],[3,4],[5,6]]
// const paginate = (arr, pageSize) => {
//   let pages = [];
//   for (let i = 0; i < arr.length; i += pageSize) {
//     let page = arr.slice(i, i + pageSize);
//     pages.push(page);
//   }
//   return pages;
// };
// console.log(paginate([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], 3));

// 5. Sum of Array
// Calculate the sum of all numbers in an array.
//  Example: [1,2,3] → 6

const sumArray = (arr) => {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    sum = sum + arr[i];
  }
  return sum;
};

console.log(sumArray([1, 2, 3]));

// 7. Find Maximum Number
// Find the largest number in an array.
//  Example: [10,5,20] → 20

const maxNum = (arr) => {
  let max = arr[0];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }
  return max;
};
console.log(maxNum([10, 20, 30]));
