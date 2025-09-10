/**
 * 防抖函数
 * @param {Function} func - 需要防抖的函数
 * @param {number} delay - 延迟时间（毫秒）
 * @returns {Function} 经过防抖处理的函数
 */
function debounce(func, delay) {
  let timer = null; // 用于保存定时器ID的闭包变量

  // 返回一个新的函数，该函数会在触发后延迟执行原函数
  return function(...args) {
    // 清除之前的定时器（如果存在）
    if (timer) {
      clearTimeout(timer);
    }

    // 设置新的定时器，延迟执行原函数
    timer = setTimeout(() => {
      // 调用原函数，并绑定正确的this和参数
      func.apply(this, args);
      // 执行后清空定时器（非必需，但可减少内存占用）
      timer = null;
    }, delay);
  };
}

// ---------------------- 示例用法 ----------------------
// 1. 定义一个需要防抖的函数（例如：处理搜索输入）
function handleSearch(value) {
  console.log('搜索内容:', value);
  // 实际场景中可能会调用接口等耗时操作
}

// 2. 使用防抖函数包装，设置延迟为500ms
const debouncedSearch = debounce(handleSearch, 500);

// 3. 模拟频繁触发（如用户快速输入）
debouncedSearch('a');    // 触发后，500ms内再次触发会取消本次
setTimeout(() => debouncedSearch('ab'), 200);  // 200ms后再次触发，重置定时器
setTimeout(() => debouncedSearch('abc'), 400); // 又过200ms触发，再次重置定时器
// 最终会在最后一次触发（400ms时）的500ms后执行，即900ms时输出 '搜索内容: abc'
