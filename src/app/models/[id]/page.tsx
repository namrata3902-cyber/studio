import Image from 'next/image';
import { notFound } from 'next/navigation';
import { models, aiHints } from '@/lib/models';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function ModelDetailPage({ params }: { params: { id: string } }) {
  const model = models.find((m) => m.id === params.id);

  if (!model) {
    notFound();
  }
  
  const modelIndex = models.findIndex((m) => m.id === params.id);
  const aiHint = modelIndex !== -1 ? aiHints[modelIndex] : '3d model';

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-8">
        <Link href="/" className="inline-flex items-center text-sm font-medium text-primary hover:underline">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Gallery
        </Link>
      </div>
      <div className="grid md:grid-cols-5 gap-8 lg:gap-12">
        <div className="md:col-span-3">
          <div className="aspect-video overflow-hidden rounded-lg border shadow-lg">
             {/* This is a placeholder for a 3D viewer */}
            <Image
              src={model.imageUrl}
              alt={model.title}
              width={1280}
              height={720}
              className="w-full h-full object-cover"
              data-ai-hint={aiHint}
            />
          </div>
        </div>
        <div className="md:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="text-3xl font-bold">{model.title}</CardTitle>
              <div className="text-sm text-muted-foreground pt-2">{model.category}</div>
            </CardHeader>
            <CardContent>
              <p className="text-foreground/80 mb-6">{model.description}</p>
              
              <h3 className="font-semibold mb-2">Attributes</h3>
              <p className="text-sm text-muted-foreground mb-6">{model.attributes}</p>

              <h3 className="font-semibold mb-3">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {model.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">{tag}</Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

export async function generateStaticParams() {
    return models.map((model) => ({
        id: model.id,
    }));
}
