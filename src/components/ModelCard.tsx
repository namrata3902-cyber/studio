import Link from 'next/link';
import Image from 'next/image';
import type { Model } from '@/lib/models';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight } from 'lucide-react';

interface ModelCardProps {
  model: Model;
  aiHint: string;
}

export default function ModelCard({ model, aiHint }: ModelCardProps) {
  return (
    <Card className="flex flex-col overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <CardHeader className="p-0 border-b">
        <Link href={`/models/${model.id}`} className="block aspect-[3/2] w-full">
          <Image
            src={model.imageUrl}
            alt={model.title}
            width={600}
            height={400}
            className="w-full h-full object-cover"
            data-ai-hint={aiHint}
          />
        </Link>
      </CardHeader>
      <CardContent className="flex-1 p-4">
        <Link href={`/models/${model.id}`} className="block">
          <h3 className="text-lg font-semibold hover:text-primary transition-colors">{model.title}</h3>
        </Link>
        <div className="mt-2 flex flex-wrap gap-2">
          {model.tags.slice(0, 3).map((tag) => (
            <Badge key={tag} variant="secondary">{tag}</Badge>
          ))}
          {model.tags.length > 3 && (
            <Badge variant="outline">+{model.tags.length - 3}</Badge>
          )}
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Link href={`/models/${model.id}`} className="flex items-center text-sm font-medium text-primary hover:underline">
          View Details
          <ArrowRight className="ml-1 h-4 w-4" />
        </Link>
      </CardFooter>
    </Card>
  );
}
