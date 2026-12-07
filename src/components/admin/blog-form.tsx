"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import type { BlogBodyBlock, BlogPost } from "@/data/types";
import { idleFormState, type AdminFormState } from "@/lib/admin/form-state";
import { BLOG_CATEGORIES, PUBLICATION_STATUSES } from "@/lib/admin/options";
import { Choice, Field } from "./fields";
import { FormAlerts, ImagePathNote } from "./messages";
import { SaveBar } from "./login-form";

type DeskAction = (state: AdminFormState, formData: FormData) => Promise<AdminFormState>;

interface BodyDraft {
  type: BlogBodyBlock["type"];
  text: string;
  items: string;
  src: string;
  alt: string;
  caption: string;
  attribution: string;
}

function blank(type: BodyDraft["type"] = "paragraph"): BodyDraft {
  return { type, text: "", items: "", src: "", alt: "", caption: "", attribution: "" };
}

function fromBlocks(blocks: BlogBodyBlock[]): BodyDraft[] {
  return blocks.map((block) => {
    if (block.type === "list") return { ...blank("list"), items: block.items.join("\n") };
    if (block.type === "image") {
      return { ...blank("image"), src: block.src, alt: block.alt, caption: block.caption ?? "" };
    }
    if (block.type === "quote") {
      return { ...blank("quote"), text: block.text, attribution: block.attribution ?? "" };
    }
    return { ...blank(block.type), text: block.text };
  });
}

function options(values: readonly string[]) {
  return values.map((value) => ({ value, label: value }));
}

