import Box from "./Box";

export default function Row({ numbers, reverse }) {
  const nums = reverse ? [...numbers].reverse() : numbers;

  return (
    <div>
      {nums.map((num, index) => (
        <Box key={index} number={num} isPink={index % 2 !== 0} />
      ))}
    </div>
  );
}