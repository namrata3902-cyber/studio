import Link from 'next/link';
import { Box, UploadCloud, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <div className="mr-4 flex items-center">
          <Link href="/" className="flex items-center space-x-2">
            <Box className="h-6 w-6 text-primary" />
            <span className="font-bold">Model Showcase</span>
          </Link>
        </div>
        <nav className="flex flex-1 items-center space-x-2 sm:justify-end">
          <Button variant="ghost" asChild>
            <Link href="/" className="flex items-center">
              <Box className="mr-2 h-4 w-4" />
              Gallery
            </Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="/upload" className="flex items-center">
              <UploadCloud className="mr-2 h-4 w-4" />
              Upload
            </Link>
          </Button>
          <Button variant="ghost" asChild>
            <Link href="/contact" className="flex items-center">
              <Send className="mr-2 h-4 w-4" />
              Contact
            </Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