export function BlogForm({
  action,
  post,
  cancelHref,
}: {
  action: DeskAction;
  post?: BlogPost;
  cancelHref: string;
}) {
  const [state, formAction, pending] = useActionState(action, idleFormState);
  const [blocks, setBlocks] = useState<BodyDraft[]>(post ? fromBlocks(post.body) : [blank()]);

  function update(index: number, patch: Partial<BodyDraft>) {
    setBlocks((current) => current.map((block, blockIndex) => (blockIndex === index ? { ...block, ...patch } : block)));
  }

  return (
    <form action={formAction} className="space-y-6">
      <FormAlerts state={state} />
      <ImagePathNote />
      <div className="grid gap-4 sm:grid-cols-2">
        {post ? (
          <p className="text-sm text-ink sm:col-span-2">
            <span className="font-semibold">Web address: </span>
            <span className="font-mono text-xs">{post.slug}</span>
          </p>
        ) : (
          <Field label="Web address" name="slug" required hint="Lowercase words separated by hyphens. This becomes the public link." />
        )}
        <Choice label="Status" name="status" value={post?.status ?? "draft"} options={options(PUBLICATION_STATUSES)} hint="Draft stays off the public site." />
        <Choice label="Category" name="category" value={post?.category ?? BLOG_CATEGORIES[0]} options={options(BLOG_CATEGORIES)} required />
        <Field label="Date" name="publishedAt" type="date" required defaultValue={post?.publishedAt ?? ""} />
        <Field label="Title" name="title" required defaultValue={post?.title ?? ""} />
        <Field label="Author" name="author" required defaultValue={post?.author ?? ""} />
        <div className="sm:col-span-2">
          <Field label="Excerpt" name="excerpt" required multiline rows={3} defaultValue={post?.excerpt ?? ""} />
        </div>
        <Field label="Cover image path" name="coverImage" required defaultValue={post?.coverImage ?? ""} />
        <Field label="Cover description" name="coverAlt" required defaultValue={post?.coverAlt ?? ""} hint="Describe what the photo shows." />
      </div>

      <fieldset className="space-y-4 border border-border px-4 py-4">
        <legend className="px-1 text-sm font-semibold">Body</legend>
        {blocks.map((block, index) => (
          <div key={`body-${index}`} className="space-y-3 border border-border bg-surface p-3">
            <label className="block text-sm font-semibold text-ink">
              Section type
              <select
                name={`body.${index}.type`}
                value={block.type}
                onChange={(event) => update(index, { type: event.target.value as BodyDraft["type"] })}
                className="mt-1.5 w-full border border-border bg-paper px-3 py-2 text-sm font-normal"
              >
                <option value="paragraph">Paragraph</option>
                <option value="heading">Heading</option>
                <option value="list">List</option>
                <option value="quote">Quote</option>
                <option value="image">Image</option>
              </select>
            </label>
            {block.type === "list" ? (
              <label className="block text-sm font-semibold text-ink">
                Items
                <textarea name={`body.${index}.items`} rows={4} value={block.items} onChange={(event) => update(index, { items: event.target.value })} className="mt-1.5 w-full border border-border bg-paper px-3 py-2 text-sm font-normal" />
                <span className="mt-1 block font-normal text-muted-foreground">One item per line.</span>
              </label>
            ) : null}
            {block.type === "image" ? (
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block text-sm font-semibold text-ink">
                  Image path
                  <input name={`body.${index}.src`} value={block.src} onChange={(event) => update(index, { src: event.target.value })} className="mt-1.5 w-full border border-border bg-paper px-3 py-2 text-sm font-normal" />
                </label>
                <label className="block text-sm font-semibold text-ink">
                  Description
                  <input name={`body.${index}.alt`} value={block.alt} onChange={(event) => update(index, { alt: event.target.value })} className="mt-1.5 w-full border border-border bg-paper px-3 py-2 text-sm font-normal" />
                </label>
                <label className="block text-sm font-semibold text-ink sm:col-span-2">
                  Caption
                  <input name={`body.${index}.caption`} value={block.caption} onChange={(event) => update(index, { caption: event.target.value })} className="mt-1.5 w-full border border-border bg-paper px-3 py-2 text-sm font-normal" />
                </label>
              </div>
            ) : null}
            {block.type === "paragraph" || block.type === "heading" || block.type === "quote" ? (
              <label className="block text-sm font-semibold text-ink">
                Text
                <textarea name={`body.${index}.text`} rows={block.type === "heading" ? 2 : 4} value={block.text} onChange={(event) => update(index, { text: event.target.value })} className="mt-1.5 w-full border border-border bg-paper px-3 py-2 text-sm font-normal" />
              </label>
            ) : null}
            {block.type === "quote" ? (
              <label className="block text-sm font-semibold text-ink">
                Attribution
                <input name={`body.${index}.attribution`} value={block.attribution} onChange={(event) => update(index, { attribution: event.target.value })} className="mt-1.5 w-full border border-border bg-paper px-3 py-2 text-sm font-normal" />
              </label>
            ) : null}
            <div className="flex flex-wrap gap-2">
              <button type="button" className="action-secondary min-h-9 px-3 text-xs" onClick={() => setBlocks((current) => move(current, index, -1))}>Move up</button>
              <button type="button" className="action-secondary min-h-9 px-3 text-xs" onClick={() => setBlocks((current) => move(current, index, 1))}>Move down</button>
              <button type="button" className="min-h-9 border border-destructive px-3 text-xs font-semibold text-destructive" onClick={() => setBlocks((current) => current.filter((_, blockIndex) => blockIndex !== index))}>Remove</button>
            </div>
          </div>
        ))}
        <button type="button" className="action-secondary" onClick={() => setBlocks((current) => [...current, blank()])}>
          Add section
        </button>
      </fieldset>
      <SaveBar pending={pending} label={post ? "Save changes" : "Create post"} />
      <p className="text-sm">
        <Link href={cancelHref} className="text-primary underline-offset-4 hover:underline">Back to blogs</Link>
      </p>
    </form>
  );
}

function move<T>(items: T[], index: number, direction: -1 | 1): T[] {
  const next = index + direction;
  if (next < 0 || next >= items.length) return items;
  const copy = [...items];
  const [item] = copy.splice(index, 1);
  if (!item) return items;
  copy.splice(next, 0, item);
  return copy;
}
