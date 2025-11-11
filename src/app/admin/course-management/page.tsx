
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
import { PlusCircle, Edit, Trash2, Upload, Video, FileText } from 'lucide-react';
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
              <CardTitle>Course Management</CardTitle>
              <CardDescription>
                Manage courses, lessons, videos, and supplementary materials.
              </CardDescription>
            </div>
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" />
              Add New Course
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Course Title</TableHead>
                <TableHead className="text-center">Modules</TableHead>
                <TableHead className="text-center">Pre-Test</TableHead>
                <TableHead className="text-center">Post-Test</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sampleCourses.map((course) => (
                <TableRow key={course.id}>
                  <TableCell className="font-medium">{course.title}</TableCell>
                  <TableCell className="text-center">{course.modules}</TableCell>
                  <TableCell className="text-center">
                    {course.hasPreTest ? (
                      <Badge variant="secondary">Available</Badge>
                    ) : (
                      <Badge variant="outline">N/A</Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-center">
                    {course.hasPostTest ? (
                      <Badge variant="secondary">Available</Badge>
                    ) : (
                      <Badge variant="outline">N/A</Badge>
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
            <CardTitle>Placeholder: Course Editor</CardTitle>
            <CardDescription>This section will contain the form to add or edit a course and its modules. Admins will be able to upload videos and documents here.</CardDescription>
          </CardHeader>
          <CardContent className="text-center text-muted-foreground py-12">
            <p>Course and lesson management interface will be implemented here.</p>
          </CardContent>
      </Card>

    </div>
  );
}
