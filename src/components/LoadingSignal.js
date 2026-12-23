export default function LoadingSignal({ inline = false }) {
  const signal = (
    <span className="loading-signal" aria-hidden="true">
      <i /><i /><i />
    </span>
  );

  return inline ? <div className="showcase-room-loading">{signal}</div> : (
    <div className="site-route-loading" role="status">
      {signal}
      <span>Loading page…</span>
    </div>
  );
}
