function merge(left, right) {
  let result = [];
  let i = 0;
  let j = 0;

  while (i < left.length && j < right.length) {
    if (left[i] < right[j]) {
      result.push(left[i]);
      i++;
    } else {
      result.push(right[j]);
      j++;
    }
  }

  return result.concat(left.slice(i)).concat(right.slice(j));
}

function mergeSort(arr) {
  if (arr.length <= 1) return arr;

  const middle = Math.floor(arr.length / 2);
  const left = arr.slice(0, middle);
  const right = arr.slice(middle);

  return merge(mergeSort(left), mergeSort(right));
}

function recursiveMergeSort(array) {
    if (array.length === 0) return []
    if (array.length === 1) return array

    let middle = Math.floor(array.length / 2)
    let left = array.slice(0, middle);
    let right = array.slice(middle)

    let i = 0;
    let j = 0;
    let sorted = []

    left = mergeSort(left);
    right = mergeSort(right);
    while (i < left.length && j < right.length) {
        if (left[i] < right[j]) {
            sorted.push(left[i]);
            i++
        } else {
            sorted.push(right[j]);
            j++;
        }
    }

    return [...sorted, ...left.slice(i), ...right.slice(j)]
}

console.log(mergeSort([38, 27, 43, 3, 9, 82, 10]));
console.log(recursiveMergeSort([38, 27, 43, 3, 9, 82, 10]))