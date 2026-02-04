import React, { useMemo, useState } from 'react';
import Button from '../components/Button';
import FilterChip from '../components/FilterChip';
import Header from '../components/Header';
import CategoryCard from '../components/CategoryCard';
import ListingCard from '../components/ListingCard';
import { categories } from '../data/categories';
import { listings } from '../data/listings';
import { cn } from '../utils/cn';

const quickFilters = ['С доставкой', 'До 1000 ₽', 'Сегодня', 'Новое', 'Скидки'];
const tabs = ['Рядом', 'По городу', 'По России'];

const Home = () => {
  const [query, setQuery] = useState('');
  const [city, setCity] = useState('Все города');
  const [category, setCategory] = useState('Все категории');
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [activeTab, setActiveTab] = useState(tabs[0]);
  const [visibleCount, setVisibleCount] = useState(8);

  const cityOptions = useMemo(() => {
    const unique = Array.from(new Set(listings.map((item) => item.city)));
    return ['Все города', ...unique];
  }, []);

  const categoryOptions = useMemo(() => {
    const names = categories.map((item) => item.name);
    return ['Все категории', ...names];
  }, []);

  const filteredListings = useMemo(() => {
    return listings.filter((item) => {
      const matchesQuery = item.title.toLowerCase().includes(query.toLowerCase());
      const matchesCity = city === 'Все города' || item.city === city;
      const matchesCategory = category === 'Все категории' || item.category === category;
      return matchesQuery && matchesCity && matchesCategory;
    });
  }, [query, city, category]);

  const visibleListings = filteredListings.slice(0, visibleCount);

  const handleToggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const updated = new Set(prev);
      if (updated.has(id)) {
        updated.delete(id);
      } else {
        updated.add(id);
      }
      return updated;
    });
  };

  return (
    <div className="min-h-screen pb-16 text-white">
      <Header
        query={query}
        city={city}
        category={category}
        cities={cityOptions}
        categories={categoryOptions}
        onQueryChange={setQuery}
        onCityChange={setCity}
        onCategoryChange={setCategory}
      />

      <main className="mx-auto flex max-w-6xl flex-col gap-16 px-4">
        <section className="-mt-4 flex flex-wrap gap-3">
          {quickFilters.map((filter, index) => (
            <FilterChip key={filter} label={filter} active={index === 0} />
          ))}
        </section>

        <section className="grid gap-8 rounded-[32px] border border-white/10 bg-white/5 p-8 lg:grid-cols-[1.2fr_1fr]">
          <div className="space-y-6">
            <div className="space-y-3">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand.magenta/70">
                Маркетплейс рядом
              </p>
              <h1 className="text-3xl font-bold leading-tight md:text-4xl">
                Покупай и продавай всё — быстро, ярко, по делу.
              </h1>
              <p className="text-base text-slate-200">
                Frinby собирает локальные объявления, помогает торговаться в чате и быстро
                находить нужное в своём районе.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button>Найти товары</Button>
              <Button variant="secondary">Разместить объявление</Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {['Объявления рядом', 'Чат', 'Категории'].map((badge) => (
                <span
                  key={badge}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-200"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>
          <div className="relative flex items-center justify-center">
            <div className="grid w-full gap-4">
              <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-brand.purple/30 via-brand.blue/20 to-transparent p-6">
                <p className="text-sm text-slate-200">Сделки без стресса</p>
                <p className="mt-2 text-2xl font-bold">+124k активных объявлений</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-brand.magenta/30 via-brand.orange/30 to-transparent p-6">
                <p className="text-sm text-slate-200">Срочные предложения</p>
                <p className="mt-2 text-2xl font-bold">до -40% сегодня</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-brand.green/30 via-brand.blue/20 to-transparent p-6">
                <p className="text-sm text-slate-200">Доставка за час</p>
                <p className="mt-2 text-2xl font-bold">по Москве и МО</p>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Категории</p>
              <h2 className="text-2xl font-bold">Что ищете сегодня?</h2>
            </div>
            <Button variant="ghost">Все категории →</Button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((item) => (
              <CategoryCard key={item.id} {...item} />
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-bold">Новые объявления рядом</h2>
              <p className="text-sm text-slate-400">Обновляется в реальном времени</p>
            </div>
            <div className="flex gap-2 rounded-full border border-white/10 bg-white/5 p-1">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={cn(
                    'rounded-full px-4 py-2 text-sm font-semibold transition',
                    activeTab === tab
                      ? 'bg-white/15 text-white'
                      : 'text-slate-300 hover:text-white'
                  )}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {visibleListings.map((listing) => (
              <ListingCard
                key={listing.id}
                listing={listing}
                isFavorite={favorites.has(listing.id)}
                onToggleFavorite={handleToggleFavorite}
              />
            ))}
          </div>
          <div className="flex justify-center">
            <Button
              variant="secondary"
              onClick={() => setVisibleCount((prev) => Math.min(prev + 4, filteredListings.length))}
              disabled={visibleCount >= filteredListings.length}
              className={cn(visibleCount >= filteredListings.length && 'opacity-40')}
            >
              Показать ещё
            </Button>
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-[28px] border border-white/10 bg-gradient-to-br from-brand.purple/30 via-brand.magenta/25 to-transparent p-8">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-200">Продай быстро</p>
            <h3 className="mt-3 text-2xl font-bold">Продай за 60 секунд. Серьёзно.</h3>
            <div className="mt-6 grid gap-3">
              {[
                'Сфотографируй товар',
                'Укажи цену',
                'Опубликуй объявление',
                'Договорись о сделке'
              ].map((step, index) => (
                <div
                  key={step}
                  className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-sm font-bold">
                    {index + 1}
                  </span>
                  <p className="text-sm text-white">{step}</p>
                </div>
              ))}
            </div>
            <Button className="mt-6">Разместить</Button>
          </div>
          <div className="rounded-[28px] border border-white/10 bg-gradient-to-br from-brand.blue/30 via-brand.green/20 to-transparent p-8">
            <p className="text-sm uppercase tracking-[0.3em] text-slate-200">Безопасность</p>
            <h3 className="mt-3 text-2xl font-bold">Frinby делает сделки спокойнее</h3>
            <ul className="mt-6 space-y-3 text-sm text-slate-200">
              <li className="flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-brand.green" />
                Чат с быстрыми шаблонами ответа
              </li>
              <li className="flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-brand.green" />
                Профили с рейтингами и историей
              </li>
              <li className="flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-brand.green" />
                Значки доверия и проверенные продавцы
              </li>
              <li className="flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-brand.green" />
                Модерация и защита от фейков
              </li>
            </ul>
            <Button variant="secondary" className="mt-6">
              Узнать больше
            </Button>
          </div>
        </section>

        <section className="rounded-[28px] border border-white/10 bg-gradient-to-r from-brand.purple/30 via-brand.blue/20 to-brand.green/20 p-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="space-y-3">
              <h3 className="text-2xl font-bold">Frinby в телефоне — удобнее всего</h3>
              <p className="text-sm text-slate-200">
                Отслеживай избранное, общайся в чате и получай персональные рекомендации.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              {['App Store', 'Google Play', 'QR'].map((item) => (
                <button
                  key={item}
                  className="rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm font-semibold text-white"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="space-y-4">
          <h3 className="text-2xl font-bold">Вопросы и ответы</h3>
          <div className="space-y-3">
            {[
              {
                question: 'Как разместить объявление?',
                answer: 'Нажмите “Разместить”, добавьте фото, цену и описание — публикация займёт минуту.'
              },
              {
                question: 'Есть ли доставка?',
                answer: 'Да, поддерживаем доставку по Москве и всей России через партнёров.'
              },
              {
                question: 'Как защититься от мошенников?',
                answer: 'Используйте чат, профили с рейтингами и не переводите деньги вне платформы.'
              },
              {
                question: 'Сколько стоит размещение?',
                answer: 'Базовое размещение бесплатное, платные пакеты доступны для продвижения.'
              }
            ].map((item) => (
              <details
                key={item.question}
                className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4"
              >
                <summary className="cursor-pointer text-sm font-semibold text-white">
                  {item.question}
                </summary>
                <p className="mt-3 text-sm text-slate-200">{item.answer}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className="mt-16 border-t border-white/10 bg-slate-950/80">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: 'Frinby',
              links: ['О проекте', 'Работа в Frinby', 'Новости', 'Партнёры']
            },
            {
              title: 'Компания',
              links: ['Команда', 'Блог', 'Пресса', 'Контакты']
            },
            {
              title: 'Помощь',
              links: ['Поддержка', 'Безопасность', 'Правила', 'Доставка']
            },
            {
              title: 'Документы',
              links: ['Пользовательское соглашение', 'Политика конфиденциальности', 'Cookies']
            }
          ].map((column) => (
            <div key={column.title} className="space-y-3">
              <h4 className="text-sm font-semibold text-white">{column.title}</h4>
              <ul className="space-y-2 text-sm text-slate-400">
                {column.links.map((link) => (
                  <li key={link}>{link}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-white/10 py-4 text-center text-xs text-slate-500">
          © 2024 Frinby — маркетплейс рядом. Все права защищены.
        </div>
      </footer>
    </div>
  );
};

export default Home;
