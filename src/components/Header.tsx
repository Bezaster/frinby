import React from 'react';
import Button from './Button';
import { cn } from '../utils/cn';

type HeaderProps = {
  query: string;
  city: string;
  category: string;
  cities: string[];
  categories: string[];
  onQueryChange: (value: string) => void;
  onCityChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
};

const Header = ({
  query,
  city,
  category,
  cities,
  categories,
  onQueryChange,
  onCityChange,
  onCategoryChange
}: HeaderProps) => {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10">
            <img src="/frinby-logo.png" alt="Frinby" className="h-8 w-8" />
          </div>
          <div>
            <p className="text-lg font-bold">Frinby</p>
            <p className="text-xs text-slate-400">Маркетплейс рядом</p>
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-3 lg:flex-row lg:items-center lg:justify-center">
          <div className="flex flex-1 items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 py-2">
            <span className="text-lg">🔍</span>
            <input
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              placeholder="Я ищу..."
              className="w-full bg-transparent text-sm text-white placeholder:text-slate-500 focus:outline-none"
            />
          </div>
          <div className="flex flex-1 gap-2">
            <select
              value={city}
              onChange={(event) => onCityChange(event.target.value)}
              className={cn(
                'w-full rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white',
                'focus:outline-none'
              )}
            >
              {cities.map((item) => (
                <option key={item} value={item} className="bg-slate-900 text-white">
                  {item}
                </option>
              ))}
            </select>
            <select
              value={category}
              onChange={(event) => onCategoryChange(event.target.value)}
              className={cn(
                'w-full rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white',
                'focus:outline-none'
              )}
            >
              {categories.map((item) => (
                <option key={item} value={item} className="bg-slate-900 text-white">
                  {item}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-sm">
          <button className="rounded-full border border-white/10 px-4 py-2 text-slate-200 hover:border-white/30">
            Сообщения
          </button>
          <button className="rounded-full border border-white/10 px-4 py-2 text-slate-200 hover:border-white/30">
            Избранное
          </button>
          <button className="rounded-full border border-white/10 px-4 py-2 text-slate-200 hover:border-white/30">
            Войти
          </button>
          <Button>Разместить</Button>
        </div>
      </div>
    </header>
  );
};

export default Header;
