function fibs(n) {
  if (n <= 0) return [];
  if (n === 1) return [0];

  const seq = [0, 1];
  while (seq.length < n) {
    const next = seq[seq.length - 1] + seq[seq.length - 2];
    seq.push(next);
  }
  return seq;
}

console.log(fibs(8)); // [0, 1, 1, 2, 3, 5, 8, 13]