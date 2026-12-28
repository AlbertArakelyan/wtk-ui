---
name: blog-post
description: How to write a post for the WTK UI blog. Covers the file, its frontmatter and the writing style. Use when adding or editing anything in src/content/docs/blog/.
---

# Blog posts

The blog runs on the `starlight-blog` plugin. A post is one file: `src/content/docs/blog/{kebab-case-title}.md`, or `.mdx` when it needs components. The file name becomes the URL, so don't rename a published post.

## Ask first

Get the topic and the points from the user. Don't invent reasons, results, numbers or plans.

## Frontmatter

```yaml
---
title: Introducing WTK UI
description: One sentence, used by search engines.
date: 2026-12-28
excerpt: One or two sentences, shown in the list of posts.
---
```

- `title` is in sentence case. `date` is the day it goes online.
- Add `draft: true` to keep a post out of the production build.
- For tags, authors or cover images, check the plugin's docs first (`astro-docs-researcher` agent).

## Writing

Follow "Writing" in `CLAUDE.md`. For posts also:

- Start with the point. No introduction about the state of web development.
- Name the actual thing: the component, the file, the number.
- Vary the length of paragraphs. Use a list only for things that are a list.
- Mention what doesn't work yet or what it costs, when that's part of the story.
- Stop when the point is made. No summary, no grand closing.
- Link to the docs with site paths: `/docs/setup/`.

A post describes the day it was written. Don't update old ones to match newer versions, except to fix a mistake.

## Check

Run `yarn build`, look at `/blog/` and the post, then run the `anti-ai-slop-reviewer` agent.
