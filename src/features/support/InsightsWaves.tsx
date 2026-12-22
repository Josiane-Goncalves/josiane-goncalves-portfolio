// The narrow viewBox with "meet" makes the waves always scale by height, so they
// never distort; the paths extend far past it to fill wide containers, which
// clip the excess.
export function InsightsWaves() {
  return (
    <div className="insights-waves" data-insights-waves="">
      <svg
        aria-hidden="true"
        className="insights-waves__graphic"
        focusable="false"
        preserveAspectRatio="xMidYMid meet"
        viewBox="130 0 60 96"
      >
        <path
          className="insights-waves__line insights-waves__line--primary"
          d="M-1044 50C-1008 82 -978 82 -942 50C-906 18 -876 18 -840 50C-804 82 -774 82 -738 50C-702 18 -672 18 -636 50C-600 82 -570 82 -534 50C-498 18 -468 18 -432 50C-396 82 -366 82 -330 50C-294 18 -264 18 -228 50C-192 82 -162 82 -126 50C-90 18 -60 18 -24 50C12 82 42 82 78 50C114 18 144 18 180 50C216 82 246 82 282 50C318 18 348 18 384 50C420 82 450 82 486 50C522 18 552 18 588 50C624 82 654 82 690 50C726 18 756 18 792 50C828 82 858 82 894 50C930 18 960 18 996 50C1032 82 1062 82 1098 50C1134 18 1164 18 1200 50"
        />
        <path
          className="insights-waves__line insights-waves__line--secondary"
          d="M-1046 58C-1010 78 -980 78 -944 58C-908 34 -878 34 -842 58C-806 78 -776 78 -740 58C-704 34 -674 34 -638 58C-602 78 -572 78 -536 58C-500 34 -470 34 -434 58C-398 78 -368 78 -332 58C-296 34 -266 34 -230 58C-194 78 -164 78 -128 58C-92 34 -62 34 -26 58C10 78 40 78 76 58C112 34 142 34 178 58C214 78 244 78 280 58C316 34 346 34 382 58C418 78 448 78 484 58C520 34 550 34 586 58C622 78 652 78 688 58C724 34 754 34 790 58C826 78 856 78 892 58C928 34 958 34 994 58C1030 78 1060 78 1096 58C1132 34 1162 34 1198 58"
        />
        <path
          className="insights-waves__line insights-waves__line--tertiary"
          d="M-1042 38C-1006 54 -976 54 -940 38C-904 20 -874 20 -838 38C-802 54 -772 54 -736 38C-700 20 -670 20 -634 38C-598 54 -568 54 -532 38C-496 20 -466 20 -430 38C-394 54 -364 54 -328 38C-292 20 -262 20 -226 38C-190 54 -160 54 -124 38C-88 20 -58 20 -22 38C14 54 44 54 80 38C116 20 146 20 182 38C218 54 248 54 284 38C320 20 350 20 386 38C422 54 452 54 488 38C524 20 554 20 590 38C626 54 656 54 692 38C728 20 758 20 794 38C830 54 860 54 896 38C932 20 962 20 998 38C1034 54 1064 54 1100 38C1136 20 1166 20 1202 38"
        />
      </svg>
    </div>
  );
}
