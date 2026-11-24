import type { PageServerLoad } from './$types';


export const prerender: boolean = false;

// ref: https://scottspence.com/posts/passing-sveltekit-page-server-js-data-to-page-js

export const load: PageServerLoad = async ({ url }) => {
  // vars
  const query: string = url.searchParams.get('query') || '';
  // return
  // note: make sure to pass data through on +page.ts too
  return {
    query,
  };
};
