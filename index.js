const mergeTimeRanges = (ranges, threshold) => {
  if (!ranges || ranges.length === 0) return [];
  const sorted = ranges
    .map(([start, end]) => (start <= end ? [start, end] : [end, start]))
    .sort((a, b) => a[0] - b[0]);
  const merged = [];
  let [curStart, curEnd] = sorted[0];
  for (let i = 1; i < sorted.length; i++) {
    const [start, end] = sorted[i];
    if (start <= curEnd || start - curEnd <= threshold) {
      curEnd = Math.max(curEnd, end);
    } else {
      if (curEnd - curStart >= 0) {
        merged.push([Number(curStart.toFixed(2)), Number(curEnd.toFixed(2))]);
      }
      [curStart, curEnd] = [start, end];
    }
  }
  if (curEnd - curStart >= 0) {
    merged.push([Number(curStart.toFixed(2)), Number(curEnd.toFixed(2))]);
  }
  return merged;
};

module.exports = { mergeTimeRanges };
