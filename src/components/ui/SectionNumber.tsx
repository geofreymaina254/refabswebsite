export default function SectionNumber({ number, label }: { number: string; label: string }) {
  return (
    <div className="mb-[26px] text-[9px] font-medium leading-[normal] tracking-[.18em] text-[#8c969d]">
      {number} <span className="mx-[10px] text-orange">/</span> {label}
    </div>
  )
}
