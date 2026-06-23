'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { GeneratedPage, getGeneratedPage } from '@/lib/generator';

export default function PreviewPage() {
  const params = useParams();
  const [page, setPage] = useState<GeneratedPage | null>(null);

  useEffect(() => {
    const id = params.id as string;
    const found = getGeneratedPage(id);
    if (found) {
      setPage(found);
    }
  }, [params.id]);

  if (!page) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Preview Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-slate-900/90 backdrop-blur-md border-b border-slate-800">
        <div className="flex items-center justify-between px-6 py-3">
          <div className="flex items-center gap-4">
            <Link href="/" className="text-lg font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              PageForge AI
            </Link>
            <div className="h-6 w-px bg-slate-700"></div>
            <span className="text-sm text-slate-400">Preview: {page.title}</span>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href={`/editor/${page.id}`}
              className="px-4 py-1.5 rounded-lg bg-indigo-500 text-sm font-medium hover:bg-indigo-600 transition-all"
            >
              Edit in PageForge
            </Link>
            <a
              href="#"
              className="px-4 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-sm font-medium hover:bg-slate-700 transition-all"
            >
              Share
            </a>
          </div>
        </div>
      </header>

      {/* Preview Content */}
      <div className="pt-12">
        <iframe
          srcDoc={page.html}
          className="w-full h-[calc(100vh-49px)] border-0"
          sandbox="allow-scripts"
          title={page.title}
        />
      </div>
    </div>
  );
}
