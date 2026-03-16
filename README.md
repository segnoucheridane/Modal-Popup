# Modal

Four accessible modal types (Info, Success, Warning, Danger) with HTML, CSS and JavaScript. Closes on backdrop click or Escape key. Pop-in animation, colored stripe per type. 


## Live Preview

Open `index.html` in any browser.

## File structure

```
modal-popup/
├── index.html   ← four modal triggers and modal markup
├── style.css    ← backdrop, modal box, four color variants
└── script.js    ← open/close, backdrop click, Escape key
```

## How to add a new modal

Add a trigger button and a matching backdrop block. The `id` on the backdrop must match what you pass to `openModal()`.

```html
<!-- Trigger -->
<button onclick="openModal('modal-custom')">Open</button>

<!-- Modal -->
<div class="backdrop" id="modal-custom" role="dialog" aria-modal="true" aria-labelledby="title-custom">
  <div class="modal modal--info">
    <div class="modal__stripe"></div>
    <div class="modal__header">
      <h2 class="modal__title" id="title-custom">Title</h2>
      <button class="modal__close" onclick="closeModal('modal-custom')" aria-label="Close"></button>
    </div>
    <p class="modal__body">Your message here.</p>
    <div class="modal__footer">
      <button class="modal__btn modal__btn-ghost" onclick="closeModal('modal-custom')">Cancel</button>
      <button class="modal__btn modal__btn-info">Confirm</button>
    </div>
  </div>
</div>
```

## Change the modal type / color

Swap the modifier class on the `.modal` element and the confirm button:

| Class on `.modal` | Button class | Color |
|---|---|---|
| `modal--info` | `modal__btn-info` | Blue |
| `modal--success` | `modal__btn-success` | Green |
| `modal--warning` | `modal__btn-warning` | Amber |
| `modal--danger` | `modal__btn-danger` | Red |

## Change colors

Edit the relevant token in `:root` in `style.css`.