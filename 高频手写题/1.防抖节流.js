//事件触发后一段时间在执行，如果这段时间内再次触发了那么就重置等待的时间
function debounce(fn, delay = 300) {
  let timer = null;
  return function (...args) {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => {
      fn.apply(this, args);
      timer = null;
    });
  };
}
