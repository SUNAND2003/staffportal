export default function Button({ text }) {
  return (
    <button className="bg-[#1A459D] hover:bg-[#15377E] text-white px-6 py-3 rounded-2xl font-semibold transition">
      {text}
    </button>
  )
}