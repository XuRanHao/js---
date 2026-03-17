//一段时间内不论触发事件多少次，只执行一次
function throttle(fn, interval = 300) {
  let lastTime = 0;
  return function (...args) {
    const now = Date.now();
    if (now - lastTime > interval) {
      fn.applay(this, args);
      lastTime = now;
    }
  };
}
