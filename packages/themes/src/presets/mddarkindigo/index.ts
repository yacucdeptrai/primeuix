import Material from '@primeuix/themes/material';
import { definePreset } from '../../index';

/**
 * md-dark-indigo preset — token migration of the legacy precompiled
 * `md-dark-indigo-custom.css` (the visual oracle). Dark-only: the dark
 * colorScheme leaf tokens are pinned to the exact legacy `:root` literals.
 * The Material zinc surface ramp is kept intact (the legacy `--surface-*`
 * ramp is inverted and must NOT be aliased here, or `{surface.900}`-based
 * tokens render white). Per-component overrides extend this core.
 */
export default definePreset(Material, {
    semantic: {
        // Legacy custom primary ramp (--primary-50..900): 500 is the indigo
        // accent, 50–400 are light tints, 600–900 hand-desaturated; 950
        // synthesized (DELTA). Pinned as literals (the Primitive type is fixed,
        // so a custom ramp lives directly on the semantic primary scale).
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
        // --border-radius:4px (Material sm is already 4px; pinned for clarity).
        formField: {
            borderRadius: '{border.radius.sm}'
        },
        content: {
            borderRadius: '{border.radius.sm}'
        },
        colorScheme: {
            dark: {
                // --primary-color:#526ED3 / --primary-color-text:#121212
                primary: {
                    color: '{primary.500}',
                    contrastColor: '#121212',
                    // legacy .p-button hover #6C86E2 / active #314692
                    hoverColor: '#6C86E2',
                    activeColor: '#314692'
                },
                // --highlight-bg + --highlight-text-color (indigo.200 @16% / #526ED3)
                highlight: {
                    background: 'rgba(159, 168, 218, 0.16)',
                    focusBackground: 'rgba(159, 168, 218, 0.24)',
                    color: '#526ED3',
                    focusColor: '#526ED3'
                },
                // --maskbg
                mask: {
                    background: 'rgba(0, 0, 0, 0.32)',
                    color: 'rgba(255, 255, 255, 0.6)'
                },
                // --text-color / --text-color-secondary
                text: {
                    color: 'rgba(255, 255, 255, 0.87)',
                    hoverColor: 'rgba(255, 255, 255, 0.87)',
                    mutedColor: 'rgba(255, 255, 255, 0.6)',
                    hoverMutedColor: 'rgba(255, 255, 255, 0.6)'
                },
                // --surface-card / --surface-border / --surface-hover
                content: {
                    background: '#1e1e1e',
                    hoverBackground: 'rgba(255, 255, 255, 0.04)',
                    borderColor: 'rgba(255, 255, 255, 0.12)',
                    color: '{text.color}',
                    hoverColor: '{text.color}'
                },
                // --surface-overlay
                overlay: {
                    select: { background: '#262626', borderColor: '#262626', color: '{text.color}' },
                    popover: { background: '#262626', borderColor: '#262626', color: '{text.color}' },
                    modal: { background: '#262626', borderColor: '#262626', color: '{text.color}' }
                }
            }
        }
    }
});
