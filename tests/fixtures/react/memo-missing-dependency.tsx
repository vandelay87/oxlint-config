import { useMemo } from "react";

export const Total = ({ prices, tax }: { prices: number[]; tax: number }) => {
  const total = useMemo(() => prices.reduce((sum, price) => sum + price, 0) * tax, [prices]);
  return <p>{total}</p>;
};
