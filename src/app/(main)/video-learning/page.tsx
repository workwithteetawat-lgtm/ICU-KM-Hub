import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Lock } from 'lucide-react';

export default function VideoLearningPage() {
  return (
    <div className="container py-12 flex items-center justify-center">
      <Card className="max-w-md text-center">
        <CardHeader>
          <div className="mx-auto bg-primary/10 text-primary rounded-full p-3 w-fit">
            <Lock className="h-8 w-8" />
          </div>
          <CardTitle className="font-headline text-3xl mt-4">Video Learning</CardTitle>
          <CardDescription>
            This feature is available for registered users only. Please log in to access video tutorials.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button asChild>
            <Link href="/login">Go to Login</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
