import { EditorLayout } from '@/components/editor/editor-layout';

export default function Home() {
  return (
    <EditorLayout>
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-slate-200 mb-4">Ghost AI</h1>
          <p className="text-slate-400">Editor canvas</p>
        </div>
      </div>
    </EditorLayout>
  );
}
