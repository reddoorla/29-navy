<script lang="ts">
  import { onMount } from "svelte";
  import { X } from "@lucide/svelte";
  import { trapFocus } from "$lib/actions/trapFocus";
  import { fade } from "$lib/transitions";

  const DISMISSED_KEY = "landscape-dialog-dismissed";

  let showLandscapeModal = $state(false);
  let dismissed = false;
  let focusedBefore: Element | null = null;

  // Reading or writing sessionStorage throws when the browser blocks storage;
  // `dismissed` alone then holds until the next full page load.
  function wasDismissed() {
    try {
      return sessionStorage.getItem(DISMISSED_KEY) !== null;
    } catch {
      return false;
    }
  }

  function dismiss() {
    dismissed = true;
    showLandscapeModal = false;
    try {
      sessionStorage.setItem(DISMISSED_KEY, "1");
    } catch {
      return;
    }
  }

  // On a page that loaded sideways nothing had focus, and leaving it on <body>
  // would start the next Tab after the removed dialog, at the page's end.
  const focusAfterClose = () =>
    focusedBefore && focusedBefore !== document.body
      ? undefined
      : document.getElementById("main-content");

  onMount(() => {
    dismissed = wasDismissed();
    // `pointer: coarse` avoids the false positives on touchscreen laptops that
    // a `maxTouchPoints > 0` check would produce.
    const coarse = window.matchMedia("(pointer: coarse)");
    const landscape = window.matchMedia("(orientation: landscape) and (max-width: 1023px)");

    const update = () => {
      const show = !dismissed && coarse.matches && landscape.matches;
      if (show && !showLandscapeModal) focusedBefore = document.activeElement;
      showLandscapeModal = show;
    };

    update();
    coarse.addEventListener("change", update);
    landscape.addEventListener("change", update);
    return () => {
      coarse.removeEventListener("change", update);
      landscape.removeEventListener("change", update);
    };
  });
</script>

{#if showLandscapeModal}
  <div
    transition:fade
    use:trapFocus={{ onEscape: dismiss, restoreFocus: focusAfterClose }}
    role="dialog"
    aria-modal="true"
    aria-labelledby="landscape-heading"
    class="w-screen h-screen fixed bg-black flex justify-center items-center top-0 left-0 z-50"
  >
    <button
      type="button"
      class="absolute top-4 right-8 flex min-h-11 min-w-11 cursor-pointer items-center justify-center text-white"
      onclick={dismiss}
      aria-label="Close"
    >
      <X size={24} />
    </button>
    <h3 id="landscape-heading" class="text-white">Please Switch to Portrait Mode</h3>
  </div>
{/if}
