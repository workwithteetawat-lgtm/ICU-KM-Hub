import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export default function AdminDashboardPage() {
  return (
    <div>
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl font-headline">Dashboard</CardTitle>
          <CardDescription>
            Welcome to the administrator dashboard. Select a category from the sidebar to manage content.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12">
            <h3 className="text-lg font-semibold">Content Management Area</h3>
            <p className="text-muted-foreground mt-2">
              Management features for different sections of the application will be available here.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
