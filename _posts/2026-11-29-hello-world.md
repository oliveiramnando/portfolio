---
title: "Hello, world"
description: "Why I started this blog and what I plan to write about."
tags: [meta]
---

This is a sample post so you can see how the blog looks. Everything above the
"more" comment marker (see the post template in `_drafts/`) becomes the excerpt
shown in post lists.

<!--more-->

## Writing a new post

1. Create a file in `_posts/` named `YYYY-MM-DD-your-title.md`.
2. Add the front matter block at the top (title, description, tags).
3. Write in Markdown, commit, and push — GitHub Pages rebuilds the site automatically.

## Formatting examples

Inline `code`, **bold**, *italic*, and [links](https://jekyllrb.com) all work.

> Blockquotes look like this.

```python
def greet(name: str) -> str:
    return f"Hello, {name}!"
```

Images go in `assets/img/` and are referenced like this:

{% raw %}
```markdown
![Alt text]({{ '/assets/img/your-image.png' | relative_url }})
```
{% endraw %}

Delete this post (or keep it as your first) whenever you're ready.
