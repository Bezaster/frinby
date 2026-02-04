import { cn } from '../utils/cn';

type BadgeProps = {
  label: string;
  tone?: 'purple' | 'green' | 'orange' | 'blue' | 'slate';
};

const toneMap: Record<NonNullable<BadgeProps['tone']>, string> = {
  purple: 'bg-brand.purple/20 text-brand.purple',
  green: 'bg-brand.green/20 text-brand.green',
  orange: 'bg-brand.orange/20 text-brand.orange',
  blue: 'bg-brand.blue/20 text-brand.blue',
  slate: 'bg-white/10 text-slate-200'
};

const Badge = ({ label, tone = 'slate' }: BadgeProps) => {
  return (
    <span className={cn('rounded-full px-3 py-1 text-xs font-semibold', toneMap[tone])}>{label}</span>
  );
};

export default Badge;
