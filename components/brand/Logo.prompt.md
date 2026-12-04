Renders the official SPL lockup or icon from `assets/` — never redraw or retypeset the mark.

```jsx
<Logo variant="white" width={180} assetBase="../../assets" />
<Logo mark="icon" variant="duotone" width={36} />
```

Variants: `navy` (default, on light), `white` (on azul médio/escuro or photography), `duotone` (cyan icon + navy type), `cinza` (grey icon + navy type, as in the original artwork). Use `mark="icon"` only where the full lockup also appears. In layouts the lockup should be at least 1/12 of the layout's largest dimension.
