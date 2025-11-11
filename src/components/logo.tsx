
import Link from 'next/link';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export function Logo() {
  const logoImage = PlaceHolderImages.find((img) => img.id === 'logo');

  return (
    <Link href="/" className="flex items-center gap-2">
      {logoImage && logoImage.imageUrl ? (
        <Image 
          src={logoImage.imageUrl}
          alt={logoImage.description}
          width={40}
          height={40}
          className="rounded-md"
        />
      ) : (
        <div className="bg-primary text-primary-foreground p-2 rounded-md flex items-center justify-center h-10 w-10">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-6 w-6"
          >
            <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
            <path d="M12 8v4l2 2" />
            <path d="M16 6.35A7.958 7.958 0 0 0 12 4" />
          </svg>
        </div>
      )}
      <span className="text-xl font-bold tracking-tight font-headline text-primary">
        ICU KM Hub
      </span>
    </Link>
  );
}
