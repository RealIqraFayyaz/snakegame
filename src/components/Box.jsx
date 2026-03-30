export default function Box({ number, isPink }) {
  return (
    <div className={`box ${isPink ? "pink" : ""}`}>
      {number}
    </div>
  );
}