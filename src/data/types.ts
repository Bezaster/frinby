export type ListingTag = 'Новое' | 'Б/у' | 'Доставка' | 'Проверенный';

export type Listing = {
  id: string;
  title: string;
  price: string;
  city: string;
  category: string;
  tags: ListingTag[];
  time: string;
};

export type Category = {
  id: string;
  name: string;
  accent: string;
};
