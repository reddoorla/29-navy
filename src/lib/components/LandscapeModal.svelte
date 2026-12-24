<script lang="ts">
  import { onMount } from "svelte";
  import { X } from "@lucide/svelte";
  import { trapFocus } from "$lib/actions/trapFocus";
  import { fade } from "$lib/transitions";

  const DISMISSED_KEY = "landscape-dialog-dismissed";

  let showLandscapeModal = $state(false);
  let dismissed = false;
  let focusedBefore: HTMLElement | null = null;
  let closeEl = $state<HTMLButtonElement>();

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

  // Focus goes back to the control that had it. When none did, or it is gone
  // or hidden at this width (the menu's burger is), the main content takes it.
  const focusAfterClose = () =>
    focusedBefore !== document.body && focusedBefore?.getClientRects().length
      ? focusedBefore
      : document.getElementById("main-content");

  // Turned back mid-fade, Svelte revives this same dialog without remounting
  // it, so `trapFocus` does not move focus in a second time.
  const focusClose = () => closeEl?.focus({ preventScroll: true });

  const holdLayer = (_: Element) => ({ duration: 400 });

  onMount(() => {
    dismissed = wasDismissed();
    // `pointer: coarse` avoids the false positives on touchscreen laptops that
    // a `maxTouchPoints > 0` check would produce.
    const coarse = window.matchMedia("(pointer: coarse)");
    const landscape = window.matchMedia("(orientation: landscape) and (max-width: 1023px)");

    const update = () => {
      const show = !dismissed && coarse.matches && landscape.matches;
      if (show && !closeEl) focusedBefore = document.activeElement as HTMLElement | null;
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
  <!-- A second tap on the X would land on the page's own links: Svelte makes
       the dialog inert while it fades, and reduced motion has no fade. This
       layer takes it; the empty span keeps the layer up for 400ms either way
       (on the layer itself, the transition would make that inert too). -->
  <div class="fixed inset-0 z-50">
    <span out:holdLayer></span>
    <div
      transition:fade
      onintrostart={focusClose}
      use:trapFocus={{ onEscape: dismiss, restoreFocus: focusAfterClose }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="landscape-heading"
      class="w-screen h-screen fixed bg-black flex justify-center items-center top-0 left-0 z-50"
    >
      <button
        bind:this={closeEl}
        type="button"
        class="absolute top-4 right-8 flex min-h-11 min-w-11 cursor-pointer items-center justify-center text-white"
        onclick={dismiss}
        aria-label="Close"
      >
        <X size={24} />
      </button>
      <h3 id="landscape-heading" class="text-white">Please Switch to Portrait Mode</h3>
    </div>
  </div>
{/if}
