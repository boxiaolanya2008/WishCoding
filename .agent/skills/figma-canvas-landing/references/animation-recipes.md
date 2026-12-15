# Animation Recipes

Generic patterns (written fresh, informed by observed reference behavior). All snippets assume an IntersectionObserver that adds `.in` when elements enter the viewport.

## Staged reveal

```css
.rv{opacity:0;transform:translateY(18px) scale(.97);
    transition:opacity .46s cubic-bezier(.33,1,.68,1),
               transform .46s cubic-bezier(.33,1,.68,1);}
.rv.in{opacity:1;transform:none;}
```

Stagger siblings with inline `transition-delay` in 90–220ms steps. Observe with `threshold: 0.12` and unobserve after reveal.

## Sweep light-up (optional upgrade)

```css
[data-highlight="sweep"].rv-lit{
  animation:.46s cubic-bezier(.33,1,.68,1) sweep;
}
@keyframes sweep{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0)}}
```

Use for headline text: the line "lights up" left-to-right after it arrives.

## Selection overlay pop

```css
.selbox .fr{position:absolute;inset:-7px;border:1.3px solid var(--sel);
  opacity:0;transform:scale(1.04);
  transition:opacity .5s ease .5s,transform .5s ease .5s;}
.selbox.in .fr{opacity:1;transform:none;}
```

The delay makes the frame appear *after* the element settles — the "someone just selected it" moment. Dimension label fades in ~0.4s later still.

## Cursor drift

```css
@keyframes drift{
  0%{transform:translate(0,0)}
  30%{transform:translate(42px,-28px)}
  55%{transform:translate(-18px,34px)}
  80%{transform:translate(30px,10px)}
  100%{transform:translate(-26px,-20px)}}
.cur{position:fixed;pointer-events:none;animation:drift 10s ease-in-out infinite alternate;}
```

Stagger cursors with negative `animation-delay` (-3s, -6s) so they are mid-path on load.

## Progress fill keyed to reveal

```css
.track .fill{width:0;transition:width 1.2s ease .4s;}
.card.in .track .fill{width:var(--w,30%);}
```

The bar starts filling only once its card reveals — cause and effect stay readable.