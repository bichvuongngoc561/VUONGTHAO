import confetti from 'canvas-confetti';

/**
 * TUNG BÔNG TUNG HOA KHI TRẢ LỜI ĐÚNG
 * Bắn pháo hoa rực rỡ sắc màu (Cam, Xanh dương, Vàng kim, Hồng cánh hoa, Xanh ngọc)
 */
export function triggerFlowerBurst(): void {
  // Flower & celebratory colors: Orange, Deep Blue, Cyan, Golden Yellow, Rose Pink
  const flowerColors = ['#f97316', '#2563eb', '#06b6d4', '#eab308', '#ec4899', '#10b981'];

  // Left flower cannon
  confetti({
    particleCount: 50,
    angle: 60,
    spread: 70,
    origin: { x: 0.1, y: 0.7 },
    colors: flowerColors,
    ticks: 250,
    gravity: 1.1,
    scalar: 1.15,
  });

  // Right flower cannon
  confetti({
    particleCount: 50,
    angle: 120,
    spread: 70,
    origin: { x: 0.9, y: 0.7 },
    colors: flowerColors,
    ticks: 250,
    gravity: 1.1,
    scalar: 1.15,
  });

  // Center blossom burst
  setTimeout(() => {
    confetti({
      particleCount: 70,
      spread: 100,
      origin: { y: 0.55 },
      colors: flowerColors,
      ticks: 280,
      gravity: 0.9,
      scalar: 1.25,
      shapes: ['circle', 'square'],
    });
  }, 120);
}

/**
 * ĐẠI LỄ TUNG HOA KHI HOÀN THÀNH BÀI THI XUẤT SẮC
 */
export function triggerGrandCelebration(): void {
  const duration = 2.5 * 1000;
  const animationEnd = Date.now() + duration;
  const flowerColors = ['#ea580c', '#3b82f6', '#38bdf8', '#facc15', '#f43f5e', '#10b981'];

  const frame = () => {
    confetti({
      particleCount: 7,
      angle: 60,
      spread: 65,
      origin: { x: 0, y: 0.65 },
      colors: flowerColors,
      scalar: 1.2,
    });
    confetti({
      particleCount: 7,
      angle: 120,
      spread: 65,
      origin: { x: 1, y: 0.65 },
      colors: flowerColors,
      scalar: 1.2,
    });

    if (Date.now() < animationEnd) {
      requestAnimationFrame(frame);
    }
  };
  frame();
}
