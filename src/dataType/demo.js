// js 将字符串数组中每个字符串首字母大写其余字母小写

const arr = ['hello', 'WORLD', 'JavaScript'];

const res = arr.map((item) => item[0].toUpperCase() + item.slice(1).toLowerCase());
console.log(res);
setTimeout(() => {
  console.log('3');
});
new Promise((resolve) => {
  console.log('2');
  resolve();
}).then(() => {
  console.log('1');
});
console.log('4');
