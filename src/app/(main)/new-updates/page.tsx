import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function NewUpdatesPage() {
  return (
    <div className="container py-12">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-3xl">New Updates</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            This section will present new resources or updates in a categorized manner.
            Content management for this section will be available in the admin panel.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
