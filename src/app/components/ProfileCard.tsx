import { ImageWithFallback } from './figma/ImageWithFallback';

interface ProfileCardProps {
  name: string;
  age: number;
  imageUrl: string;
  onClick?: (rect: DOMRect) => void;
}

export function ProfileCard({ name, age, imageUrl, onClick }: ProfileCardProps) {
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (onClick) {
      const rect = e.currentTarget.getBoundingClientRect();
      onClick(rect);
    }
  };

  return (
    <button
      onClick={handleClick}
      className="relative rounded-xl overflow-hidden aspect-[3/4] w-full text-left"
    >
      <ImageWithFallback
        src={imageUrl}
        alt={name}
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/60 p-[0px]" />
      <div className="absolute bottom-3 left-3 text-white">
        <p className="drop-shadow-lg text-[28px]">
          {name}, {age}
        </p>
      </div>
    </button>
  );
}
