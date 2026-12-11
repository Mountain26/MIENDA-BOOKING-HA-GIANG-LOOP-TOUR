export default function Loading() {
  return (
    <div
      className="travel-container"
      role="status"
      aria-live="polite"
      style={{ paddingTop: 70, paddingBottom: 70 }}
    >
      <p>Đang chuẩn bị hành trình / Preparing your journey…</p>
      <div className="travel-skeleton" />
      <div className="travel-skeleton" />
    </div>
  );
}
