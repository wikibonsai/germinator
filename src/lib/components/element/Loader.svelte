<!-- sprout loader — SproutIcon's geometry (real curved leaves, not CSS
     ellipses), animated as a grow loop: stem rises, the leaves unfurl from
     their stem joints (small left, then the tall right), brief fade, regrow.
     vs the icon: each leaf is shifted 1.5 INWARD so their bases cross over
     the stem column — the rectangle's top hides behind the fused leaf base
     and only a V shows between the pair (the seedling silhouette); the stem
     top rises to y=19.5 to backfill the crotch in the same green.
     transform-box: fill-box lets each path scale/rotate about its own joint
     corner instead of the svg origin. -->
<div class="sprout-loader">
  <svg viewBox="0 0 32 32" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
    <path class="stem" d="M15 19.5h2v10.5h-2z"/>
    <path class="leaf left" d="M16.5 20.5C16.5 14.2 12.9 10 6.5 10c0 6.3 3.6 10.5 10 10.5z"/>
    <path class="leaf right" d="M15.5 20.5c0-8.6 4.9-14.5 13-14.5 0 8.6-4.9 14.5-12 14.5z"/>
  </svg>
</div>

<style>
  .sprout-loader {
    width: 72px;
    height: 72px;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
  }

  svg {
    display: block;
    animation: sproutCycle 2.2s linear infinite;
  }

  path {
    fill: #31af31;
    transform-box: fill-box;
  }

  .stem {
    transform-origin: 50% 100%;
    animation: growStem 2.2s ease-out infinite;
  }

  /* origins = the leaf's attachment corner on the stem (left leaf joins at its
     bottom-right, right leaf at its bottom-left) so the unfurl pivots from the
     joint, the way a leaf actually opens */
  .leaf {
    animation-duration: 2.2s;
    animation-timing-function: ease-out;
    animation-iteration-count: infinite;
  }

  .leaf.left {
    transform-origin: 100% 100%;
    animation-name: unfurlLeft;
  }

  .leaf.right {
    transform-origin: 0% 100%;
    animation-name: unfurlRight;
  }

  @keyframes growStem {
    0%        { transform: scaleY(0.12); }
    38%, 100% { transform: scaleY(1); }
  }

  @keyframes unfurlLeft {
    0%, 26%   { transform: scale(0) rotate(25deg); }
    54%, 100% { transform: scale(1) rotate(0deg); }
  }

  @keyframes unfurlRight {
    0%, 44%   { transform: scale(0) rotate(-25deg); }
    76%, 100% { transform: scale(1) rotate(0deg); }
  }

  /* fade out at cycle end so the reset reads as a fresh sprout, not a snap */
  @keyframes sproutCycle {
    0%       { opacity: 0; }
    8%, 90%  { opacity: 1; }
    100%     { opacity: 0; }
  }
</style>
