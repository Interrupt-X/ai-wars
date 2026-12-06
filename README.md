# AI Wars

[Read Masood Saleem’s blog](https://masoodsaleem-cangel.github.io/masoodsaleemaiwars.github.io/) · [Browse articles](https://masoodsaleem-cangel.github.io/masoodsaleemaiwars.github.io/articles/) · [Atom feed](https://masoodsaleem-cangel.github.io/masoodsaleemaiwars.github.io/feed.xml)

A custom Jekyll theme for GitHub Pages. The homepage displays the three most recent essays. The archive lists all published essays and lets readers search titles, descriptions, dates, and topics in the browser.

## Publish your next article

1. [Create a file in `_posts`](https://github.com/masoodsaleem-cangel/masoodsaleemaiwars.github.io/new/main/_posts). Name it `YYYY-MM-DD-short-title.md`, using the publication date and a unique lowercase slug.
2. Copy the example below into the file. Replace the title, description, tags, and body.
3. Commit the file to `main`. GitHub Pages rebuilds the site. Check [Actions](https://github.com/masoodsaleem-cangel/masoodsaleemaiwars.github.io/actions) for the result.

```markdown
---
title: "What I learned from my first compiler"
description: "One sentence about the essay for the homepage and search results."
tags: [Programming, C]
---

Write the opening paragraph here.

## A section heading

Continue with text, links, lists, or fenced code blocks.
```

Jekyll reads the date from the filename. The layout adds the title, author, date, and estimated reading time. Only the title is required in the example. If you omit the description, the preview uses the first paragraph. Use a current or past date in Pakistan time. A future date needs a rebuild on or after that date.

To add a cover, upload your image to `assets/images/` and add these lines above the second `---` in the post.

```yaml
image: /assets/images/my-cover.webp
image_alt: "Describe what readers should notice in the image"
```

Posts without an image use a text-only layout. To leave a post off the site, set `published: false`. The source repository is public, so keep private drafts elsewhere.

## Personalize the site

- Change the author, tagline, GitHub profile, or site address in [`_config.yml`](_config.yml).
- Edit the author introduction in [`about.html`](about.html).
- Edit the illustrated title in [`_includes/wordmark.html`](_includes/wordmark.html) if you rename the blog.
- Adjust colors and spacing in [`assets/style.css`](assets/style.css). The site serves its own images and fonts.

## Preview locally

With Ruby and Bundler installed, run `bundle install` and then `bundle exec jekyll serve`. Open the local URL printed by Jekyll, including the project path.

GitHub Pages uses **Deploy from a branch** with **main** and **/ (root)**. This is a project site. If you rename the repository or add a custom domain, update `url` and `baseurl` in `_config.yml`.

Space Grotesk and Manrope are distributed under the SIL Open Font License. Their license files are in [assets/fonts](assets/fonts/).
