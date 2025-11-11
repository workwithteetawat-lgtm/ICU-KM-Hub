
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
              <CardTitle>Test & Evaluation Management</CardTitle>
              <CardDescription>
                Create, edit, and manage Pre-Tests and Post-Tests for all courses.
              </CardDescription>
            </div>
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" />
              Create New Test
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4 mb-4">
            <p className="text-sm font-medium">Filter by course:</p>
            <Select>
              <SelectTrigger className="w-[280px]">
                <SelectValue placeholder="All Courses" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Courses</SelectItem>
                <SelectItem value="course1">Introduction to Critical Care</SelectItem>
                <SelectItem value="course2">Advanced Ventilator Management</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Test Title</TableHead>
                <TableHead>Course</TableHead>
                <TableHead className="text-center">Type</TableHead>
                <TableHead className="text-center">Questions</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sampleTests.map((test) => (
                <TableRow key={test.id}>
                  <TableCell className="font-medium">{test.title}</TableCell>
                  <TableCell>{test.course}</TableCell>
                  <TableCell className="text-center">
                    <Badge variant={test.type === 'Pre-Test' ? 'default' : 'secondary'}>
                      {test.type}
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
            <CardTitle>Placeholder: Test Editor</CardTitle>
            <CardDescription>This section will contain the form to build tests, add questions (single choice, multiple choice, true/false), and assign them to courses.</CardDescription>
          </CardHeader>
          <CardContent className="text-center text-muted-foreground py-12">
            <p>Test creation and question management interface will be implemented here.</p>
          </CardContent>
      </Card>
    </div>
  );
}
