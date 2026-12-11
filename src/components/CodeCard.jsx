export function CodeCard({ code, onCopy }) {
  return (
    <div className="card">
      <img src={code.qr} />
      <div className="copy" onClick={() => onCopy(code.value)}>Copy</div>
      <input placeholder="Search codes" />
    </div>
  );
}
