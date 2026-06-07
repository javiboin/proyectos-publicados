import React from 'react';
import styles from './Card.module.css';

type CardProps = {
  image: string;
  title: string;
  description: string;
};

export const Card: React.FC<CardProps> = ({ image, title, description }) => {
  return (
    <div className={styles.card}>
      <img src={image} alt={title} className={styles.cardImage} />
      <h3 className={styles.cardTitle}>{title}</h3>
      <p className={styles.cardDesc}>{description}</p>
    </div>
  );
};
