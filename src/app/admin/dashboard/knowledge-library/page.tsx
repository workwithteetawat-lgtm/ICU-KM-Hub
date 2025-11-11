
'use client';

import React from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { PlusCircle, Edit, Trash2, Settings } from 'lucide-react';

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
  title: z.string().min(1, 'จำเป็นต้องใส่ชื่อเรื่อง'),
  abstract: z.string().optional(),
  url: z.string().url('โปรดป้อน URL ที่ถูกต้อง').optional(),
  file: z.any().optional(),
  year: z.string().min(4, 'โปรดป้อนปีที่ถูกต้อง').max(4, 'โปรดป้อนปีที่ถูกต้อง'),
  category: z.string().min(1, 'จำเป็นต้องเลือกหมวดหมู่'),
}).refine(data => data.url || (data.file && data.file.length > 0), {
  message: "โปรดใส่ URL หรืออัปโหลดไฟล์",
  path: ["url"],
});

type DocumentFormValues = z.infer<typeof documentSchema>;

const sampleDocuments = [
  {
    id: 1,
    title: 'Advanced Ventilator Management',
    category: 'ระบบทางเดินหายใจ',
    year: '2023',
    url: 'https://example.com/ventilator-management',
    abstract: 'An in-depth guide to modern ventilator techniques in the ICU.'
  },
  {
    id: 2,
    title: 'Sepsis and Septic Shock Guidelines',
    category: 'การควบคุมการติดเชื้อ',
    year: '2024',
    url: 'https://example.com/sepsis-guidelines',
    abstract: 'The latest Surviving Sepsis Campaign guidelines for managing sepsis.'
  },
];

const initialCategories = [
  { id: 'respiratory', name: 'ระบบทางเดินหายใจ' },
  { id: 'cardiovascular', name: 'ระบบหัวใจและหลอดเลือด' },
  { id: 'neurology', name: 'ระบบประสาท' },
  { id: 'infection-control', name: 'การควบคุมการติดเชื้อ' },
];

