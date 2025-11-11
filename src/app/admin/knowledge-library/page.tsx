
'use client';

import React from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { PlusCircle, Edit, Trash2 } from 'lucide-react';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';

const documentSchema = z.object({
  title: z.string().min(1, 'Title is required.'),
  abstract: z.string().optional(),
  url: z.string().url('Please enter a valid URL.').optional(),
  file: z.any().optional(),
  year: z.string().min(4, 'Please enter a valid year.').max(4),
  category: z.string().min(1, 'Category is required.'),
});

type DocumentFormValues = z.infer<typeof documentSchema>;

const sampleDocuments = [
  {
    id: 1,
    title: 'Advanced Ventilator Management',
    category: 'Respiratory',
    year: '2023',
    url: 'https://example.com/ventilator-management',
    abstract: 'An in-depth guide to modern ventilator techniques in the ICU.'
  },
  {
    id: 2,
    title: 'Sepsis and Septic Shock Guidelines',
    category: 'Infection Control',
    year: '2024',
    url: 'https://example.com/sepsis-guidelines',
    abstract: 'The latest Surviving Sepsis Campaign guidelines for managing sepsis.'
  },
];

function DocumentForm({
  closeDialog,
  document,
}: {
  closeDialog: () => void;
  document?: DocumentFormValues & { id: number };
}) {
  const { toast } = useToast();
  const form = useForm<DocumentFormValues>({
    resolver: zodResolver(documentSchema),
    defaultValues: document || {
      title: '',
      abstract: '',
      url: '',
      year: new Date().getFullYear().toString(),
      category: '',
    },
  });

  const onSubmit: SubmitHandler<DocumentFormValues> = (data) => {
    console.log(data);
    toast({
      title: document ? 'Document Updated' : 'Document Added',
      description: `The document "${data.title}" has been saved successfully.`,
    });
    closeDialog();
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Title</FormLabel>
              <FormControl>
                <Input placeholder="Enter document title" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="abstract"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Abstract (ข้อความนำ)</FormLabel>
              <FormControl>
                <Textarea placeholder="Enter a short abstract or prefix for the document" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="url"
          render={({ field }) => (
            <FormItem>
              <FormLabel>URL</FormLabel>
              <FormControl>
                <Input placeholder="https://example.com/document" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="text-center my-2 text-sm text-muted-foreground">OR</div>
        <FormField
          control={form.control}
          name="file"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Upload PDF File</FormLabel>
              <FormControl>
                <Input type="file" accept=".pdf" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="year"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Year</FormLabel>
                <FormControl>
                  <Input type="number" placeholder="e.g., 2024" {...field} />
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
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="respiratory">Respiratory</SelectItem>
                    <SelectItem value="cardiovascular">Cardiovascular</SelectItem>
                    <SelectItem value="neurology">Neurology</SelectItem>
                    <SelectItem value="infection-control">Infection Control</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <DialogFooter className="pt-4">
          <DialogClose asChild>
            <Button type="button" variant="outline">
              Cancel
            </Button>
          </DialogClose>
          <Button type="submit" disabled={form.formState.isSubmitting}>
            {form.formState.isSubmitting ? 'Saving...' : 'Save Document'}
          </Button>
        </DialogFooter>
      </form>
    </Form>
  );
}


export default function ManageKnowledgeLibraryPage() {
  const [open, setOpen] = React.useState(false);
  const [editingDocument, setEditingDocument] = React.useState<any>(undefined);

  const handleEdit = (doc: any) => {
    setEditingDocument(doc);
    setOpen(true);
  };
  
  const handleAddNew = () => {
    setEditingDocument(undefined);
    setOpen(true);
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-start">
          <div>
            <CardTitle>Manage Knowledge Library</CardTitle>
            <CardDescription>
              Add, edit, and delete knowledge library resources.
            </CardDescription>
          </div>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button onClick={handleAddNew}>
                <PlusCircle className="mr-2 h-4 w-4" />
                Add Document
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[625px]">
              <DialogHeader>
                <DialogTitle>{editingDocument ? 'Edit Document' : 'Add New Document'}</DialogTitle>
              </DialogHeader>
              <DocumentForm closeDialog={() => setOpen(false)} document={editingDocument} />
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Title</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Year</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sampleDocuments.map((doc) => (
              <TableRow key={doc.id}>
                <TableCell className="font-medium">
                  {doc.abstract && <span className="text-muted-foreground block text-xs">{doc.abstract}</span>}
                  {doc.title}
                </TableCell>
                <TableCell>{doc.category}</TableCell>
                <TableCell>{doc.year}</TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="icon" onClick={() => handleEdit(doc)}>
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
