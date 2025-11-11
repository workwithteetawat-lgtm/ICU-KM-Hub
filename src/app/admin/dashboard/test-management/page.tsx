
'use client';

import React from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlusCircle, Edit, Trash2 } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const sampleTests = [
  {
    id: 1,
    title: 'Pre-Test: Introduction to Critical Care',
    course: 'Introduction to Critical Care',
    type: 'Pre-Test',
    questions: 20,
  },
  {
    id: 2,
    title: 'Post-Test: Module 1',
    course: 'Introduction to Critical Care',
    type: 'Post-Test',
    questions: 10,
  },
  {
    id: 3,
    title: 'Pre-Test: Advanced Ventilator Management',
    course: 'Advanced Ventilator Management',
    type: 'Pre-Test',
    questions: 25,
  },
];

export default function TestManagementPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <CardTitle>จัดการแบบทดสอบและประเมินผล</CardTitle>
              <CardDescription>
                สร้าง, แก้ไข, และจัดการแบบทดสอบก่อนเรียนและหลังเรียนสำหรับทุกหลักสูตร
              </CardDescription>
            </div>
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" />
              สร้างแบบทดสอบใหม่
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4 mb-4">
            <p className="text-sm font-medium">กรองตามหลักสูตร:</p>
            <Select>
              <SelectTrigger className="w-[280px]">
                <SelectValue placeholder="ทุกหลักสูตร" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">ทุกหลักสูตร</SelectItem>
                <SelectItem value="course1">Introduction to Critical Care</SelectItem>
                <SelectItem value="course2">Advanced Ventilator Management</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ชื่อแบบทดสอบ</TableHead>
                <TableHead>หลักสูตร</TableHead>
                <TableHead className="text-center">ประเภท</TableHead>
                <TableHead className="text-center">จำนวนคำถาม</TableHead>
                <TableHead className="text-right">การกระทำ</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sampleTests.map((test) => (
                <TableRow key={test.id}>
                  <TableCell className="font-medium">{test.title}</TableCell>
                  <TableCell>{test.course}</TableCell>
                  <TableCell className="text-center">
                    <Badge variant={test.type === 'Pre-Test' ? 'default' : 'secondary'}>
                      {test.type === 'Pre-Test' ? 'ก่อนเรียน' : 'หลังเรียน'}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-center">{test.questions}</TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="text-destructive hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card>
          <CardHeader>
            <CardTitle>ตัวแก้ไขแบบทดสอบ (Placeholder)</CardTitle>
            <CardDescription>ส่วนนี้จะใช้สำหรับสร้างแบบทดสอบ, เพิ่มคำถาม (ตัวเลือกเดียว, หลายตัวเลือก, ถูก/ผิด), และกำหนดให้กับหลักสูตร</CardDescription>
          </CardHeader>
          <CardContent className="text-center text-muted-foreground py-12">
            <p>ส่วนติดต่อผู้ใช้สำหรับสร้างแบบทดสอบและจัดการคำถามจะถูกนำมาใช้ที่นี่</p>
          </CardContent>
      </Card>
    </div>
  );
}
