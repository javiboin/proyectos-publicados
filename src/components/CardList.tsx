import React from 'react';
import { Card } from './Card';
import styles from './CardList.module.css';

type CardData = {
  image: string;
  title: string;
  description: string;
};

const cards: CardData[] = [
  {
    image: 'https://picsum.photos/seed/1/300/180',
    title: 'Card One',
    description: 'Explora el maravilloso mundo de la tecnología con este contenido fascinante.',
  },
  {
    image: 'https://picsum.photos/seed/2/300/180',
    title: 'Card Two',
    description: 'Descubre cómo los patrones de diseño pueden transformar tus proyectos.',
  },
  {
    image: 'https://picsum.photos/seed/3/300/180',
    title: 'Card Three',
    description: 'Sumérgete en la experiencia de una UI premium y fluida.',
  },
  {
    image: 'https://picsum.photos/seed/4/300/180',
    title: 'Card Four',
    description: 'Ejemplos de código elegantes que combinan forma y función.',
  },
  {
    image: 'https://picsum.photos/seed/5/300/180',
    title: 'Card Five',
    description: 'Aprovecha las mejores prácticas de desarrollo para un futuro brillante.',
  },
];

export const CardList: React.FC = () => (
  <div className={styles.grid}>
    {cards.map((c, idx) => (
      <Card key={idx} image={c.image} title={c.title} description={c.description} />
    ))}
  </div>
);
