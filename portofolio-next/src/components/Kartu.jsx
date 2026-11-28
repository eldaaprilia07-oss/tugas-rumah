export default function Kartu({ judul, children }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <h2 className="mb-3 text-xl font-bold text-utama">
        {judul}
      </h2>
      <div>{children}</div>
    </div>
  );
}