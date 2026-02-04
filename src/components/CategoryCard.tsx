import { Category } from '../data/types';

const CategoryCard = ({ name, accent }: Category) => {
  return (
    <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-4 transition hover:-translate-y-1 hover:border-white/30">
      <div className={`absolute inset-0 opacity-0 transition group-hover:opacity-100 bg-gradient-to-br ${accent}`} />
      <div className="relative z-10 flex items-center justify-between">
        <div>
          <div className="mb-3 h-12 w-12 rounded-2xl bg-white/10" />
          <p className="text-sm font-semibold text-white">{name}</p>
          <p className="text-xs text-slate-300">Смотреть →</p>
        </div>
        <span className="text-2xl text-white/70">➜</span>
      </div>
    </div>
  );
};

export default CategoryCard;
