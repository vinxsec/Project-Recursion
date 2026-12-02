function fibs(n) {
  if (n <= 0) return [];
  if (n === 1) return [0];

  const seq = [0, 1];
  while (seq.length < n) {
    seq.push(seq[seq.length - 1] + seq[seq.length - 2]);
  }
  return seq;
}

function fibsRec(n) {
  console.log("This was printed recursively");

  if (n <= 0) return [];
  if (n === 1) return [0];
  if (n === 2) return [0, 1];

  const prev = fibsRec(n - 1);
  if (prev.length === 1) {
    return [0, 1];
  }
  prev.push(prev[prev.length - 1] + prev[prev.length - 2]);
  return prev;
}

console.log('fibs(0):', fibs(0));
console.log('fibsRec(0):', fibsRec(0));

console.log('fibs(1):', fibs(1));
console.log('fibsRec(1):', fibsRec(1));

console.log('fibs(5):', fibs(5));
console.log('fibsRec(5):', fibsRec(5));

console.log('fibs(8):', fibs(8));
console.log('fibsRec(8):', fibsRec(8));