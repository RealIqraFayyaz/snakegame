import Row from "./Row";

export default function Board() {
  const rows = [];
  let count = 100;

  for (let i = 0; i < 10; i++) {
    const row = [];
    for (let j = 0; j < 10; j++) {
      row.push(count--);
    }
    rows.push(row);
  }

  return (
    <div>
      {rows.map((row, index) => (
        <Row key={index} numbers={row} reverse={index % 2 !== 0} />
      ))}
    </div>
  );
}