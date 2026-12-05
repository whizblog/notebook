import { loadPosts } from '../../lib/whiz.mjs';
export const starter = 'notebook';
export const title = 'Notebook';
export const description =
  'A quiet, typography-first blog powered by Whiz headless mode.';
export const getPosts = () =>
  loadPosts(starter, { ...process.env, ...import.meta.env });
export const topicTags = (post) =>
  post.tags.filter((tag) => !tag.startsWith('starter-'));
export const formatDate = (date) =>
  new Date(date).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
