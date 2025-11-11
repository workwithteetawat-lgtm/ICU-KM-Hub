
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';

const updateSchema = z.object({
  title: z.string().min(1, 'จำเป็นต้องใส่ชื่อเรื่อง'),
  url: z.string().url('โปรดป้อน URL ที่ถูกต้อง'),
  year: z.string().min(4, 'โปรดป้อนปีที่ถูกต้อง').max(4, 'โปรดป้อนปีที่ถูกต้อง'),
  category: z.string().min(1, 'จำเป็นต้องเลือกหมวดหมู่'),
});

type UpdateFormValues = z.infer<typeof updateSchema>;

const sampleUpdates = [
  {
    id: 1,
    title: 'New Research on Post-ICU Cognitive Impairment',
    category: 'งานวิจัย',
    year: '2024',
    url: 'https://example.com/post-icu-research',
  },
  {
    id: 2,
    title: 'Upcoming Webinar: Innovations in Critical Care',
    category: 'กิจกรรม',
    year: '2024',
    url: 'https://example.com/critical-care-webinar',
  },
];

function UpdateForm({
  closeDialog,
  update,
}: {
  closeDialog: () => void;
  update?: UpdateFormValues & { id: number };
}) {
  const { toast } = useToast();
  const form = useForm<UpdateFormValues>({
    resolver: zodResolver(updateSchema),
    defaultValues: update || {
      title: '',
      url: '',
      year: new Date().getFullYear().toString(),
      category: '',
    },
  });

  const onSubmit: SubmitHandler<UpdateFormValues> = (data) => {
    console.log(data);
    toast({
      title: update ? 'บันทึกการอัปเดตแล้ว' : 'เพิ่มการอัปเดตแล้ว',
      description: `การอัปเดต "${data.title}" ถูกบันทึกเรียบร้อยแล้ว`,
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
                <Input placeholder="กรอกชื่อเรื่อง" {...field} />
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
                <Input placeholder="https://example.com/update" {...field} />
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
                    <SelectItem value="research">งานวิจัย</SelectItem>
                    <SelectItem value="news">ข่าวสาร</SelectItem>
                    <SelectItem value="events">กิจกรรม</SelectItem>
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
            {form.formState.isSubmitting ? 'กำลังบันทึก...' : 'บันทึก'}
          </Button>
        </DialogFooter>
      </form>
    </Form>
  );
}

export default function ManageNewUpdatesPage() {
  const [open, setOpen] = React.useState(false);
  const [editingUpdate, setEditingUpdate] = React.useState<any>(undefined);

  const handleEdit = (update: any) => {
    setEditingUpdate(update);
    setOpen(true);
  };

  const handleAddNew = () => {
    setEditingUpdate(undefined);
    setOpen(true);
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-start">
          <div>
            <CardTitle>จัดการข่าวสารใหม่</CardTitle>
            <CardDescription>
              เพิ่ม, แก้ไข, และลบข่าวสารใหม่และประกาศต่างๆ
            </CardDescription>
          </div>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button onClick={handleAddNew}>
                <PlusCircle className="mr-2 h-4 w-4" />
                เพิ่มข่าวสาร
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[625px]">
              <DialogHeader>
                <DialogTitle>{editingUpdate ? 'แก้ไขข่าวสาร' : 'เพิ่มข่าวสารใหม่'}</DialogTitle>
              </DialogHeader>
              <UpdateForm closeDialog={() => setOpen(false)} update={editingUpdate} />
            </DialogContent>
          </Dialog>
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
            {sampleUpdates.map((update) => (
              <TableRow key={update.id}>
                <TableCell className="font-medium">{update.title}</TableCell>
                <TableCell>{update.category}</TableCell>
                <TableCell>{update.year}</TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="icon" onClick={() => handleEdit(update)}>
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
