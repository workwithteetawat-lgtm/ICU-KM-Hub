
'use client';

import React from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Image from 'next/image';
import { Upload } from 'lucide-react';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Separator } from '@/components/ui/separator';

const imageSchema = z.object({
  url: z.string().optional(),
  file: z.any().optional(),
}).refine(data => !!data.url || !!data.file, {
    message: 'โปรดป้อน URL หรืออัปโหลดไฟล์',
    path: ['url'],
}).refine(data => {
    if (data.url && data.url.trim().length > 0) {
        try {
            new URL(data.url);
        } catch (error) {
            return false;
        }
    }
    return true;
}, {
    message: 'โปรดป้อน URL ที่ถูกต้อง',
    path: ['url'],
});


type ImageFormValues = z.infer<typeof imageSchema>;

function ImageUploader({
  title,
  description,
  currentImageUrl,
  recommendedSize,
  form,
  fieldName,
}: {
  title: string;
  description: string;
  currentImageUrl: string;
  recommendedSize: string;
  form: any;
  fieldName: 'logo' | `sliderImage${number}`;
}) {
  const [preview, setPreview] = React.useState(currentImageUrl);
  const fileRef = form.register(`${fieldName}.file`);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
        form.setValue(`${fieldName}.url`, ''); // Clear URL field if file is selected
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    form.setValue(`${fieldName}.url`, value);
    if (value) {
      setPreview(value);
      form.setValue(`${fieldName}.file`, null); // Clear file input if URL is entered
      const fileInput = document.getElementById(`${fieldName}-file-input`) as HTMLInputElement;
      if(fileInput) fileInput.value = '';
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div className="relative aspect-video w-full rounded-md overflow-hidden border">
            <Image
              src={preview || 'https://placehold.co/1600x800?text=No+Image'}
              alt={title}
              fill
              className="object-contain"
            />
          </div>
          <div className="space-y-4">
            <FormField
              control={form.control}
              name={`${fieldName}.url`}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Image URL</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="https://example.com/image.png"
                      {...field}
                      onChange={handleUrlChange}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="text-center my-2 text-sm text-muted-foreground">หรือ</div>
            <FormField
              control={form.control}
              name={`${fieldName}.file`}
              render={({field}) => (
                <FormItem>
                  <FormLabel>อัปโหลดไฟล์</FormLabel>
                  <FormControl>
                    <Input
                      id={`${fieldName}-file-input`}
                      type="file"
                      accept="image/*"
                      {...fileRef}
                      onChange={handleFileChange}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <p className="text-xs text-muted-foreground">
              ขนาดที่แนะนำ: {recommendedSize}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}


export default function ManageImagesPage() {
  const { toast } = useToast();
  
  const formSchema = z.object({
      logo: imageSchema,
      sliderImage1: imageSchema,
      sliderImage2: imageSchema,
      sliderImage3: imageSchema,
  })

  type FormValues = z.infer<typeof formSchema>;

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
     defaultValues: {
        logo: { url: '/logo-placeholder.svg' },
        sliderImage1: { url: 'https://picsum.photos/seed/img1/1600/800' },
        sliderImage2: { url: 'https://picsum.photos/seed/img2/1600/800' },
        sliderImage3: { url: 'https://picsum.photos/seed/img3/1600/800' },
     }
  });

  const onSubmit: SubmitHandler<FormValues> = (data) => {
    console.log(data);
    toast({
      title: 'อัปเดตรูปภาพแล้ว',
      description: 'รูปภาพของคุณถูกบันทึกเรียบร้อยแล้ว',
    });
  };

  return (
    <div className="space-y-6">
      <Card>
          <CardHeader>
            <CardTitle>จัดการรูปภาพระบบ</CardTitle>
            <CardDescription>
              อัปโหลดหรือวาง URL สำหรับโลโก้และรูปภาพสไลด์หน้าแรก
            </CardDescription>
          </CardHeader>
      </Card>
      
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <ImageUploader
                title="โลโก้ระบบ"
                description="โลโก้นี้จะปรากฏในส่วนหัวและหน้าเข้าสู่ระบบ"
                currentImageUrl={form.watch('logo.url') || '/logo-placeholder.svg'}
                recommendedSize="128x128 px"
                form={form}
                fieldName="logo"
            />
            
            <Separator />
            
            <h3 className="text-lg font-medium">สไลด์รูปภาพหน้าแรก</h3>

            <ImageUploader
                title="รูปภาพสไลด์ 1"
                description="รูปภาพแรกในสไลด์หน้าแรก"
                currentImageUrl={form.watch('sliderImage1.url') || 'https://picsum.photos/seed/img1/1600/800'}
                recommendedSize="1600x800 px"
                form={form}
                fieldName="sliderImage1"
            />
            <ImageUploader
                title="รูปภาพสไลด์ 2"
                description="รูปภาพที่สองในสไลด์หน้าแรก"
                currentImageUrl={form.watch('sliderImage2.url') || 'https://picsum.photos/seed/img2/1600/800'}
                recommendedSize="1600x800 px"
                form={form}
                fieldName="sliderImage2"
            />
            <ImageUploader
                title="รูปภาพสไลด์ 3"
                description="รูปภาพที่สามในสไลด์หน้าแรก"
                currentImageUrl={form.watch('sliderImage3.url') || 'https://picsum.photos/seed/img3/1600/800'}
                recommendedSize="1600x800 px"
                form={form}
                fieldName="sliderImage3"
            />

            <div className="flex justify-end">
                <Button type="submit" disabled={form.formState.isSubmitting}>
                  <Upload className="mr-2 h-4 w-4" />
                  {form.formState.isSubmitting ? 'กำลังบันทึก...' : 'บันทึกการเปลี่ยนแปลงทั้งหมด'}
                </Button>
            </div>
        </form>
      </Form>
    </div>
  );
}
