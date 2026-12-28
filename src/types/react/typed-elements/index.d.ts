import React from "react";

declare global {
  namespace JSX {
    type MuiIconSize = "xx-small" | "x-small" | "small" | "medium" | "large" | "x-large" | "xx-large";

    interface MuiIconProps extends React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> {
      family?: "sf-symbols" | "soft" | "cut" | "echo" | "fold" | "grove" | "zine" | "jal" | "ana";
      palette?: "tonal" | "multicolour";
      size?: MuiIconSize;
      color?: string;
      slot?: "start" | "end" | "before" | "after";
    }

    interface IntrinsicElements {
      // INPUTS
      "mui-addon": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>;

      "mui-field": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        variant?: "default" | "info" | "success" | "warning" | "error" | string;
        label?: string;
        "hide-label"?: boolean;
        message?: string;
      };

      "mui-file-upload": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        variant?: "default" | "dropzone" | "compact";
        "accepted-file-types"?: string;
        "current-file-name"?: string;
        multiple?: boolean;
        "max-files"?: number;
        "max-file-size"?: string | number;
        preview?: boolean;
        disabled?: boolean;
        acceptedFileTypes?: string;
        currentFileName?: string;
      };

      "mui-input": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        variant?: "default" | "success" | "warning" | "error" | string;
        type?: "text" | "password" | "email" | "number" | "search" | "tel" | "url" | "date" | "time" | string;
        id?: string;
        label: string;
        "hide-label"?: boolean;
        disabled?: boolean;
        name?: string;
        value?: string;
        placeholder?: string;
      };
      "mui-color-input": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        variant?: "default" | "field";
        value?: string;
        name?: string;
        id?: string;
        label?: string;
        description?: string;
        size?: "x-small" | "small" | "medium" | "large";
        disabled?: boolean;
        "hide-label"?: boolean;
        "hide-value"?: boolean;
        "hide-text"?: boolean;
        gap?: string;
        copyable?: boolean;
        "no-copy"?: boolean;
      };

      "mui-checkbox": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        id?: string;
        checked?: boolean;
        disabled?: boolean;
        name?: string;
        value?: string;
        // Optional: hides the label for screen-readers only
        "hide-label"?: boolean;
        // Custom property to pass a string label if using attribute instead of slot
        label?: string;
      };

      "mui-combobox": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        options: string;
        columns?: string;
        label: string;
        placeholder?: string;
        "hide-label"?: boolean;
        multiple?: boolean;
        "item-style"?: "chip" | "status";
        placement?: "before" | "after";
        size?: "x-small" | "small" | "medium" | "large";
        disabled?: boolean;
        required?: boolean;
        name?: string;
        value?: string;
      };

      "mui-select": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        options: string;
        id?: string;
        label: string;
        "hide-label"?: boolean;
        disabled?: boolean;
        name?: string;
        value?: string;
      };

      "mui-switch": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        label: string;
        disabled?: boolean;
        checked?: boolean;
      };

      // CONTENT
      "mui-body": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        trim?: "start" | "end" | "both";
        wrap?: "balance" | "pretty";
        tabular?: boolean;
        size?: "x-small" | "small" | "medium" | "large";
        weight?: "regular" | "medium" | "bold";
        variant?: "default" | "optional" | "success" | "warning" | "error" | string;
        class?: string;
      };

      "mui-cell": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        heading?: boolean;
        action?: boolean;
        checkbox?: boolean;
        class?: string;
      };

      "mui-code": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        size?: "x-small" | "small" | "medium" | "large" | string;
      };

      "mui-heading": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        trim?: "start" | "end" | "both";
        wrap?: "balance" | "pretty";
        tabular?: boolean;
        size?: string;
        level?: string;
        style?: React.CSSProperties & { [key: `--${string}`]: string | undefined };
      };

      "mui-image": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>;

      "mui-list": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        as?: "ul" | "ol" | string;
        style?: React.CSSProperties;
        class?: string;
      };

      "mui-list-item": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        size?: "x-small" | "small" | "medium" | "large" | string;
        weight?: "regular" | "medium" | "bold" | string;
      };

      "mui-message": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        "start-accent"?: "none" | "solid" | "pattern";
        size?: "small" | "medium" | "large";
        heading: string;
        icon?: string;
        variant?: "neutral" | "positive" | "info" | "warning" | "attention" | string;
        style?: React.CSSProperties;
        class?: string;
      };

      "mui-quote": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>;

      "mui-smart-card": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        number: number;
        state?: "frozen" | string;
        logo?: string;
        "logo-height"?: number | "auto";
        variant?: "plain" | "animated" | string;
        partner?: string;
        type?: string;
        "bg-color"?: string;
        "bg-image"?: string;
        inverted?: boolean;
      };

      // LAYOUT
      "mui-accordion-core": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>;

      "mui-accordion-block": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        heading: string;
        size?: "xx-small" | "x-small" | "small" | "medium" | "large" | string;
        "detail-space"?: "none";
        class?: string;
      };

      "mui-accordion-group": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        exclusive?: boolean;
      };

      "mui-accordion-inline": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        heading: string;
        level?: string | number;
      };

      "mui-card": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        concentric?: boolean;
        surface?: "default" | "elevated" | "recessed";
        "surface-level"?: "50" | "100" | "200" | "300" | 50 | 100 | 200 | 300;
        size?: "none" | "small" | "medium" | "large";
        usage?: "grid" | "h-stack";
        borderless?: boolean;
      };
      "mui-card-body": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        size?: "none" | "small" | "medium" | "large";
      };
      "mui-card-footer": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>;
      "mui-card-header": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>;

      "mui-container": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        small?: boolean;
        medium?: boolean;
        large?: boolean;
        "x-large"?: boolean;
        fluid?: boolean;
        center?: boolean;
      };

      "mui-grid": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        col?: string | number;
        space?: string;
        padding?: string;
        height?: string;
        width?: string;
        viewport?: boolean;
        fill?: boolean;
        slot?: string;
        style?: React.CSSProperties;
        class?: string;
      };

      "mui-v-stack": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        finish?: "flat" | "raised" | "gloss" | "glass";
        contrast?: "aa" | "aaa";
        "glass-depth"?: "raised" | "inset";
        space?: string;
        padding?: string;
        alignX?: "start" | "center" | "end" | "normal" | string;
        aligny?: "start" | "center" | "end" | "normal" | string;
        height?: string;
        width?: string;
        viewport?: boolean;
        fill?: boolean;
        slot?: string;
        style?: React.CSSProperties;
        class?: string;
      };

      "mui-h-stack": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        finish?: "flat" | "raised" | "gloss" | "glass";
        contrast?: "aa" | "aaa";
        "glass-depth"?: "raised" | "inset";
        space?: string;
        padding?: string;
        alignX?: "start" | "center" | "end" | "normal" | string;
        aligny?: "start" | "center" | "end" | "normal" | string;
        height?: string;
        width?: string;
        viewport?: boolean;
        fill?: boolean;
        slot?: string;
        style?: React.CSSProperties;
        class?: string;
      };

      "mui-responsive": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        breakpoint?: number;
        "breakpoint-low"?: number;
        "breakpoint-high"?: number;
      };

      "mui-rule": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        direction?: "horizontal" | "vertical";
        length?: string;
        weight?: string;
      };

      "mui-row": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        columns?: string;
      };

      "mui-row-group": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>;

      "mui-slat": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        slot?: "start" | "end";
        variant?: "default" | "header" | "row" | "action";
        col?: string;
        space?: string;
      };

      "mui-slat-group": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        slot?: string;
      };

      "mui-avatar": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        slot?: "accessory" | "start" | "end" | "before" | "after" | string;
        size?: "x-small" | "small" | "medium" | "large" | string;
        label?: string;
        image?: string;
        background?: string;
        "background-color"?: string;
        status?: string;
        "status-label"?: string;
        usage?: "color-input" | "input" | string;
        style?: React.CSSProperties;
        class?: string;
      };

      "mui-avatar-chip": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        primary?: string;
        secondary?: string;
        image?: string;
        label?: string;
        href?: string;
        target?: string;
        size?: "x-small" | "small" | "medium" | "large" | string;
        usage?: "default" | "media-player" | string;
        slot?: string;
        style?: React.CSSProperties;
        class?: string;
      };

      // ACTIONS
      "mui-button": React.DetailedHTMLProps<React.ButtonHTMLAttributes<HTMLButtonElement>, HTMLButtonElement> & {
        slot?: string;
        finish?: "flat" | "raised" | "gloss" | "glass";
        contrast?: "aa" | "aaa";
        "glass-depth"?: "raised" | "inset";
        variant?: "primary" | "secondary" | "tertiary" | "attention" | string;
        class?: string;
        part?: string;
        style?: React.CSSProperties & { [key: `--${string}`]: string | undefined };
      };

      "mui-button-group": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>;

      "mui-dropdown": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        label?: string;
        class?: string;
        style?: React.CSSProperties;
        position?: string;
      };
      "mui-form-group": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        heading?: string;
        "heading-level"?: "1" | "2" | "3" | "4" | "5" | "6" | string;
        "heading-space"?: string;
        "hide-label"?: boolean;
        variant?: "horizontal" | "default" | string;
        space?: string;
        aligny?: "start" | "center" | "end" | "normal" | string;
        style?: React.CSSProperties & { [key: `--${string}`]: string | undefined };
        class?: string;
      };
      "mui-progress": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        progress?: number;
      };

      "mui-drawer": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        variant?: string;
        width?: string;
        side?: string;
      };

      "mui-link": React.DetailedHTMLProps<React.AnchorHTMLAttributes<HTMLAnchorElement>, HTMLAnchorElement> & {
        slot?: string;
        size?: MuiIconSize | string;
        variant?: "primary" | "secondary" | "tertiary" | "attention" | string;
        style?: React.CSSProperties & { [key: `--${string}`]: string | undefined };
        class?: string;
        part?: string;
      };

      // TABS
      "mui-tab-controller": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>;

      "mui-tab-panel": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        item: string;
      };

      "mui-tab-item": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        icon?: string;
        active?: boolean;
        id?: string;
      };

      "mui-tab-bar": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        speed?: string;
        controlsPosition?:
          | "top"
          | "right"
          | "bottom"
          | "left"
          | "top-right"
          | "top-left"
          | "bottom-right"
          | "bottom-left";
      };

      // CAROUSEL
      "mui-carousel-controller": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>;

      "mui-carousel-panel": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        item?: string;
        slot?: "item" | string;
      };

      // FEEDBACK
      "mui-alert": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        "start-accent"?: "none" | "solid" | "pattern";
        size?: "small" | "medium" | "large";
        variant?: "default" | "success" | "positive" | "info" | "warning" | "error" | "attention";
        layout?: "inline" | "stacked";
        label?: string;
        "hide-label"?: boolean;
        style?: React.CSSProperties;
        class?: string;
      };

      "mui-spinner": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        size?: MuiIconSize;
        color?: string;
        duration?: string;
        label?: string;
      };

      "mui-badge": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        variant?: "neutral" | "positive" | "warning" | "attention" | "overlay" | string;
        color?: string;
        text?: string;
        size?: "xx-small" | "x-small" | "small" | "medium" | "large" | string;
        slot?: "before" | "after" | string;
        style?: React.CSSProperties;
        class?: string;
      };

      // ICONS
      "mui-icon-accessibility": MuiIconProps;
      "mui-icon-add": MuiIconProps;
      "mui-icon-ai": MuiIconProps;
      "mui-icon-archive-box": MuiIconProps;
      "mui-icon-arrow-down-to-line": MuiIconProps;
      "mui-icon-arrow-up-to-line": MuiIconProps;
      "mui-icon-attention": MuiIconProps;
      "mui-icon-backward-fill": MuiIconProps;
      "mui-icon-bag": MuiIconProps;
      "mui-icon-barcode": MuiIconProps;
      "mui-icon-bolt": MuiIconProps;
      "mui-icon-bookmark": MuiIconProps;
      "mui-icon-bookmark-fill": MuiIconProps;
      "mui-icon-building-2": MuiIconProps;
      "mui-icon-calendar": MuiIconProps;
      "mui-icon-calendar-badge-plus": MuiIconProps;
      "mui-icon-camera": MuiIconProps;
      "mui-icon-camera-fill": MuiIconProps;
      "mui-icon-cart": MuiIconProps;
      "mui-icon-chart-bar": MuiIconProps;
      "mui-icon-chart-pie": MuiIconProps;
      "mui-icon-chart-trend": MuiIconProps;
      "mui-icon-check": MuiIconProps;
      "mui-icon-checkmark": MuiIconProps;
      "mui-icon-checkmark-circle": MuiIconProps;
      "mui-icon-checkmark-square": MuiIconProps;
      "mui-icon-chevron-left-right": MuiIconProps;
      "mui-icon-chevron-up-down": MuiIconProps;
      "mui-icon-circle": MuiIconProps;
      "mui-icon-circle-fill": MuiIconProps;
      "mui-icon-clock": MuiIconProps;
      "mui-icon-clock-fill": MuiIconProps;
      "mui-icon-close": MuiIconProps;
      "mui-icon-close-circle": MuiIconProps;
      "mui-icon-close-circle-fill": MuiIconProps;
      "mui-icon-cloud": MuiIconProps;
      "mui-icon-cloud-fill": MuiIconProps;
      "mui-icon-cloud-sun": MuiIconProps;
      "mui-icon-compose": MuiIconProps;
      "mui-icon-copy": MuiIconProps;
      "mui-icon-credit-card": MuiIconProps;
      "mui-icon-document": MuiIconProps;
      "mui-icon-down-arrow": MuiIconProps;
      "mui-icon-down-arrow-circle": MuiIconProps;
      "mui-icon-down-chevron": MuiIconProps;
      "mui-icon-down-left-arrow": MuiIconProps;
      "mui-icon-down-right-arrow": MuiIconProps;
      "mui-icon-download": MuiIconProps;
      "mui-icon-drag": MuiIconProps;
      "mui-icon-ellipsis": MuiIconProps;
      "mui-icon-ellipsis-bubble": MuiIconProps;
      "mui-icon-ellipsis-circle": MuiIconProps;
      "mui-icon-envelope": MuiIconProps;
      "mui-icon-envelope-fill": MuiIconProps;
      "mui-icon-exclamationmark": MuiIconProps;
      "mui-icon-external-link": MuiIconProps;
      "mui-icon-externaldrive": MuiIconProps;
      "mui-icon-eye": MuiIconProps;
      "mui-icon-eye-fill": MuiIconProps;
      "mui-icon-eye-slash": MuiIconProps;
      "mui-icon-filter": MuiIconProps;
      "mui-icon-flag": MuiIconProps;
      "mui-icon-flag-fill": MuiIconProps;
      "mui-icon-folder": MuiIconProps;
      "mui-icon-folder-fill": MuiIconProps;
      "mui-icon-forward-fill": MuiIconProps;
      "mui-icon-fullscreen": MuiIconProps;
      "mui-icon-game-controller": MuiIconProps;
      "mui-icon-gear": MuiIconProps;
      "mui-icon-gift": MuiIconProps;
      "mui-icon-globe": MuiIconProps;
      "mui-icon-grid": MuiIconProps;
      "mui-icon-headphones": MuiIconProps;
      "mui-icon-heart": MuiIconProps;
      "mui-icon-heart-fill": MuiIconProps;
      "mui-icon-help-circle": MuiIconProps;
      "mui-icon-home": MuiIconProps;
      "mui-icon-home-fill": MuiIconProps;
      "mui-icon-info": MuiIconProps;
      "mui-icon-info-plain": MuiIconProps;
      "mui-icon-key": MuiIconProps;
      "mui-icon-key-fill": MuiIconProps;
      "mui-icon-laptopcomputer": MuiIconProps;
      "mui-icon-left-arrow": MuiIconProps;
      "mui-icon-left-chevron": MuiIconProps;
      "mui-icon-left-sidebar": MuiIconProps;
      "mui-icon-link": MuiIconProps;
      "mui-icon-link-circle": MuiIconProps;
      "mui-icon-list": MuiIconProps;
      "mui-icon-list-and-film": MuiIconProps;
      "mui-icon-list-number": MuiIconProps;
      "mui-icon-location": MuiIconProps;
      "mui-icon-location-fill": MuiIconProps;
      "mui-icon-lock": MuiIconProps;
      "mui-icon-lock-fill": MuiIconProps;
      "mui-icon-map": MuiIconProps;
      "mui-icon-map-fill": MuiIconProps;
      "mui-icon-map-pin": MuiIconProps;
      "mui-icon-menu": MuiIconProps;
      "mui-icon-message": MuiIconProps;
      "mui-icon-minus-circle": MuiIconProps;
      "mui-icon-moon": MuiIconProps;
      "mui-icon-moon-outline": MuiIconProps;
      "mui-icon-movie-clapper": MuiIconProps;
      "mui-icon-music-microphone": MuiIconProps;
      "mui-icon-music-quarter-note": MuiIconProps;
      "mui-icon-notification": MuiIconProps;
      "mui-icon-notification-fill": MuiIconProps;
      "mui-icon-notification-off": MuiIconProps;
      "mui-icon-paintbrush": MuiIconProps;
      "mui-icon-panel": MuiIconProps;
      "mui-icon-paperclip": MuiIconProps;
      "mui-icon-paperclip-circle": MuiIconProps;
      "mui-icon-pause": MuiIconProps;
      "mui-icon-pause-circle": MuiIconProps;
      "mui-icon-pencil": MuiIconProps;
      "mui-icon-people": MuiIconProps;
      "mui-icon-people-fill": MuiIconProps;
      "mui-icon-person": MuiIconProps;
      "mui-icon-person-add": MuiIconProps;
      "mui-icon-person-crop-circle": MuiIconProps;
      "mui-icon-person-fill": MuiIconProps;
      "mui-icon-phone": MuiIconProps;
      "mui-icon-phone-fill": MuiIconProps;
      "mui-icon-photo": MuiIconProps;
      "mui-icon-photo-fill": MuiIconProps;
      "mui-icon-picture-in-picture": MuiIconProps;
      "mui-icon-pin": MuiIconProps;
      "mui-icon-pin-slash": MuiIconProps;
      "mui-icon-play": MuiIconProps;
      "mui-icon-play-circle": MuiIconProps;
      "mui-icon-play-fill": MuiIconProps;
      "mui-icon-play-rectangle": MuiIconProps;
      "mui-icon-play-stack": MuiIconProps;
      "mui-icon-plus-circle": MuiIconProps;
      "mui-icon-puzzle-piece": MuiIconProps;
      "mui-icon-qr-code": MuiIconProps;
      "mui-icon-rectangle": MuiIconProps;
      "mui-icon-rectangle-dashed": MuiIconProps;
      "mui-icon-rectangle-left-drawer": MuiIconProps;
      "mui-icon-rectangle-media-text": MuiIconProps;
      "mui-icon-rectangle-right-drawer": MuiIconProps;
      "mui-icon-rectangle-stack": MuiIconProps;
      "mui-icon-redo": MuiIconProps;
      "mui-icon-refresh": MuiIconProps;
      "mui-icon-refresh-reverse": MuiIconProps;
      "mui-icon-reload": MuiIconProps;
      "mui-icon-right-arrow": MuiIconProps;
      "mui-icon-right-chevron": MuiIconProps;
      "mui-icon-save": MuiIconProps;
      "mui-icon-search": MuiIconProps;
      "mui-icon-search-circle": MuiIconProps;
      "mui-icon-send": MuiIconProps;
      "mui-icon-send-fill": MuiIconProps;
      "mui-icon-shapes": MuiIconProps;
      "mui-icon-share": MuiIconProps;
      "mui-icon-shield": MuiIconProps;
      "mui-icon-sliders": MuiIconProps;
      "mui-icon-sort": MuiIconProps;
      "mui-icon-speaker-fill": MuiIconProps;
      "mui-icon-speaker-mute": MuiIconProps;
      "mui-icon-speaker-one-wave": MuiIconProps;
      "mui-icon-speaker-three-wave": MuiIconProps;
      "mui-icon-speaker-two-wave": MuiIconProps;
      "mui-icon-spinner": MuiIconProps;
      "mui-icon-square": MuiIconProps;
      "mui-icon-square-fill": MuiIconProps;
      "mui-icon-square-grid-2x2": MuiIconProps;
      "mui-icon-square-on-square": MuiIconProps;
      "mui-icon-star": MuiIconProps;
      "mui-icon-star-fill": MuiIconProps;
      "mui-icon-sticky-note": MuiIconProps;
      "mui-icon-stop": MuiIconProps;
      "mui-icon-stop-circle-fill": MuiIconProps;
      "mui-icon-stop-fill": MuiIconProps;
      "mui-icon-subtract": MuiIconProps;
      "mui-icon-sun": MuiIconProps;
      "mui-icon-sun-max": MuiIconProps;
      "mui-icon-tag": MuiIconProps;
      "mui-icon-text": MuiIconProps;
      "mui-icon-text-align-center": MuiIconProps;
      "mui-icon-text-align-left": MuiIconProps;
      "mui-icon-text-align-right": MuiIconProps;
      "mui-icon-text-below-folder": MuiIconProps;
      "mui-icon-thumbs-down": MuiIconProps;
      "mui-icon-thumbs-up": MuiIconProps;
      "mui-icon-timer": MuiIconProps;
      "mui-icon-trash": MuiIconProps;
      "mui-icon-trash-fill": MuiIconProps;
      "mui-icon-tray": MuiIconProps;
      "mui-icon-tray-fill": MuiIconProps;
      "mui-icon-undo": MuiIconProps;
      "mui-icon-unlock": MuiIconProps;
      "mui-icon-up-arrow": MuiIconProps;
      "mui-icon-up-chevron": MuiIconProps;
      "mui-icon-up-left-arrow": MuiIconProps;
      "mui-icon-up-right-arrow": MuiIconProps;
      "mui-icon-upload": MuiIconProps;
      "mui-icon-vertical-ellipsis": MuiIconProps;
      "mui-icon-warning": MuiIconProps;
      "mui-icon-warning-outline": MuiIconProps;
      "mui-icon-wifi": MuiIconProps;
      "mui-icon-translate": MuiIconProps & { flip?: boolean };

      "mui-icon-toggle": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        slot?: "start" | "end";
        toggle?: boolean;
        rotate?: boolean;
        size?: MuiIconSize;
      };

      // ADD LOCAL TYPES
      // E.g.
      // "dark-mode-toggle": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>;
    }
  }
}
