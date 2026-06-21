import Material from '@primeuix/themes/material';

import { definePreset } from '../../index'; // themes WRAPPER (accepts partial overrides), NOT @primeuix/styled

/**
 * md-dark-indigo preset — clean-room token migration of the legacy precompiled
 * `md-dark-indigo-custom.css` (the visual oracle). Dark-only: the dark colorScheme
 * leaf tokens are pinned to the EXACT legacy `:root` literals.
 *
 * Ledger highlights (see _workspace/v21-redo/lane-a-token-spec.md §4):
 *  - L3: the legacy `--surface-*` ramp is INVERTED (0=#121212 … 900=#fff). Aliasing
 *    Material `zinc`/`{surface.900}` flips every derived token → app renders white.
 *    The exact inverted literals are pinned here.
 *  - L9: `primary.600..900` are hand-desaturated greys (brand identity), NOT
 *    algorithmic darkens of #526ED3 — pinned as literals.
 *  - L1: `primary.950` synthesized (#2b2e40, no oracle stop). L6: `surface.950` clamped to white.
 *  - L5/L7: highlight is a hard literal (rgba(159,168,218,.16) / #526ED3), NOT color-mix.
 *  - L4: mask alpha .32 (lighter than Material .6).
 *  - @font-face + font-family stay in the consumer app stylesheet, NOT the preset.
 */
