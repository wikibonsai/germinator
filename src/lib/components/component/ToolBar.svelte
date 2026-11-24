<script lang='ts'>
  import { readCase, recase } from '$lib/entry/case';
  import { mkdnFrmt, resultMkdn } from '$lib/util/store';
  import AbtBtn from '$lib/components/element/AbtBtn.svelte';
  import CpyBtn from '$lib/components/element/CpyBtn.svelte';
  import OptsBtn from '$lib/components/element/OptsBtn.svelte';
  import RepoBtn from '$lib/components/element/RepoBtn.svelte';
  import RsltFrmtBtn from '$lib/components/element/RsltFrmtBtn.svelte';
  import ShareBtn from '$lib/components/element/ShareBtn.svelte';
</script>

<div class="toolbar-container">
  <RsltFrmtBtn />
  <CpyBtn markdown={recase($resultMkdn.all, readCase($mkdnFrmt.caseKind))} />
  <ShareBtn />
  <OptsBtn />
  <AbtBtn />
  <RepoBtn />
</div>

<style>
  .toolbar-container {
    display: flex;
    align-items: center;
    gap: 0.25rem;
  }

  .toolbar-container :global(.util-btn) {
    box-sizing: border-box;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 0;
    width: 2.1rem;
    height: 2.1rem;
    margin: 0;
    padding: 0.35rem;
  }

  .toolbar-container :global(.util-btn .mask-icon),
  .toolbar-container :global(.util-btn svg) {
    width: 1.15rem;
    height: 1.15rem;
  }
</style>
