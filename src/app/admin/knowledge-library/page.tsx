import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function ManageKnowledgeLibraryPage() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Manage Knowledge Library</CardTitle>
        <CardDescription>
          Here you can add, edit, and delete knowledge library resources.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="text-center py-12 border-2 border-dashed rounded-lg">
          <p className="text-muted-foreground">
            Content management interface will be implemented here.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
