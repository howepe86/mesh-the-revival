import { Badge } from './ui/badge';

interface GroupCardProps {
  title: string;
  neighborhood: string;
  description: string;
  tags: string[];
}

export function GroupCard({ title, neighborhood, description, tags }: GroupCardProps) {
  return (
    <div className="px-4 pt-2 pb-2">
      <p className="text-foreground mb-2">{description}</p>
      <div className="flex gap-2 flex-wrap">
        {tags.map((tag, index) => (
          <Badge
            key={index}
            variant="secondary"
            className={`px-3 py-1 rounded-full ${
              tag === 'Dinner'
                ? 'bg-[#E8E8F0] text-foreground'
                : tag === 'Exercise'
                ? 'bg-[#E8F4E8] text-foreground'
                : 'bg-[#F4E8F0] text-foreground'
            }`}
          >
            {tag}
          </Badge>
        ))}
      </div>
    </div>
  );
}
