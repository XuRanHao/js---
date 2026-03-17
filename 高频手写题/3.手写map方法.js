Array.prototype.myMap = function (callback, thisArg) {
  const result = [];
  if (typeof callback !== 'function') {
    return new TypeError(callback + 'is not a function');
  }
  for (let i = 0; i < this.length; i++) {
    if (i in this) {
      result[i] = callback.call(thisArg, this[i], i, this);
    }
  }
  return result;
};
