
import React from 'react';

interface CardProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

const Card: React.FC<CardProps> = ({ title, children, className }) => {
  return (
    <div className={`bg-brand-secondary rounded-xl shadow-2xl p-6 flex flex-col ${className}`}>
      <h2 className="text-xl font-bold text-brand-primary mb-4">{title}</h2>
      <div className="flex-grow">
        {children}
      </div>
    </div>
  );
};

export default Card;
