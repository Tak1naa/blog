"use strict";

// The forum supplies bare HTML headings. Add targets only to rendered pages,
// leaving the copied source and any existing Markdown anchors untouched.
hexo.extend.filter.register("after_post_render", (post) => {
  if (!post.forum_url || !post.content) return post;
  let index = 0;
  post.content = post.content.replace(/<h([1-6])>/g, (_, level) =>
    `<h${level} id="forum-heading-${++index}">`);
  return post;
});
