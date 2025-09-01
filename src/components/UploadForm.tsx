'use client';

import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { getSuggestedTags } from '@/app/upload/actions';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { Wand2, X, Loader2 } from 'lucide-react';

const formSchema = z.object({
  modelFile: z.any().refine(files => files?.length === 1, 'Model file is required.'),
  title: z.string().min(3, 'Title must be at least 3 characters.'),
  description: z.string().min(10, 'Description must be at least 10 characters.'),
  category: z.string().min(1, 'Category is required.'),
  tags: z.array(z.string()).min(1, 'At least one tag is required.'),
  attributes: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

export default function UploadForm() {
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState('');
  const [suggestedTags, setSuggestedTags] = useState<string[]>([]);
  const [reasoning, setReasoning] = useState<string | null>(null);

  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: '',
      description: '',
      category: '',
      tags: [],
      attributes: '',
    },
  });

  const handleTagKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      const newTag = tagInput.trim().toLowerCase();
      if (newTag && !tags.includes(newTag)) {
        const newTags = [...tags, newTag];
        setTags(newTags);
        form.setValue('tags', newTags, { shouldValidate: true });
      }
      setTagInput('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    const newTags = tags.filter(tag => tag !== tagToRemove);
    setTags(newTags);
    form.setValue('tags', newTags, { shouldValidate: true });
  };
  
  const addSuggestedTag = (tagToAdd: string) => {
    const lowercasedTag = tagToAdd.toLowerCase();
    if (lowercasedTag && !tags.includes(lowercasedTag)) {
        const newTags = [...tags, lowercasedTag];
        setTags(newTags);
        form.setValue('tags', newTags, { shouldValidate: true });
        setSuggestedTags(suggestedTags.filter(t => t !== tagToAdd));
    }
  }

  const handleSuggestTags = () => {
    const description = form.getValues('description');
    const attributes = form.getValues('attributes') || 'Polygons: 10k, Format: .obj';
    if (!description) {
      form.setError('description', { message: 'Please enter a description to get AI suggestions.' });
      return;
    }

    startTransition(async () => {
      setReasoning(null);
      setSuggestedTags([]);
      const result = await getSuggestedTags({ description, modelAttributes: attributes });
      if (result.success && result.data) {
        setSuggestedTags(result.data.tags.filter(t => !tags.includes(t.toLowerCase())));
        setReasoning(result.data.reasoning);
        toast({ title: 'AI Suggestions Ready', description: 'Review the tags suggested by the AI assistant.' });
      } else {
        toast({ variant: 'destructive', title: 'Error', description: result.error });
      }
    });
  };

  function onSubmit(values: FormValues) {
    // NOTE: This is a placeholder. In a real app, you would handle file upload to a storage service.
    console.log({ ...values, tags, modelFile: values.modelFile[0] });
    toast({
      title: 'Upload Successful!',
      description: `Model "${values.title}" has been submitted.`,
    });
    form.reset();
    setTags([]);
    setSuggestedTags([]);
    setReasoning(null);
  }

  return (
    <Card className="w-full max-w-3xl mx-auto">
      <CardHeader>
        <CardTitle>Upload New Model</CardTitle>
        <CardDescription>Fill in the details for your new 3D model to add it to your showcase.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="modelFile"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Model File (.obj, .stl, .fbx)</FormLabel>
                  <FormControl>
                    <Input type="file" accept=".obj,.stl,.fbx" onChange={(e) => field.onChange(e.target.files)} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Model Title</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Vintage Camera" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Describe your model..." {...field} rows={5} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="attributes"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Attributes (Optional)</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Polygons: 15k, Vertices: 14k" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <div>
              <Button type="button" variant="outline" onClick={handleSuggestTags} disabled={isPending}>
                {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
                Suggest Tags with AI
              </Button>
            </div>

            {isPending && <p className="text-sm text-muted-foreground">AI is thinking...</p>}

            {suggestedTags.length > 0 && (
                <div className="space-y-2 p-4 border rounded-md bg-secondary/50">
                    <Label>AI Suggested Tags (click to add)</Label>
                    <div className="flex flex-wrap gap-2">
                        {suggestedTags.map(tag => (
                            <Badge key={tag} onClick={() => addSuggestedTag(tag)} className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors">{tag}</Badge>
                        ))}
                    </div>
                    {reasoning && <p className="text-xs text-muted-foreground pt-2"><strong>Reasoning:</strong> {reasoning}</p>}
                </div>
            )}
            
            <FormField
              control={form.control}
              name="tags"
              render={() => (
                <FormItem>
                  <FormLabel>Tags</FormLabel>
                  <FormControl>
                    <div>
                      <div className="flex flex-wrap gap-2 mb-2 min-h-[2.5rem] items-center">
                        {tags.map(tag => (
                          <Badge key={tag} variant="secondary">
                            {tag}
                            <button type="button" onClick={() => removeTag(tag)} className="ml-2 rounded-full hover:bg-destructive/20 p-0.5">
                              <X className="h-3 w-3" />
                            </button>
                          </Badge>
                        ))}
                      </div>
                      <Input
                        placeholder="Add a tag and press Enter"
                        value={tagInput}
                        onChange={(e) => setTagInput(e.target.value)}
                        onKeyDown={handleTagKeyDown}
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="category"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Category</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Props, Characters, Environments" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
              {form.formState.isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
              Upload Model
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
