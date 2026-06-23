'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { GeneratedPage, getGeneratedPage } from '@/lib/generator';

type ViewMode = 'preview' | 'code';

export default function EditorPage() {
  const params = useParams();
  const router = useRouter();
  const [page, setPage] = useState<GeneratedPage | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>('preview');
  const [exportFormat, setExportFormat] = useState<'html' | 'react' | 'nextjs'>('html');
  const [copied, setCopied] = useState(false);
  const [isRegenerating, setIsRegenerating] = useState(false);

  useEffect(() => {
    const id = params.id as string;
    const found = getGeneratedPage(id);
    if (found) {
      setPage(found);
    } else {
      router.push('/');
    }
  }, [params.id, router]);

  const handleRegenerate = async () => {
    if (!page) return;
    setIsRegenerating(true);
    
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: page.prompt, templateId: page.templateId }),
      });
      
      const data = await response.json();
      if (data.success) {
        router.push(`/editor/${data.page.id}`);
      }
    } catch (err) {
      console.error('Regenerate error:', err);
    } finally {
      setIsRegenerating(false);
    }
  };

  const handleCopyCode = () => {
    if (!page) return;
    let code = '';
    switch (exportFormat) {
      case 'html':
        code = page.html;
        break;
      case 'react':
        code = require('@/lib/generator').exportAsReact(page);
        break;
      case 'nextjs':
        code = require('@/lib/generator').exportAsNextJS(page);
        break;
    }
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    if (!page) return;
    let code = '';
    let filename = '';
    let mimeType = '';
    
    switch (exportFormat) {
      case 'html':
        code = page.html;
        filename = `pageforge-${page.id}.html`;
        mimeType = 'text/html';
        break;
      case 'react':
        code = require('@/lib/generator').exportAsReact(page);
        filename = `Page.tsx`;
        mimeType = 'text/typescript';
        break;
      case 'nextjs':
        code = require('@/lib/generator').exportAsNextJS(page);
        filename = `page.tsx`;
        mimeType = 'text/typescript';
        break;
    }
    
    const blob = new Blob([code], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!page) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col">
      {/* Editor Header */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="flex items-center justify-between px-6 py-3">
          <div className="flex items-center gap-4">
            <Link href="/" className="text-lg font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              PageForge AI
            </Link>
            <div className="h-6 w-px bg-slate-700"></div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-slate-400">Template:</span>
              <span className="text-sm font-medium text-white capitalize">{page.templateId.replace(/-/g, ' ')}</span>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            {/* View Mode Toggle */}
            <div className="flex items-center bg-slate-800 rounded-lg p-1">
              <button
                onClick={() => setViewMode('preview')}
                className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                  viewMode === 'preview'
                    ? 'bg-indigo-500 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Preview
              </button>
              <button
                onClick={() => setViewMode('code')}
                className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                  viewMode === 'code'
                    ? 'bg-indigo-500 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Code
              </button>
            </div>

            {/* Export Format */}
            {viewMode === 'code' && (
              <select
                value={exportFormat}
                onChange={(e) => setExportFormat(e.target.value as 'html' | 'react' | 'nextjs')}
                className="px-3 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-sm text-white focus:outline-none focus:border-indigo-500"
              >
                <option value="html">HTML</option>
                <option value="react">React</option>
                <option value="nextjs">Next.js</option>
              </select>
            )}

            <button
              onClick={handleCopyCode}
              className="px-4 py-1.5 rounded-lg bg-slate-800 border border-slate-700 text-sm font-medium hover:bg-slate-700 transition-all flex items-center gap-2"
            >
              {copied ? '✓ Copied!' : 'Copy'}
            </button>
            <button
              onClick={handleDownload}
              className="px-4 py-1.5 rounded-lg bg-indigo-500 text-sm font-medium hover:bg-indigo-600 transition-all"
            >
              Download
            </button>
            <Link
              href="/pricing"
              className="px-4 py-1.5 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-500 text-sm font-medium hover:from-indigo-600 hover:to-purple-600 transition-all"
            >
              Go Pro
            </Link>
          </div>
        </div>
      </header>

      {/* Editor Content */}
      <div className="flex-1 flex">
        {/* Sidebar - Section List */}
        <aside className="w-64 border-r border-slate-800 bg-slate-900/30 p-4 hidden md:block">
          <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">Sections</h3>
          <div className="space-y-2">
            {page.sections.map((section, i) => (
              <div
                key={section.id}
                className="p-3 rounded-lg bg-slate-800/50 border border-slate-700/50 hover:border-slate-600 transition-all cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <span className="text-lg">
                    {section.type === 'hero' ? '🏠' :
                     section.type === 'features' ? '✨' :
                     section.type === 'about' ? '📝' :
                     section.type === 'gallery' ? '🖼️' :
                     section.type === 'stats' ? '📊' :
                     section.type === 'pricing' ? '💰' :
                     section.type === 'testimonials' ? '💬' :
                     section.type === 'cta' ? '🎯' :
                     section.type === 'contact' ? '📧' : '📄'}
                  </span>
                  <div>
                    <div className="text-sm font-medium text-white capitalize">{section.type}</div>
                    <div className="text-xs text-slate-500 truncate max-w-[140px]">{section.title}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-6 pt-6 border-t border-slate-800">
            <button
              onClick={handleRegenerate}
              disabled={isRegenerating}
              className="w-full px-4 py-2 rounded-lg bg-slate-800 border border-slate-700 text-sm font-medium hover:bg-slate-700 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {isRegenerating ? (
                <>
                  <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Regenerating...
                </>
              ) : (
                '↻ Regenerate'
              )}
            </button>
            <Link
              href="/"
              className="w-full mt-2 px-4 py-2 rounded-lg bg-slate-800 border border-slate-700 text-sm font-medium hover:bg-slate-700 transition-all flex items-center justify-center"
            >
              ← New Page
            </Link>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-auto">
          {viewMode === 'preview' ? (
            <div className="bg-white min-h-full">
              <iframe
                srcDoc={page.html}
                className="w-full h-[calc(100vh-60px)] border-0"
                sandbox="allow-scripts"
                title="Page Preview"
              />
            </div>
          ) : (
            <div className="p-6 bg-slate-950 min-h-full">
              <div className="max-w-4xl">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-sm font-medium text-slate-400">
                    {exportFormat === 'html' ? 'index.html' : exportFormat === 'react' ? 'Page.tsx (React)' : 'app/page.tsx (Next.js)'}
                  </h3>
                </div>
                <pre className="p-6 rounded-xl bg-slate-900 border border-slate-800 overflow-x-auto text-sm">
                  <code className="text-slate-300">
                    {exportFormat === 'html' ? page.html : exportFormat === 'react' ? require('@/lib/generator').exportAsReact(page) : require('@/lib/generator').exportAsNextJS(page)}
                  </code>
                </pre>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
