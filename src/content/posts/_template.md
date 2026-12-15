---
# TEMPLATE: files starting with "_" are ignored by the site.
# To write a post: copy this file, rename it without the "_"
# (e.g. first-post.md; the file name becomes the URL), and fill it in.
# Only "title" is required. Delete any line you don't need.
title: "Post title"
date: "2027-01-01"                  # YYYY-MM-DD, newest shown first
author: "Seán White"
description: "One-sentence summary shown on the Blog list and in link previews."
tags:
  - "Machine Learning"
  - "Research"
# external_url: "https://..."       # optional: link to a related paper, repo, etc.
# image: "/images/post-cover.png"   # optional: preview picture when the link is shared (file in public/images/)
---

Opening paragraph. Reading time is worked out automatically.

## A section heading

Normal **markdown** works: *italics*, [links](https://example.com), lists, quotes.

> A quotation.

Inline maths like $\mathbb{E}[X]$ and display maths:

$$
p(\theta \mid x) = \frac{p(x \mid \theta)\, p(\theta)}{p(x)}
$$

Code:

```python
import numpy as np
print(np.mean([1, 2, 3]))
```

<!--
  Images: put the image file in this folder next to the post, then use a
  relative path (move the line out of this comment to use it):

  ![Description of the image](./my-figure.png)
-->
