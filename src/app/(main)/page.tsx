import Link from 'next/link';
import { BookOpen, Newspaper, ClipboardCheck, PlaySquare } from 'lucide-react';

import { ImageSlider } from '@/components/image-slider';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';

const features = [
  {
    title: 'Knowledge Library',
    description: 'Access a curated library of documents and guidelines.',
    href: '/knowledge-library',
    icon: BookOpen,
  },
  {
    title: 'New Updates',
    description: 'Stay current with the latest news and research.',
    href: '/new-updates',
    icon: Newspaper,
  },
  {
    title: 'Test & Evaluation',
    description: 'Assess your knowledge with pre- and post-tests.',
    href: '/test-evaluation',
    icon: ClipboardCheck,
  },
  {
    title: 'Video Learning',
    description: 'Enhance your skills with our video tutorials.',
    href: '/video-learning',
    icon: PlaySquare,
  },
];

export default function Home() {
  return (
    <div>
      <section className="relative">
        <ImageSlider />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white p-4">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-headline drop-shadow-lg">
            Welcome to ICU KM Hub
          </h1>
          <p className="mt-4 text-lg md:text-2xl max-w-3xl drop-shadow-md">
            Your central resource for Critical Care knowledge and professional development.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-background">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-headline">
              Core Features
            </h2>
            <p className="text-muted-foreground mt-2 text-lg">
              Explore our tools and resources designed for ICU professionals.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature) => (
              <Link href={feature.href} key={feature.title}>
                <Card className="h-full hover:shadow-lg hover:border-primary/50 transition-all group hover:-translate-y-1">
                  <CardHeader>
                    <div className="mb-4">
                      <feature.icon className="w-12 h-12 text-primary group-hover:text-accent transition-colors" />
                    </div>
                    <CardTitle className="font-headline">{feature.title}</CardTitle>
                    <CardDescription className="mt-2">
                      {feature.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
