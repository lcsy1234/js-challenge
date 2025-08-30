// 1. 使用 apply 改变 this 指向,改变执行上下文
const person = {
  name: "张三",
  sayHi: function(a,b,c) {
    console.log("%c Line:5 🍭 c", "color:#6ec1c2", c);
    console.log("%c Line:5 🌰 b", "color:#ffdd4d", b);
    console.log("%c Line:5 🌰 a", "color:#2eafb0", a);
    console.log(`你好，我是${this.name}`);
  }
};
const anotherPerson = {
  name: "李四"
};
person.sayHi(); // 输出：你好，我是张三
// 通过 apply 改变 this 指向 anotherPerson
person.sayHi.apply(anotherPerson); // 输出：你好，我是李四

//2. 使用 apply 传递参数，数组或者类数组
function sum(a, b, c) {
  return a + b + c;
}
// 正常调用：sum(1, 2, 3)
// apply 调用：数组 [1,2,3] 会被拆解为 1,2,3 作为参数
const result = sum.apply(null, [1, 2, 3]); 
const callRes = sum.call(null, ...[1, 2, 3]); 
console.log(result); // 输出：6

//bind的用法，是否立即执行，返回一个新函数，永久绑定
// 3. 使用 bind 创建新函数，绑定 this 和参数
//预先传参数，
const boundSayHi = person.sayHi.bind(anotherPerson,);
