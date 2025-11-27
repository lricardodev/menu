import React from "react";

interface SectionTitleProps {
  title: string;
  subtitle?: string;
}

export const SectionTitle: React.FC<SectionTitleProps> = ({
  title,
  subtitle,
}) => {
  return (
    <div className="mb-10 mt-16 text-center">
      <h2 className="font-serif text-4xl md:text-5xl text-[#EDEDED] mb-3 tracking-wide drop-shadow-sm">
        {title}
      </h2>
      {subtitle && (
        <p className="font-sans text-[#EDEDED]/60 text-xs md:text-sm uppercase tracking-[0.2em] font-light">
          {subtitle}
        </p>
      )}
      <div className="w-16 h-[1px] bg-gradient-to-r from-transparent via-[#C5A059]/50 to-transparent mx-auto mt-6" />
    </div>
  );
};
