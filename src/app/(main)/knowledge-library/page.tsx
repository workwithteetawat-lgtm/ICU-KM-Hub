import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function KnowledgeLibraryPage() {
  return (
    <div className="container py-12">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-3xl">Knowledge Library</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">
            This section will display a categorized library of knowledge resources.
            Content management for this section will be available in the admin panel.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
