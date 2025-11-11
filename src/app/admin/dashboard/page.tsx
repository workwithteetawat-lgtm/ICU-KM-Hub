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
          <CardTitle className="text-2xl font-headline">แดชบอร์ด</CardTitle>
          <CardDescription>
            ยินดีต้อนรับสู่แดชบอร์ดผู้ดูแลระบบ เลือกหมวดหมู่จากแถบด้านข้างเพื่อจัดการเนื้อหา
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="text-center py-12">
            <h3 className="text-lg font-semibold">พื้นที่จัดการเนื้อหา</h3>
            <p className="text-muted-foreground mt-2">
              คุณสมบัติการจัดการสำหรับส่วนต่างๆ ของแอปพลิเคชันจะพร้อมใช้งานที่นี่
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
