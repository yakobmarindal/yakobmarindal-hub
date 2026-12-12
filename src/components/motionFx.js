const MAX_TILT_DEG = 2.6;

/**
 * Progressive-enhancement cursor spotlight and <= 3deg Bento card tilt.
 * Activates only on fine pointers when prefers-reduced-motion is NOT reduce.
 */
export function createMotionFx({ root, windowObj = globalThis.window } = {}) {
  if (!root || !windowObj || typeof windowObj.matchMedia !== 'function') {
    return Object.freeze({ active: false, destroy: () => {} });
  }

  const finePointerQuery = windowObj.matchMedia('(pointer: fine)');
  const reducedMotionQuery = windowObj.matchMedia('(prefers-reduced-motion: reduce)');

  let rafId = null;
  let pendingX = null;
  let pendingY = null;
  let active = false;
  let activeCard = null;

  function canActivate() {
    return Boolean(finePointerQuery.matches) && !Boolean(reducedMotionQuery.matches);
  }

  function clearTransforms() {
    const cards = root.querySelectorAll('[data-bento-tilt="true"]');
    for (const card of cards) {
      card.style.transform = '';
    }
    activeCard = null;
  }

  function cancelPendingFrame() {
    if (rafId !== null && typeof windowObj.cancelAnimationFrame === 'function') {
      windowObj.cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function flushSpotlight() {
    rafId = null;
    if (!active || pendingX === null || pendingY === null) {
      return;
    }
    const rect = root.getBoundingClientRect();
    const relX = rect.width > 0 ? ((pendingX - rect.left) / rect.width) * 100 : 50;
    const relY = rect.height > 0 ? ((pendingY - rect.top) / rect.height) * 100 : 18;
    root.style.setProperty('--spot-x', `${relX.toFixed(2)}%`);
    root.style.setProperty('--spot-y', `${relY.toFixed(2)}%`);
  }

  function onPointerMove(event) {
    if (!active) {
      return;
    }
    pendingX = event.clientX;
    pendingY = event.clientY;

    if (rafId === null && typeof windowObj.requestAnimationFrame === 'function') {
      rafId = windowObj.requestAnimationFrame(flushSpotlight);
    }

    const targetCard = event.target?.closest?.('[data-bento-tilt="true"]') ?? null;
    if (activeCard && activeCard !== targetCard) {
      activeCard.style.transform = '';
    }
    activeCard = targetCard;

    if (targetCard) {
      const rect = targetCard.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const px = (event.clientX - rect.left) / rect.width - 0.5;
        const py = (event.clientY - rect.top) / rect.height - 0.5;
        const rotateY = Math.max(-MAX_TILT_DEG, Math.min(MAX_TILT_DEG, px * MAX_TILT_DEG * 2));
        const rotateX = Math.max(-MAX_TILT_DEG, Math.min(MAX_TILT_DEG, -py * MAX_TILT_DEG * 2));
        targetCard.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
      }
    }
  }

  function onPointerLeave() {
    clearTransforms();
  }

  function enable() {
    if (active) {
      return;
    }
    active = true;
    root.addEventListener('pointermove', onPointerMove, { passive: true });
    root.addEventListener('pointerleave', onPointerLeave, { passive: true });
  }

  function disable() {
    if (!active) {
      clearTransforms();
      return;
    }
    active = false;
    root.removeEventListener('pointermove', onPointerMove);
    root.removeEventListener('pointerleave', onPointerLeave);
    cancelPendingFrame();
    clearTransforms();
    root.style.removeProperty('--spot-x');
    root.style.removeProperty('--spot-y');
  }

  function handleMediaChange() {
    if (canActivate()) {
      enable();
    } else {
      disable();
    }
  }

  if (canActivate()) {
    enable();
  }

  if (typeof reducedMotionQuery.addEventListener === 'function') {
    reducedMotionQuery.addEventListener('change', handleMediaChange);
    finePointerQuery.addEventListener('change', handleMediaChange);
  }

  function destroy() {
    disable();
    if (typeof reducedMotionQuery.removeEventListener === 'function') {
      reducedMotionQuery.removeEventListener('change', handleMediaChange);
      finePointerQuery.removeEventListener('change', handleMediaChange);
    }
  }

  return Object.freeze({
    get active() {
      return active;
    },
    destroy
  });
}
