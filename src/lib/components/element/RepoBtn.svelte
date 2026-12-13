<script lang='ts'>
  import { URL_REPO_GERMINATOR } from '$lib/util/const';
  import GitHubIcon from '../icons/GitHubIcon.svelte';
</script>

<a id="repoButton"
   class="util-btn"
   href={URL_REPO_GERMINATOR}
   target="_blank"
   rel="external noreferrer"
   title="GitHub"
   aria-label="Germinator on GitHub">
  <GitHubIcon class="w-6 h-6" />
</a>
