<script lang='ts'>
  import { onMount } from 'svelte';
  import { isMarkdown, theme } from '$lib/util/store';

  $: resultFormatIcon = $isMarkdown
                        ? `/img/icons/icons8-mind-map-30-${$theme}.png`
                        : `/img/icons/icons8-markdown-30-${$theme}.png`;

  onMount(() => {
    $isMarkdown = (localStorage.getItem('is-markdown') === 'true');
  });

  function toggleRsltFrmt(): void {
    $isMarkdown = !$isMarkdown;
    localStorage.setItem('is-markdown', String($isMarkdown));
  }
</script>

<button id="resultFormatButton"
        class="util-btn"
        title="Result Format"
        on:click={toggleRsltFrmt}>
        <span id="resultFormatIcon" role="img" aria-label="Toggle Format" class="mask-icon" style="--icon: url('{resultFormatIcon}')"></span>
</button>