function CategoryManager({ categories, setCategories }: { categories: { id: string, name: string }[], setCategories: React.Dispatch<React.SetStateAction<{ id: string, name: string }[]>> }) {
  const [newCategory, setNewCategory] = React.useState('');
  const [editingCategory, setEditingCategory] = React.useState<{ id: string, name: string } | null>(null);
  const { toast } = useToast();

  const handleAddCategory = () => {
    if (newCategory.trim() === '') {
      toast({ variant: 'destructive', title: 'ชื่อหมวดหมู่ว่างเปล่า' });
      return;
    }
    const newId = newCategory.toLowerCase().replace(/\s+/g, '-');
    if (categories.some(cat => cat.id === newId)) {
      toast({ variant: 'destructive', title: 'มีหมวดหมู่นี้อยู่แล้ว' });
      return;
    }
    setCategories([...categories, { id: newId, name: newCategory }]);
    setNewCategory('');
    toast({ title: 'เพิ่มหมวดหมู่แล้ว' });
  };
  
  const handleUpdateCategory = () => {
    if (!editingCategory || editingCategory.name.trim() === '') {
        toast({ variant: 'destructive', title: 'ชื่อหมวดหมู่ว่างเปล่า' });
        return;
    }
    setCategories(categories.map(cat => cat.id === editingCategory.id ? editingCategory : cat));
    setEditingCategory(null);
    toast({ title: 'อัปเดตหมวดหมู่แล้ว' });
  }

  const handleDeleteCategory = (id: string) => {
    setCategories(categories.filter(cat => cat.id !== id));
    toast({ title: 'ลบหมวดหมู่แล้ว' });
  };

  return (
    <div className="space-y-4">
      <div>
        <h4 className="font-medium mb-2">เพิ่มหมวดหมู่ใหม่</h4>
        <div className="flex gap-2">
          <Input 
            value={newCategory} 
            onChange={(e) => setNewCategory(e.target.value)} 
            placeholder="ชื่อหมวดหมู่ใหม่"
          />
          <Button onClick={handleAddCategory}>เพิ่ม</Button>
        </div>
      </div>
      <div className="space-y-2">
        <h4 className="font-medium">หมวดหมู่ที่มีอยู่</h4>
        {categories.map(cat => (
          <div key={cat.id} className="flex items-center gap-2 p-2 border rounded-md">
            {editingCategory?.id === cat.id ? (
              <Input 
                value={editingCategory.name} 
                onChange={(e) => setEditingCategory({ ...editingCategory, name: e.target.value })}
                className="flex-1"
              />
            ) : (
              <span className="flex-1">{cat.name}</span>
            )}
            {editingCategory?.id === cat.id ? (
              <Button size="sm" onClick={handleUpdateCategory}>บันทึก</Button>
            ) : (
              <Button size="icon" variant="ghost" onClick={() => setEditingCategory(cat)}>
                <Edit className="h-4 w-4" />
              </Button>
            )}
            <Button size="icon" variant="ghost" className="text-destructive hover:text-destructive" onClick={() => handleDeleteCategory(cat.id)}>
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}


function DocumentForm({
  closeDialog,
  document,
  categories
}: {
  closeDialog: () => void;
  document?: DocumentFormValues & { id: number };
  categories: { id: string, name: string }[];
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
      title: document ? 'อัปเดตเอกสารแล้ว' : 'เพิ่มเอกสารแล้ว',
      description: `เอกสาร "${data.title}" ถูกบันทึกเรียบร้อยแล้ว`,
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
              <FormLabel>ชื่อเรื่อง</FormLabel>
              <FormControl>
                <Input placeholder="กรอกชื่อเรื่องเอกสาร" {...field} />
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
              <FormLabel>ข้อความนำ</FormLabel>
              <FormControl>
                <Textarea placeholder="กรอกข้อความนำสั้นๆ สำหรับเอกสาร" {...field} />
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
        <div className="text-center my-2 text-sm text-muted-foreground">หรือ</div>
        <FormField
          control={form.control}
          name="file"
          render={({ field }) => (
            <FormItem>
              <FormLabel>อัปโหลดไฟล์ PDF</FormLabel>
              <FormControl>
                <Input type="file" accept=".pdf" {...field} value={undefined} />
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
                <FormLabel>ปี (ค.ศ.)</FormLabel>
                <FormControl>
                  <Input type="number" placeholder="เช่น 2024" {...field} />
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
                <FormLabel>หมวดหมู่</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="เลือกหมวดหมู่" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    {categories.map(cat => (
                      <SelectItem key={cat.id} value={cat.name}>{cat.name}</SelectItem>
                    ))}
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
              ยกเลิก
            </Button>
          </DialogClose>
          <Button type="submit" disabled={form.formState.isSubmitting}>
            {form.formState.isSubmitting ? 'กำลังบันทึก...' : 'บันทึกเอกสาร'}
          </Button>
        </DialogFooter>
      </form>
    </Form>
  );
}


export default function ManageKnowledgeLibraryPage() {
  const [documentDialogOpen, setDocumentDialogOpen] = React.useState(false);
  const [categoryDialogOpen, setCategoryDialogOpen] = React.useState(false);
  const [editingDocument, setEditingDocument] = React.useState<any>(undefined);
  const [categories, setCategories] = React.useState(initialCategories);

  const handleEdit = (doc: any) => {
    setEditingDocument(doc);
    setDocumentDialogOpen(true);
  };
  
  const handleAddNew = () => {
    setEditingDocument(undefined);
    setDocumentDialogOpen(true);
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-start">
          <div>
            <CardTitle>จัดการคลังความรู้</CardTitle>
            <CardDescription>
              เพิ่ม, แก้ไข, และลบข้อมูลในคลังความรู้
            </CardDescription>
          </div>
          <div className="flex gap-2">
            <Dialog open={categoryDialogOpen} onOpenChange={setCategoryDialogOpen}>
              <DialogTrigger asChild>
                <Button variant="outline">
                  <Settings className="mr-2 h-4 w-4" />
                  จัดการหมวดหมู่
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>จัดการหมวดหมู่เอกสาร</DialogTitle>
                </DialogHeader>
                <CategoryManager categories={categories} setCategories={setCategories} />
              </DialogContent>
            </Dialog>

            <Dialog open={documentDialogOpen} onOpenChange={setDocumentDialogOpen}>
              <DialogTrigger asChild>
                <Button onClick={handleAddNew}>
                  <PlusCircle className="mr-2 h-4 w-4" />
                  เพิ่มเอกสาร
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[625px]">
                <DialogHeader>
                  <DialogTitle>{editingDocument ? 'แก้ไขเอกสาร' : 'เพิ่มเอกสารใหม่'}</DialogTitle>
                </DialogHeader>
                <DocumentForm 
                  closeDialog={() => setDocumentDialogOpen(false)} 
                  document={editingDocument} 
                  categories={categories}
                />
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>ชื่อเรื่อง</TableHead>
              <TableHead>หมวดหมู่</TableHead>
              <TableHead>ปี (ค.ศ.)</TableHead>
              <TableHead className="text-right">การกระทำ</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sampleDocuments.map((doc) => (
              <TableRow key={doc.id}>
                <TableCell className="font-medium">
                  <span className="text-muted-foreground block text-xs">{doc.abstract}</span>
                  {doc.title}
                </TableCell>
                <TableCell>{doc.category}</TableCell>
                <TableCell>{doc.year}</TableCell>
                <TableCell className="text-right">
                   <Dialog open={documentDialogOpen && editingDocument?.id === doc.id} onOpenChange={(isOpen) => { if (!isOpen) setEditingDocument(undefined); setDocumentDialogOpen(isOpen); }}>
                    <DialogTrigger asChild>
                      <Button variant="ghost" size="icon" onClick={() => handleEdit(doc)}>
                        <Edit className="h-4 w-4" />
                      </Button>
                    </DialogTrigger>
                   </Dialog>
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
