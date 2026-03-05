export const CalculateEqualSplit = (
  amount: number,
  paidBy: string,
  participants: string[]
) => {
  const splitAmount = amount / participants.length;

  const balances: any[] = [];

  participants.forEach((userId) => {
    if (userId !== paidBy) {
      balances.push({
        from: userId,
        to: paidBy,
        amount: splitAmount,
      });
    }
  });

  return balances;
};