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
    image: 'https://picsum.photos/seed/5/300/180',
    title: '//1// Portfolio de Desarrollador',
    description: 'Mi portfolio como Desarrollador.',
  },
  {
    image: 'https://picsum.photos/seed/1/300/180',
    title: '//2// Guitar Scales',
    description: 'Aprende escalas! No importa la afinación.',
  },
  {
    image: 'https://picsum.photos/seed/2/300/180',
    title: '//3// Carrito de compras',
    description: 'Carrito de compras consumiendo una API.',
  },
  {
    image: 'https://picsum.photos/seed/3/300/180',
    title: '//4// Gestor de Tareas',
    description: 'Marca tus tareas y avanza con tu dia.',
  },
  {
    image: 'https://picsum.photos/seed/4/300/180',
    title: '//5// Buscador de Películas',
    description: 'Buscador de Películas consumiendo una API.',
  },
  {
    image: 'https://picsum.photos/seed/6/300/180',
    title: '//6// App del Clima',
    description: 'App del Clima consumiendo una API.',
  },
  {
    image: 'https://picsum.photos/seed/7/300/180',
    title: '//7// Landing Page Javiboin',
    description: 'Landing page en HTML, CSS y JS Vanilla.',
  },
  {
    image: 'https://picsum.photos/seed/8/300/180',
    title: '//8// App Red Social JS',
    description: 'Red social en JS Vanilla.',
  },
  {
    image: 'https://picsum.photos/seed/9/300/180',
    title: '//9// Express - Heroes de la Programación',
    description: 'App en express con plantillas EJS',
  },
  {
    image: 'https://picsum.photos/seed/10/300/180',
    title: '//10// Express - Bandas de Rock',
    description: 'App en express con plantillas EJS',
  },
  {
    image: 'https://picsum.photos/seed/11/300/180',
    title: '//11// Acamica Proyecto Final',
    description: 'Trabajo final Backend de restaurant',
  },
  {
    image: 'https://picsum.photos/seed/12/300/180',
    title: '//12// Alkemy Proyecto Final',
    description: 'Trabajo final de la Carrera de Desarrollador Backend con Node.',
  },
];

export const CardList: React.FC = () => (
  <div className={styles.grid}>
    {cards.map((c, idx) => (
      <Card key={idx} image={c.image} title={c.title} description={c.description} />
    ))}
  </div>
);
