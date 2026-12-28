import { TouchEvent } from "react";

let swipe: { y: number; atTop: boolean; atBottom: boolean } | undefined;

// fullPage ignores swipes that start on a `.scrollable` text. These handlers go
// to the next or previous section when the text has no further to scroll.
export const swipePastText = {
  onTouchStart: (event: TouchEvent) => {
    const text = (event.target as Element).closest(".scrollable");
    swipe = text
      ? {
          y: event.touches[0].clientY,
          atTop: text.scrollTop <= 1,
          atBottom: text.scrollTop + text.clientHeight >= text.scrollHeight - 1,
        }
      : undefined;
  },
  onTouchEnd: (event: TouchEvent) => {
    if (!swipe) return;
    const distance = swipe.y - event.changedTouches[0].clientY;
    if (distance > 50 && swipe.atBottom) window.fullpage_api.moveSectionDown();
    if (distance < -50 && swipe.atTop) window.fullpage_api.moveSectionUp();
  },
};
