import { cn } from '../utils/cn';

type FilterChipProps = {
  label: string;
  active?: boolean;
};

const FilterChip = ({ label, active }: FilterChipProps) => {
  return (
    <button
      className={cn(
        'rounded-full border px-4 py-2 text-sm font-medium transition',
        active
          ? 'border-brand.magenta/60 bg-brand.magenta/20 text-white'
          : 'border-white/10 bg-white/5 text-slate-200 hover:border-white/30 hover:bg-white/10'
      )}
    >
      {label}
    </button>
  );
};

export default FilterChip;
