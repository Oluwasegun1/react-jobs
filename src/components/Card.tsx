import React, { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
}

const Card: React.FC<CardProps> = ({
  children,
  className = "bg-white border-slate-200",
}) => {
  return (
    <div
      className={`rounded-2xl border p-7 shadow-sm transition hover:shadow-md ${className}`}
    >
      {children}
    </div>
  );
};

export default Card;
