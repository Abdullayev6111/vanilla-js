// 1 - Faqat raqamlardan iborat so‘zlarni ajratib olish

// let mixArr = ['abc 123 test 4567 js'];
// let numbers = mixArr[0]
//   .split(' ')
//   .filter((item) => !isNaN(item))
//   .map(Number);

// console.log(numbers);

// 2 - So‘zlarni teskari tartibda yozish

// let words = ['hello', 'world', 'javascript'];
// let reversedWords = words.map((word) => word.split('').reverse().join(''));
// console.log(reversedWords);

// 3 - Har bir so‘zning birinchi harfini katta qilish

// let wordList = ["salom do'stim qandaysan"];
// let capitalizedWords = wordList[0]
//   .split(' ')
//   .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
//   .join(' ');
// console.log(capitalizedWords);

// 4 - Har bir so‘zdagi unli harflar sonini topish

// let words = ['hello', 'world', 'javascript'];
// let vowels = 'aeiou';
// let result = words.map((word) => {
//   let count = 0;
//   for (let ch of word.toLowerCase()) {
//     if (vowels.includes(ch)) {
//       count++;
//     }
//   }

//   return {
//     word: word,
//     vowels: count,
//   };
// });
// console.log(...result);
