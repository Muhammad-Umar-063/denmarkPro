"use client";

import * as React from "react";
import { Check, Pencil, Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { useContent, contentKey } from "@/store/content";
import type { ContentEntity, ContentStatus } from "@/store/types";
import {
  ContentStatusBadge,
  ENTITY_LABELS,
  ENTITY_SINGULAR,
  Panel,
  mergeContent,
  truncate,
  type ContentRow,
} from "./admin-shared";

const ENTITIES: ContentEntity[] = [
  "packages",
  "destinations",
  "offers",
  "blogPosts",
];

const STATUSES: ContentStatus[] = ["published", "draft", "archived"];

interface EditState {
  id: string;
  title: string;
  summary: string;
  body: string;
  status: ContentStatus;
  seoTitle: string;
  seoDescription: string;
  isNew: boolean;
}

export function ContentSection() {
  const records = useContent((s) => s.records);
  const upsert = useContent((s) => s.upsert);
  const setStatus = useContent((s) => s.setStatus);

  const [entity, setEntity] = React.useState<ContentEntity>("packages");
  const [editing, setEditing] = React.useState<EditState | null>(null);
  const newCounter = React.useRef(0);

  const rows = React.useMemo(
    () => mergeContent(entity, records),
    [entity, records]
  );

  function openEdit(row: ContentRow) {
    setEditing({
      id: row.id,
      title: row.title,
      summary: row.summary,
      body: row.body,
      status: row.status,
      seoTitle: row.seoTitle,
      seoDescription: row.seoDescription,
      isNew: row.isNew,
    });
  }

  function openNew() {
    // Generate a unique id that doesn't collide with existing rows.
    let id = "";
    const taken = new Set(rows.map((r) => r.id));
    do {
      newCounter.current += 1;
      id = `new-${newCounter.current}`;
    } while (taken.has(id));
    setEditing({
      id,
      title: "",
      summary: "",
      body: "",
      status: "draft",
      seoTitle: "",
      seoDescription: "",
      isNew: true,
    });
  }

  function save() {
    if (!editing) return;
    upsert({
      key: contentKey(entity, editing.id),
      entity,
      id: editing.id,
      title: editing.title.trim() || "Untitled",
      summary: editing.summary,
      body: editing.body,
      status: editing.status,
      seoTitle: editing.seoTitle,
      seoDescription: editing.seoDescription,
      isNew: editing.isNew,
      updatedAt: "",
    });
    setEditing(null);
  }

  function quickStatus(row: ContentRow, status: ContentStatus) {
    const key = contentKey(entity, row.id);
    if (row.hasRecord) {
      setStatus(key, status);
    } else {
      // No record yet — create one from the seed values so the status sticks.
      upsert({
        key,
        entity,
        id: row.id,
        title: row.title,
        summary: row.summary,
        body: row.body,
        status,
        seoTitle: row.seoTitle,
        seoDescription: row.seoDescription,
        isNew: false,
        updatedAt: "",
      });
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-heading text-xl font-bold text-danish-navy">
            Content management
          </h2>
          <p className="text-sm text-muted-foreground">
            Edits persist in your browser; public pages use the seed in this demo.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Select
            value={entity}
            onValueChange={(v) => setEntity(v as ContentEntity)}
          >
            <SelectTrigger className="w-[170px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {ENTITIES.map((e) => (
                <SelectItem key={e} value={e}>
                  {ENTITY_LABELS[e]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button onClick={openNew}>
            <Plus className="h-4 w-4" />
            New {ENTITY_SINGULAR[entity].toLowerCase()}
          </Button>
        </div>
      </div>

      <Panel
        title={ENTITY_LABELS[entity]}
        description={`${rows.length} item${rows.length === 1 ? "" : "s"} · seed + your edits`}
        className="overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-sm">
            <thead>
              <tr className="border-b border-border text-left text-xs uppercase tracking-wide text-muted-foreground">
                <th className="px-3 py-2.5 font-medium">Title</th>
                <th className="px-3 py-2.5 font-medium">Status</th>
                <th className="px-3 py-2.5 font-medium">SEO title</th>
                <th className="px-3 py-2.5 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => {
                const archived = row.status === "archived";
                return (
                  <tr
                    key={row.id}
                    className={cn(
                      "border-b border-border/70 last:border-0",
                      archived && "opacity-50"
                    )}
                  >
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-danish-navy">
                          {row.title}
                        </span>
                        {row.isNew && (
                          <span className="rounded-full bg-danish-red-soft px-2 py-0.5 text-[10px] font-semibold uppercase text-danish-red">
                            New
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-3 py-3">
                      <ContentStatusBadge status={row.status} />
                    </td>
                    <td className="px-3 py-3 text-muted-foreground">
                      {truncate(row.seoTitle, 40)}
                    </td>
                    <td className="px-3 py-3">
                      <div className="flex items-center justify-end gap-1.5">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => openEdit(row)}
                        >
                          <Pencil className="h-3.5 w-3.5" />
                          Edit
                        </Button>
                        {row.status !== "published" ? (
                          <Button
                            size="sm"
                            variant="ghost"
                            className="text-emerald-700 hover:bg-emerald-50"
                            onClick={() => quickStatus(row, "published")}
                          >
                            <Check className="h-3.5 w-3.5" />
                            Publish
                          </Button>
                        ) : (
                          <Button
                            size="sm"
                            variant="ghost"
                            className="text-muted-foreground"
                            onClick={() => quickStatus(row, "archived")}
                          >
                            Archive
                          </Button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Panel>

      <Dialog open={!!editing} onOpenChange={(o) => !o && setEditing(null)}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>
              {editing?.isNew
                ? `New ${ENTITY_SINGULAR[entity].toLowerCase()}`
                : `Edit ${ENTITY_SINGULAR[entity].toLowerCase()}`}
            </DialogTitle>
          </DialogHeader>
          {editing && (
            <div className="space-y-4">
              <div className="space-y-1.5">
                <Label htmlFor="c-title">Title</Label>
                <Input
                  id="c-title"
                  value={editing.title}
                  onChange={(e) =>
                    setEditing({ ...editing, title: e.target.value })
                  }
                  placeholder="Enter a title"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="c-summary">Summary</Label>
                <Input
                  id="c-summary"
                  value={editing.summary}
                  onChange={(e) =>
                    setEditing({ ...editing, summary: e.target.value })
                  }
                  placeholder="Short summary / excerpt"
                />
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="c-body">Body (markdown ok)</Label>
                <textarea
                  id="c-body"
                  value={editing.body}
                  onChange={(e) =>
                    setEditing({ ...editing, body: e.target.value })
                  }
                  rows={6}
                  className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                  placeholder="Full body content…"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label>Status</Label>
                  <Select
                    value={editing.status}
                    onValueChange={(v) =>
                      setEditing({ ...editing, status: v as ContentStatus })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {STATUSES.map((s) => (
                        <SelectItem key={s} value={s} className="capitalize">
                          {s}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="c-seo-title">SEO title</Label>
                  <Input
                    id="c-seo-title"
                    value={editing.seoTitle}
                    onChange={(e) =>
                      setEditing({ ...editing, seoTitle: e.target.value })
                    }
                    placeholder="Meta title"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="c-seo-desc">SEO description</Label>
                <textarea
                  id="c-seo-desc"
                  value={editing.seoDescription}
                  onChange={(e) =>
                    setEditing({ ...editing, seoDescription: e.target.value })
                  }
                  rows={2}
                  className="flex w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                  placeholder="Meta description for search engines"
                />
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditing(null)}>
              Cancel
            </Button>
            <Button onClick={save}>Save changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
