import Badge from './Badge';
import { Listing } from '../data/types';
import { cn } from '../utils/cn';

const tagToneMap: Record<string, 'purple' | 'green' | 'orange' | 'blue'> = {
  Новое: 'green',
  'Б/у': 'orange',
  Доставка: 'blue',
  Проверенный: 'purple'
};

type ListingCardProps = {
  listing: Listing;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
};

const ListingCard = ({ listing, isFavorite, onToggleFavorite }: ListingCardProps) => {
  return (
    <div className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/5 transition hover:-translate-y-1 hover:border-white/25">
      <div className="relative h-40 w-full overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-brand.blue/30 via-brand.purple/40 to-brand.magenta/40" />
        <button
          onClick={() => onToggleFavorite(listing.id)}
          className={cn(
            'absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border text-lg transition',
            isFavorite
              ? 'border-brand.magenta/70 bg-brand.magenta/30 text-white'
              : 'border-white/20 bg-white/10 text-white/70 hover:border-white/40'
          )}
        >
          {isFavorite ? '♥' : '♡'}
        </button>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div>
          <p className="text-lg font-semibold text-white">{listing.price}</p>
          <p className="text-sm text-slate-200">{listing.title}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {listing.tags.map((tag) => (
            <Badge key={tag} label={tag} tone={tagToneMap[tag]} />
          ))}
        </div>
        <div className="mt-auto flex items-center justify-between text-xs text-slate-400">
          <span>{listing.city}</span>
          <span>{listing.time}</span>
        </div>
      </div>
    </div>
  );
};

export default ListingCard;
