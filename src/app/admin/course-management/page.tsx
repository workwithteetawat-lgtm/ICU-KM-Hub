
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

const sampleCourses = [
  {
    id: 1,
    title: 'Introduction to Critical Care',
    modules: 5,
    hasPreTest: true,
    hasPostTest: true,
  },
  {
    id: 2,
    title: 'Advanced Ventilator Management',
    modules: 8,
    hasPreTest: true,
    hasPostTest: false,
  },
];

export default function CourseManagementPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <CardTitle>จัดการหลักสูตร</CardTitle>
              <CardDescription>
                จัดการหลักสูตร, บทเรียน, วิดีโอ, และเอกสารประกอบ
              </CardDescription>
            </div>
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" />
              เพิ่มหลักสูตรใหม่
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ชื่อหลักสูตร</TableHead>
                <TableHead className="text-center">จำนวนบทเรียน</TableHead>
                <TableHead className="text-center">แบบทดสอบก่อนเรียน</TableHead>
                <TableHead className="text-center">แบบทดสอบหลังเรียน</TableHead>
                <TableHead className="text-right">การกระทำ</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sampleCourses.map((course) => (
                <TableRow key={course.id}>
                  <TableCell className="font-medium">{course.title}</TableCell>
                  <TableCell className="text-center">{course.modules}</TableCell>
                  <TableCell className="text-center">
                    {course.hasPreTest ? (
                      <Badge variant="secondary">มี</Badge>
                    ) : (
                      <Badge variant="outline">ไม่มี</Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-center">
                    {course.hasPostTest ? (
                      <Badge variant="secondary">มี</Badge>
                    ) : (
                      <Badge variant="outline">ไม่มี</Badge>
                    )}
                  </TableCell>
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
            <CardTitle>ตัวแก้ไขหลักสูตร (Placeholder)</CardTitle>
            <CardDescription>ส่วนนี้จะใช้สำหรับฟอร์มเพิ่มหรือแก้ไขหลักสูตรและบทเรียน ผู้ดูแลระบบจะสามารถอัปโหลดวิดีโอและเอกสารได้ที่นี่</CardDescription>
          </CardHeader>
          <CardContent className="text-center text-muted-foreground py-12">
            <p>ส่วนติดต่อผู้ใช้สำหรับจัดการหลักสูตรและบทเรียนจะถูกนำมาใช้ที่นี่</p>
          </CardContent>
      </Card>

    </div>
  );
}
