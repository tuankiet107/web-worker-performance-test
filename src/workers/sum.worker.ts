self.addEventListener("message", (event) => {
  const { n = 1_000_000_000, taskId } = event.data || {};

  console.log({ performance });
  const start = performance.now();
  let total = 0;

  // Tính tổng 0...n-1 (CPU intensive)
  for (let i = 0; i < n; i++) {
    total += i;

    // Gửi progress định kỳ để UI có thể hiển thị (mỗi 100 triệu bước)
    if (i % 100000000 === 0 && i !== 0) {
      self.postMessage({ type: "progress", i, partial: total, taskId });
    }
  }

  const end = performance.now();

  // Gửi kết quả về main thread
  self.postMessage({
    type: "result",
    result: total,
    duration: end - start,
    taskId,
  });
});
