import Link from 'next/link';

export function MainFooter() {
  return (
    <footer className="bg-muted/50">
      <div className="container py-6 text-center text-muted-foreground text-xs">
        <p className="mb-2">
          Copyright © 2025 ICU KM Hub. All rights reserved.
        </p>
        <p>
          พัฒนาโดย พว.ชนกพร อุตตะมะ กลุ่มงานการพยาบาลผู้ป่วยวิกฤติ โรงพยาบาลนครพิงค์
          ร่วมกับ อาจารย์อรรถวิทย์ จันทร์ศิริ คณะพยาบาลศาสตร์แมคคอร์มิค มหาวิทยาลัยพายัพ
        </p>
        <div className="mt-4">
          <Link href="/admin" className="text-xs text-muted-foreground/50 hover:text-muted-foreground hover:underline">
            Admin Login
          </Link>
        </div>
      </div>
    </footer>
  );
}
