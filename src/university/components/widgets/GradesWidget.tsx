interface GradeItem {
  id: string;
  subject: string;
  grade: number;
  date: string;
}

export const GradesWidget = ({ grades }: { grades: GradeItem[] }) => (
  <div className="bg-(--accent-tertiary) border-4 border-black p-4 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-black">
    <h3 className="font-black uppercase text-sm mb-4 border-b-2 border-black pb-1">
      Últimas Notas 📝
    </h3>
    <div className="space-y-3">
      {grades.map((item) => (
        <div key={item.id} className="flex justify-between items-center group">
          <div className="flex flex-col">
            <span className="text-xs font-black uppercase truncate max-w-30">
              {item.subject}
            </span>
            <span className="text-[9px] font-bold opacity-60 italic">{item.date}</span>
          </div>
          <div className="text-xl font-black border-2 border-black bg-white px-2 group-hover:scale-110 transition-transform">
            {item.grade}
          </div>
        </div>
      ))}
    </div>
  </div>
);