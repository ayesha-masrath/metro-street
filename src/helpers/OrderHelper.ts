let lastSeq = 1000;

function formatOrderId(seq: number): string {
  return `ORD-${seq}`;
}

export function generateNextOrderId(): string {
  lastSeq += 1;
  return formatOrderId(lastSeq);
}



