// The shop must never be indexed. Plenty's pages set the robots meta from the editor settings ("all")
// after hydration, which would replace the static noindex tag. Rewrite every robots tag on resolve.
const ROBOTS = 'noindex, nofollow';

export default defineNuxtPlugin(() => {
  const head = injectHead();
  head?.hooks?.hook('tags:resolve', (ctx) => {
    for (const tag of ctx.tags) {
      if (tag.tag === 'meta' && tag.props.name === 'robots') {
        tag.props.content = ROBOTS;
      }
    }
  });
});
