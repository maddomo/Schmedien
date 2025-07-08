export function getChatKey(
  tradeItemId: string,
  fromUserId: string,
  toUserId: string
): string {
  const userIds = [fromUserId, toUserId].sort(); // Sort user IDs alphabetically
  return `${tradeItemId}_${userIds[0]}_${userIds[1]}`; // Create an order-independent key
}
