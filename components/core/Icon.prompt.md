One outline icon as inline SVG, stroked in `currentColor` (or `color`). Always pair it with text.

```jsx
<span style={{display:"flex",alignItems:"center",gap:8}}>
  <Icon name="map-pin" size={18} color="var(--spl-azul-claro)" /> Paulínia
</span>
```

Available names live in `components/core/iconPaths.js` (46 icons); the same vectors are on disk in
`assets/icons/` for plain HTML. Never fill an icon and never let one stand alone as a label.
