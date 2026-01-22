/**
 * BuildCreator component - Modal/floating Markdown editor for creating equipment guides
 */

import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { X, Eye, Edit3, Save, Trash2 } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';

import { useBuildCreatorStore } from '@/stores/useInventoryStore';
import { mockEquipment } from '@/data/mockData';

export function BuildCreator() {
  const {
    isOpen,
    close,
    title,
    setTitle,
    content,
    setContent,
    selectedEquipment,
    addEquipment,
    removeEquipment,
    reset,
  } = useBuildCreatorStore();

  const [activeTab, setActiveTab] = useState<'edit' | 'preview'>('edit');
  const [showEquipmentPicker, setShowEquipmentPicker] = useState(false);

  const handleSave = () => {
    // In a real app, this would save to a backend
    console.log('Saving build:', { title, content, selectedEquipment });
    alert('Build saved successfully! (This is a demo - no actual saving occurs)');
    reset();
  };

  const handleDiscard = () => {
    if (window.confirm('Are you sure you want to discard this build?')) {
      reset();
    }
  };

  // Get selected equipment details
  const selectedEquipmentDetails = mockEquipment.filter((eq) =>
    selectedEquipment.includes(eq.id)
  );

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && close()}>
      <DialogContent className="max-w-3xl h-[80vh] flex flex-col p-0">
        <DialogHeader className="px-6 py-4 border-b">
          <DialogTitle className="flex items-center gap-2">
            <Edit3 size={20} className="text-gaming-accent" />
            Build Creator
          </DialogTitle>
        </DialogHeader>

        <div className="flex-1 flex flex-col min-h-0 p-6 space-y-4">
          {/* Title Input */}
          <div>
            <label className="text-sm font-medium mb-2 block">Build Title</label>
            <Input
              placeholder="e.g., Ultimate Dragon Slayer Build"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="text-lg font-semibold"
            />
          </div>

          {/* Selected Equipment */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm font-medium">Featured Equipment</label>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowEquipmentPicker(!showEquipmentPicker)}
              >
                {showEquipmentPicker ? 'Hide' : 'Add Equipment'}
              </Button>
            </div>

            {/* Equipment Picker */}
            {showEquipmentPicker && (
              <ScrollArea className="h-32 rounded-md border p-2 mb-2">
                <div className="flex flex-wrap gap-2">
                  {mockEquipment.map((eq) => (
                    <Badge
                      key={eq.id}
                      variant={selectedEquipment.includes(eq.id) ? 'default' : 'outline'}
                      className="cursor-pointer hover:bg-accent"
                      onClick={() =>
                        selectedEquipment.includes(eq.id)
                          ? removeEquipment(eq.id)
                          : addEquipment(eq.id)
                      }
                    >
                      {eq.name}
                    </Badge>
                  ))}
                </div>
              </ScrollArea>
            )}

            {/* Selected Equipment Display */}
            {selectedEquipmentDetails.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {selectedEquipmentDetails.map((eq) => (
                  <Badge
                    key={eq.id}
                    variant={eq.rarity.toLowerCase() as 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary'}
                    className="flex items-center gap-1"
                  >
                    {eq.name}
                    <button
                      onClick={() => removeEquipment(eq.id)}
                      className="ml-1 hover:text-destructive"
                    >
                      <X size={12} />
                    </button>
                  </Badge>
                ))}
              </div>
            )}
          </div>

          {/* Content Editor with Preview */}
          <div className="flex-1 min-h-0">
            <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as 'edit' | 'preview')}>
              <TabsList className="w-full justify-start">
                <TabsTrigger value="edit" className="flex items-center gap-2">
                  <Edit3 size={14} />
                  Edit
                </TabsTrigger>
                <TabsTrigger value="preview" className="flex items-center gap-2">
                  <Eye size={14} />
                  Preview
                </TabsTrigger>
              </TabsList>

              <TabsContent value="edit" className="h-[calc(100%-40px)] mt-2">
                <Textarea
                  placeholder={`Write your build guide using Markdown...

## Overview
Describe your build strategy here.

## Core Equipment
1. **Item Name** - Explanation
2. **Item Name** - Explanation

## Stat Priority
- Priority 1
- Priority 2

## Tips & Tricks
Share your expertise!`}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="h-full resize-none font-mono text-sm"
                />
              </TabsContent>

              <TabsContent value="preview" className="h-[calc(100%-40px)] mt-2">
                <ScrollArea className="h-full rounded-md border p-4">
                  <div className="markdown-content">
                    {content ? (
                      <ReactMarkdown>{content}</ReactMarkdown>
                    ) : (
                      <p className="text-muted-foreground italic">
                        Start writing to see the preview...
                      </p>
                    )}
                  </div>
                </ScrollArea>
              </TabsContent>
            </Tabs>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between px-6 py-4 border-t bg-secondary/30">
          <Button
            variant="ghost"
            className="text-destructive hover:text-destructive"
            onClick={handleDiscard}
          >
            <Trash2 size={16} className="mr-2" />
            Discard
          </Button>
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={close}>
              Cancel
            </Button>
            <Button
              variant="gaming"
              onClick={handleSave}
              disabled={!title.trim() || !content.trim()}
            >
              <Save size={16} className="mr-2" />
              Publish Build
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