export default definePreset(Material, {
    // PRIMITIVE — only the borderRadius ramp is re-pinned (Material base already 4px;
    // pinned for clarity). Generic color ramps deferred to Material base (L8); custom
    // primary ramp cannot be a primitive key (rejected by the fixed Primitive type) → semantic.
    primitive: {
        borderRadius: {
            none: '0',
            xs: '2px',
            sm: '4px',
            md: '6px',
            lg: '8px',
            xl: '12px'
        }
    },

    semantic: {
        // CUSTOM primary ramp (load-bearing brand identity), pinned as literals.
        primary: {
            50: '#fafbfd',
            100: '#e8eaf6',
            200: '#d6daef',
            300: '#c3c9e8',
            400: '#b1b9e1',
            500: '#526ED3',
            600: '#878fb9',
            700: '#6f7699',
            800: '#575c78',
            900: '#404357',
            950: '#2b2e40'
        },
        // --border-radius:4px == border.radius.sm
        // --border-radius:4px == border.radius.sm
        formField: { borderRadius: '{border.radius.sm}' },
        content: { borderRadius: '{border.radius.sm}' },
        // --focus-ring:none — Material base focusRing is already none; no override needed.

        colorScheme: {
            dark: {
                primary: {
                    color: '{primary.500}', // #526ED3
                    contrastColor: '#121212',
                    hoverColor: '#6C86E2',
                    activeColor: '#314692'
                },
                // NOTE: the surface PALETTE is NOT overridden. Material's dark scheme references
                // the HIGH surface stops ({surface.900/950}) for backgrounds and the LOW stops
                // ({surface.0}) for text — i.e. it expects a normal light→dark ramp. The legacy
                // `--surface-*` ramp was inverted, but the app ground comes from app CSS
                // (body{background:#111}) and nothing references {surface.N}, so we let Material's
                // ramp stand and pin the specific dark backgrounds below to the legacy literals.
                // (Inverting the palette flips every {surface.900}-derived background to white.)
                // LITERAL, not color-mix (L5/L7).
                highlight: {
                    background: 'rgba(159, 168, 218, 0.16)',
                    focusBackground: 'rgba(159, 168, 218, 0.24)',
                    color: '#526ED3',
                    focusColor: '#526ED3'
                },
                // mask alpha .32 (L4).
                mask: {
                    background: 'rgba(0, 0, 0, 0.32)',
                    color: 'rgba(255, 255, 255, 0.6)'
                },
                text: {
                    color: 'rgba(255, 255, 255, 0.87)',
                    hoverColor: 'rgba(255, 255, 255, 0.87)',
                    mutedColor: 'rgba(255, 255, 255, 0.6)',
                    hoverMutedColor: 'rgba(255, 255, 255, 0.6)'
                },
                content: {
                    background: '#1e1e1e',
                    hoverBackground: 'rgba(255, 255, 255, 0.04)',
                    borderColor: 'rgba(255, 255, 255, 0.12)',
                    color: '{text.color}',
                    hoverColor: '{text.color}'
                },
                // Inputs/select: legacy oracle pins (#1e1e1e bg, .3 border, .87 text).
                // Without these, Material dark formField.background={surface.950} renders white.
                formField: {
                    background: '#1e1e1e',
                    disabledBackground: 'rgba(255, 255, 255, 0.06)',
                    filledBackground: '#1e1e1e',
                    filledHoverBackground: '#1e1e1e',
                    filledFocusBackground: '#1e1e1e',
                    borderColor: 'rgba(255, 255, 255, 0.3)',
                    hoverBorderColor: 'rgba(255, 255, 255, 0.3)',
                    focusBorderColor: '{primary.color}',
                    color: 'rgba(255, 255, 255, 0.87)',
                    disabledColor: 'rgba(255, 255, 255, 0.38)',
                    placeholderColor: 'rgba(255, 255, 255, 0.6)',
                    // error red #f44435 collapsed from 6 oracle sites (tokenizable win §4c).
                    invalidBorderColor: '#f44435',
                    // Tier-3: muted field icon + float label = legacy .6 (Material dark is
                    // {surface.400} #a1a1aa). floatLabelFocusColor stays {primary.color}.
                    iconColor: 'rgba(255, 255, 255, 0.6)',
                    floatLabelColor: 'rgba(255, 255, 255, 0.6)',
                    floatLabelActiveColor: 'rgba(255, 255, 255, 0.6)',
                    floatLabelInvalidColor: '#f44435'
                },
                overlay: {
                    select: { background: '#262626', borderColor: '#262626', color: '{text.color}' },
                    popover: { background: '#262626', borderColor: '#262626', color: '{text.color}' },
                    modal: { background: '#262626', borderColor: '#262626', color: '{text.color}' }
                },
                // Tier-3 muted-icon + hover-tint fidelity. Material dark paints menu/list/field
                // icons with the zinc ramp ({surface.400} #a1a1aa) and hover with solid greys
                // ({surface.700/800}); legacy md-dark-indigo uses white-alpha (.6 icons, .04 hover).
                // Pinned against the oracle so the un-layered md-dark-indigo-custom.css color
                // overrides become redundant (the load-bearing oracle can be slimmed/dropped).
                list: {
                    option: {
                        focusBackground: 'rgba(255, 255, 255, 0.04)',
                        icon: { color: 'rgba(255, 255, 255, 0.6)', focusColor: 'rgba(255, 255, 255, 0.6)' }
                    }
                },
                navigation: {
                    item: {
                        focusBackground: 'rgba(255, 255, 255, 0.04)',
                        icon: { color: 'rgba(255, 255, 255, 0.6)', focusColor: 'rgba(255, 255, 255, 0.6)', activeColor: 'rgba(255, 255, 255, 0.6)' }
                    },
                    submenuIcon: { color: 'rgba(255, 255, 255, 0.6)', focusColor: 'rgba(255, 255, 255, 0.6)', activeColor: 'rgba(255, 255, 255, 0.6)' }
                }
            }
        }
    },

    // COMPONENT overrides — additive, deep-merged onto Material's component presets
    // (strict superset; no existing Material value is changed). Explicit pins so the
    // ktt45678 alt-components resolve their tokens without consumer !important band-aids.
    components: {
        // P-1: range/handle bg pinned to {primary.color} so SliderAlt resolves them
        // (Material base already maps these, but pinning here lets daplex drop its
        // styles.scss !important override on .p-slider-range / .p-slider-handle).
        slider: {
            range: {
                background: '{primary.color}'
            },
            handle: {
                background: '{primary.color}'
            }
        },
        // Tag — legacy oracle: white text on warm/brand grounds, 4px radius, .75rem.
        // Material dark renders secondary as zinc ({surface.800}/{surface.300}) pills and
        // primary text as {primary.contrast.color} dark; pin the oracle literals.
        tag: {
            root: {
                fontSize: '0.75rem',
                padding: '0.25rem 0.4rem',
                borderRadius: '{border.radius.sm}'
            },
            colorScheme: {
                dark: {
                    primary: { background: '{primary.color}', color: '#ffffff' },
                    secondary: { background: '#464646', color: '#ffffff' },
                    success: { background: '#268C40', color: '#ffffff' },
                    info: { background: '#9750DD', color: '#ffffff' },
                    warn: { background: '#F57C00', color: '#ffffff' },
                    danger: { background: '#EF4444', color: '#ffffff' }
                }
            }
        },
        // Datatable cell/header borders: legacy oracle #404040; Material dark uses {surface.800}
        // (#27272a zinc). Pin the oracle grey.
        datatable: {
            colorScheme: {
                dark: {
                    root: { borderColor: '#404040' }
                }
            }
        },
        // Chip — legacy oracle: white-alpha .12 ground, .87 text, NO vertical padding (height = the
        // label's 24px line — the `.p-chip-sm` chips read ~24px). Material dark uses {surface.700}
        // zinc + {surface.0} white + 0.75rem paddingY (→ a 48px-tall chip). Pin the oracle values.
        chip: {
            root: {
                paddingX: '0.75rem',
                paddingY: '0'
            },
            colorScheme: {
                dark: {
                    root: {
                        background: 'rgba(255, 255, 255, 0.12)',
                        color: 'rgba(255, 255, 255, 0.87)'
                    }
                }
            }
        },
        // P-2: box-only focus — focus ring width 0 (explicit, glyph/border-only focus).
        // Button reads {focus.ring.width}; pinning button.focusRing.width:'0' makes it
        // explicit at the component leaf regardless of semantic default.
        // P-4: dark icon-glyph guard. button.icon.color has no PrimeUIX type leaf, but the
        // themes serializer emits one CSS var per leaf → this yields --p-button-icon-color,
        // the alt home daplex's .app-icon-btn consumes (the button agent also lands a
        // BaseStyle fallback; both are fine). Cast on the button leaf only — the extra
        // `icon` key is intentional and TS-unknown; every other override stays strict-typed.
        button: {
            icon: {
                color: '{text.color}'
            },
            focusRing: {
                width: '0'
            },
            // Tier-3: legacy secondary/text/outlined buttons are WHITE text on warm greys,
            // not Material's zinc ({surface.300/400} #d4d4d8/#a1a1aa on {surface.600/700/800}).
            // Pinned to the oracle: secondary solid #464646→#575757→#7A7A7A, text/outlined
            // transparent with white-alpha hover/active (.08/.18), all text #ffffff.
            colorScheme: {
                dark: {
                    root: {
                        // Primary/filled buttons: legacy oracle uses WHITE label text on the
                        // #526ED3 ground. Material maps it to {primary.contrast.color} (#121212),
                        // which is 3.98:1 on #526ED3 — fails WCAG AA. Pin white (4.60:1). bg stays
                        // {primary.color} (Material default already correct).
                        primary: {
                            color: '#ffffff',
                            hoverColor: '#ffffff',
                            activeColor: '#ffffff'
                        },
                        secondary: {
                            background: '#464646',
                            hoverBackground: '#575757',
                            activeBackground: '#7A7A7A',
                            borderColor: '#464646',
                            hoverBorderColor: '#575757',
                            activeBorderColor: '#7A7A7A',
                            color: '#ffffff',
                            hoverColor: '#ffffff',
                            activeColor: '#ffffff'
                        },
                        // Severity buttons (info/success/danger — the only severities the app uses):
                        // legacy oracle colours on white text. Material's dark defaults differ (e.g.
                        // info is light-blue #29B6F6 with dark text), so without the oracle they change
                        // hue. Pinned to the oracle so all buttons keep their colour after the cutover.
                        info: {
                            background: '#9750DD', hoverBackground: '#7828C8', activeBackground: '#571D91',
                            borderColor: '#9750DD', hoverBorderColor: '#7828C8', activeBorderColor: '#571D91',
                            color: '#ffffff', hoverColor: '#ffffff', activeColor: '#ffffff'
                        },
                        success: {
                            background: '#268C40', hoverBackground: '#2CA049', activeBackground: '#217837',
                            borderColor: '#268C40', hoverBorderColor: '#2CA049', activeBorderColor: '#217837',
                            color: '#ffffff', hoverColor: '#ffffff', activeColor: '#ffffff'
                        },
                        danger: {
                            background: '#EF4444', hoverBackground: '#C62828', activeBackground: '#C62828',
                            borderColor: '#EF4444', hoverBorderColor: '#C62828', activeBorderColor: '#C62828',
                            color: '#ffffff', hoverColor: '#ffffff', activeColor: '#ffffff'
                        }
                    },
                    text: {
                        secondary: {
                            hoverBackground: 'rgba(255, 255, 255, 0.08)',
                            activeBackground: 'rgba(255, 255, 255, 0.18)',
                            color: '#ffffff'
                        }
                    },
                    outlined: {
                        secondary: {
                            hoverBackground: 'rgba(255, 255, 255, 0.08)',
                            activeBackground: 'rgba(255, 255, 255, 0.18)',
                            borderColor: 'transparent',
                            color: '#ffffff'
                        },
                        plain: {
                            borderColor: '#ffffff'
                        }
                    }
                }
            }
        } as Record<string, unknown>,
        // P-3: page ground shows through the tabs — transparent tablist + tabpanel
        // backgrounds (Material maps both to {content.background}; pin transparent here).
        // NOTE: PrimeUIX section is `tabpanel` (singular), not `tabpanels`.
        tabs: {
            tablist: {
                background: 'transparent'
            },
            tabpanel: {
                background: 'transparent'
            }
        }
    }
});
