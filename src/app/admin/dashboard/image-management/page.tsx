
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
import { PlaceHolderImages } from '@/lib/placeholder-images';

const imageSchema = z.object({
  id: z.string(),
  description: z.string(),
  imageUrl: z.string().optional(),
  imageHint: z.string(),
  file: z.any().optional(),
}).refine(data => !!data.imageUrl || (data.file && data.file.length > 0), {
    message: 'โปรดป้อน URL หรืออัปโหลดไฟล์',
    path: ['file'],
}).refine(data => {
    if (data.imageUrl && data.imageUrl.trim().length > 0) {
        try {
            new URL(data.imageUrl);
        } catch (error) {
            return false;
        }
    }
    return true;
}, {
    message: 'โปรดป้อน URL ที่ถูกต้อง',
    path: ['imageUrl'],
});


type ImageFormValues = z.infer<typeof imageSchema>;

function ImageUploader({
  title,
  description,
  recommendedSize,
  form,
  fieldName,
}: {
  title: string;
  description: string;
  recommendedSize: string;
  form: any;
  fieldName: 'logo' | `sliderImage1` | `sliderImage2` | `sliderImage3`;
}) {
  const [preview, setPreview] = React.useState(form.watch(`${fieldName}.imageUrl`));
  const fileRef = form.register(`${fieldName}.file`);

  React.useEffect(() => {
    const subscription = form.watch((value: any, { name }: any) => {
      if (name === `${fieldName}.imageUrl` && value[fieldName].imageUrl) {
        setPreview(value[fieldName].imageUrl);
      }
    });
    return () => subscription.unsubscribe();
  }, [form, fieldName]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
        form.setValue(`${fieldName}.imageUrl`, ''); // Clear URL field if file is selected
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = e.target;
    form.setValue(`${fieldName}.imageUrl`, value);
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
              name={`${fieldName}.imageUrl`}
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
              render={({ fieldState }) => (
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
                   {fieldState.error && <FormMessage>{fieldState.error.message}</FormMessage>}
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

  const defaultValues = React.useMemo(() => {
    const logo = PlaceHolderImages.find(img => img.id === 'logo') || { id: 'logo', description: 'Website Logo', imageUrl: '/logo-placeholder.svg', imageHint: 'logo' };
    const slider1 = PlaceHolderImages.find(img => img.id === 'slider-1') || { id: 'slider-1', description: 'Slider Image 1', imageUrl: 'https://picsum.photos/seed/img1/1600/800', imageHint: 'placeholder' };
    const slider2 = PlaceHolderImages.find(img => img.id === 'slider-2') || { id: 'slider-2', description: 'Slider Image 2', imageUrl: 'https://picsum.photos/seed/img2/1600/800', imageHint: 'placeholder' };
    const slider3 = PlaceHolderImages.find(img => img.id === 'slider-3') || { id: 'slider-3', description: 'Slider Image 3', imageUrl: 'https://picsum.photos/seed/img3/1600/800', imageHint: 'placeholder' };
    
    return {
      logo: { ...logo, id: 'logo' },
      sliderImage1: { ...slider1, id: 'slider-1' },
      sliderImage2: { ...slider2, id: 'slider-2' },
      sliderImage3: { ...slider3, id: 'slider-3' },
    };
  }, []);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues
  });

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    
    const imageFields = ['logo', 'sliderImage1', 'sliderImage2', 'sliderImage3'];
    const updatedImages = [...PlaceHolderImages];

    for (const fieldName of imageFields) {
        const imgData = data[fieldName as keyof FormValues] as any;
        const index = updatedImages.findIndex(img => img.id === imgData.id);
        
        let imageUrl = imgData.imageUrl;

        if (imgData.file && imgData.file.length > 0) {
            const file = imgData.file[0];
            imageUrl = await new Promise<string>(resolve => {
                const reader = new FileReader();
                reader.onloadend = () => resolve(reader.result as string);
                reader.readAsDataURL(file);
            });
        }
        
        if (index !== -1) {
            updatedImages[index] = { ...updatedImages[index], imageUrl, description: imgData.description, imageHint: imgData.imageHint };
        }
    }
    
    console.log("Saving data:", { placeholderImages: updatedImages });
    
     toast({
       title: "บันทึกการเปลี่ยนแปลงแล้ว (จำลอง)",
       description: "ในแอปจริง ข้อมูลจะถูกส่งไปบันทึกที่เซิร์ฟเวอร์",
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
                recommendedSize="128x128 px"
                form={form}
                fieldName="logo"
            />
            
            <Separator />
            
            <h3 className="text-lg font-medium">สไลด์รูปภาพหน้าแรก</h3>

            <ImageUploader
                title="รูปภาพสไลด์ 1"
                description="รูปภาพแรกในสไลด์หน้าแรก"
                recommendedSize="1600x800 px"
                form={form}
                fieldName="sliderImage1"
            />
            <ImageUploader
                title="รูปภาพสไลด์ 2"
                description="รูปภาพที่สองในสไลด์หน้าแรก"
                recommendedSize="1600x800 px"
                form={form}
                fieldName="sliderImage2"
            />
            <ImageUploader
                title="รูปภาพสไลด์ 3"
                description="รูปภาพที่สามในสไลด์หน้าแรก"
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
