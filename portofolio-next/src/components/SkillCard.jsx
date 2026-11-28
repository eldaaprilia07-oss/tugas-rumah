export default function SkillCard({ nama, level }) {
  return (
    <div className="bg-white p-5 rounded-xl shadow-sm border">
      <h3 className="text-lg font-bold text-utama">{nama}</h3>
      <p className="text-gray-600 mt-2">Level: {level}</p>
    </div>
  );
}
