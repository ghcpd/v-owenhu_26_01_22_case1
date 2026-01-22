import { useState } from 'react';
import { FileEdit, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

export function BuildCreator() {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const handleSubmit = () => {
    // In a real app, this would submit to backend
    console.log('Build Guide Submitted:', { title, content });
    setTitle('');
    setContent('');
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          className="fixed bottom-24 md:bottom-24 right-4 z-50 rounded-full bg-purple-600 hover:bg-purple-700 shadow-lg h-14 w-14"
          size="icon"
        >
          <FileEdit className="h-6 w-6" />
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-slate-900 border-slate-700">
        <DialogHeader>
          <DialogTitle className="text-2xl text-white">Create Build Guide</DialogTitle>
          <DialogDescription className="text-gray-400">
            Share your equipment strategies and builds with the community. Supports Markdown formatting.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <label htmlFor="title" className="text-sm font-medium text-gray-300">
              Build Title
            </label>
            <Input
              id="title"
              placeholder="e.g., Maximum DPS Fire Build"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="bg-slate-800 border-slate-700 text-white"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="content" className="text-sm font-medium text-gray-300">
              Build Guide (Markdown)
            </label>
            <Textarea
              id="content"
              placeholder="## Build Overview&#10;&#10;Describe your build strategy...&#10;&#10;**Key Equipment:**&#10;- Item 1&#10;- Item 2&#10;&#10;**Strategy:** ..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="min-h-[300px] bg-slate-800 border-slate-700 text-white font-mono"
            />
          </div>

          <div className="bg-slate-800 p-4 rounded-lg border border-slate-700">
            <h4 className="text-sm font-semibold text-gray-300 mb-2">Markdown Quick Reference:</h4>
            <ul className="text-xs text-gray-400 space-y-1">
              <li><code className="bg-slate-700 px-1 rounded">## Heading</code> - Section headers</li>
              <li><code className="bg-slate-700 px-1 rounded">**bold**</code> - Bold text</li>
              <li><code className="bg-slate-700 px-1 rounded">- Item</code> - Bullet points</li>
              <li><code className="bg-slate-700 px-1 rounded">`code`</code> - Inline code</li>
            </ul>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)} className="border-slate-700">
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            disabled={!title.trim() || !content.trim()}
            className="bg-purple-600 hover:bg-purple-700"
          >
            <Send className="mr-2 h-4 w-4" />
            Publish Guide
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
