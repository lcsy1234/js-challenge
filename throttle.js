// 节流函数：确保函数在指定时间间隔内最多执行一次
function throttle(fn, delay) {
  // 记录上一次执行的时间
  let lastTime = 0;
  // 返回一个新的函数
  return function (...args) {
    // 获取当前时间戳
    const now = Date.now();
    // 如果当前时间与上次执行时间的差值大于等于延迟时间，则执行函数
    if (now - lastTime >= delay) {
      // 执行原函数，并绑定正确的this和参数
       fn.call(this, ...args); 
    //   fn.apply(this, args); //兼容性较好，函数在某种对象中v，具备上下文
    //   console.log("%c Line:13 🍫 args", "color:#ed9ec7", args);
        // fn(...args);//可以用这种方式，直接在全局中的函数
      //   fn.apply(null, args);//同fn(...args)
      // 更新上次执行时间
      lastTime = now;
    }
  };
}

function handleClick() {
  console.log("handleClick", new Date().toISOString());
}

const throttledHandleClick = throttle(handleClick, 5000);

setInterval(() => {
  throttledHandleClick();
}, 100);
