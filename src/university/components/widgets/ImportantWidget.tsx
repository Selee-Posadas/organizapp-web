
export const ImportantWidget = ({ title, content }: { title: string, content: string }) => (
  <div className="bg-(--accent-primary) border-4 border-black p-4 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transform -rotate-1 hover:rotate-0 transition-transform">
    <div className="flex items-center gap-2 mb-2 border-b-2 border-black pb-1">
      <span className="text-lg">📌</span>
      <h3 className="font-black uppercase text-sm italic">{title}</h3>
    </div>
    <p className="text-xs font-bold leading-tight">{content}</p>
  </div>
);