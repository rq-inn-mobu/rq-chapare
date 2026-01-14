function buildDamageExpression(input) {
  if (!input) return "";

  const { hasDb, diceType, diceCount, flatBonus } = input;

  let expr = `${diceCount}${diceType}`;

  if (flatBonus) {
    expr += flatBonus > 0 ? `+${flatBonus}` : flatBonus;
  }

  return expr;
}
