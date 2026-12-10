# Lab 04 · Layers Tour: Three Spheres, Six Layers

> Layers are undo you can keep. Build three glowing spheres you can change in seconds.

**Day 1** · **40 minutes** · **Foundation** · **Alignment:** K5 · K10 · A2 · LO1  
**App:** Sketchbook Studio (free) on iPad or Android: [App Store](https://apps.apple.com/us/app/sketchbook-studio/id6782660312) · [Google Play](https://play.google.com/store/apps/details?id=com.tertiaryinfotech.sketchbookstudioapp)  
**Interactive version with progress tracking:** https://tertiarycourses.github.io/TGS-2023037829-Creative-Digital-Art-and-Design/#lab-04

## Scenario

A games studio needs three coloured orbs (power-ups) whose colour, shadow and glow can be changed late in the project. You build them on separate, named layers using clipping masks, blend modes, opacity and reordering.

## You will deliver

- Six named layers: Background · Shapes · Pattern · Shadow · Light · Notes
- Three spheres that read as round, lit from the top left
- A version with a different sphere colour made in under a minute

## Design lens

**K10 · Form and light.** A flat circle becomes a ball when light and shadow describe it. Keeping shape, shadow and light on separate layers lets you change the light without redrawing the form.

## Your screen

Find these panels in the app before you start:

![The layer panel on iPad: order, opacity and blend mode for each layer.](screens/ipad-layers.jpg)

![Shapes and guides on iPad: rulers, ellipses and perspective guides.](screens/ipad-shapes.jpg)

## Steps

### Step 1. Name a background layer

New sketch. Fill the bottom layer with a pale grey and rename it “Background”. Every later layer goes above it.

- **iPad:** Layers tab → + Add. … (More for layer) → Rename…
- **Android:** Layers → + to add. Layer Options… → Rename.

### Step 2. Shapes: three solid circles

Add a layer called “Shapes”. Draw three circles of different sizes in a row and fill each with a different colour.

- **iPad:** Draw a circle and hold at the end: Shape Snap makes it perfect. Fill it with Colour Drop (drag the colour into it).
- **Android:** Shapes → Circle with Fill shape on. Pick a new colour before each circle.

### Step 3. Pattern locked inside the circles

Paint a few stripes across the circles that stay inside their edges.

- **iPad:** Layer Options (tap the blend letter N on the Shapes layer) → Alpha Lock, then paint stripes directly on Shapes.
- **Android:** No Alpha Lock: add a layer “Pattern” above Shapes, then Layer Options… → Clipping Mask, and paint the stripes there.

### Step 4. Shadow: clip, Multiply, lower the opacity

Add a layer “Shadow”, clip it to the shapes, set its blend mode to Multiply and paint the lower right of each sphere with a soft airbrush in a cool grey. Lower the layer opacity to about 60%.

- **iPad:** Layer Options → Clipping Mask; blend button → Multiply; … → Opacity.
- **Android:** Layer Options… → Clipping Mask; BLEND MODE → Multiply; Opacity slider.

> **Tip:** Leave a thin band at the very edge lighter: that is reflected light, and it makes the sphere look round.

### Step 5. Light: Add or Screen for a highlight

Add a layer “Light”, clip it, set blend mode to Add (or Screen) and dab a small highlight at the top left of each sphere.

- **iPad:** Layer Options → Clipping Mask, blend → Add.
- **Android:** Clipping Mask, BLEND MODE → Add or Screen.

### Step 6. Reorder, hide, merge a copy

Drag the layers into order: Background, Shapes, Pattern, Shadow, Light, Notes. Hide Light and show it again. Duplicate the whole stack's top layer and try Merge Down on the copy only, so the editable version survives.

- **iPad:** Hold and drag a layer to move it. Swipe left on a layer to delete it. Layer Options → Merge Down.
- **Android:** Layer Options… → Move Up / Move Down. Merge Down and Delete Layer are in the same menu.

### Step 7. Prove it: recolour in under a minute

Change one sphere's colour without touching the shadow or light layers. If it takes longer than a minute, your layers are not separated well.

- **iPad:** Select Shapes, pick a new colour, Colour Drop into the sphere.
- **Android:** Select Shapes, pick a new colour, Fill tool into the sphere.

## Check your work

- [ ] Six layers, each named for its job
- [ ] Shadow and light clipped, so nothing spills outside the spheres
- [ ] One light direction on all three spheres
- [ ] Recolour done without repainting shadow or light

## Peer review

1. Which layer would you show a client and which would you hide?
2. What would break if you merged everything now?
3. Where did reflected light make the biggest difference?

## If something goes wrong

- **Shadow paints outside the circle:** Clipping Mask is off, or the Shadow layer is not directly above Shapes.
- **Multiply made everything dark:** Lower the layer opacity, or use a lighter, cooler grey.
- **I painted on the wrong layer:** Undo, select the right layer (it is highlighted), and paint again.

## On Android: what to do instead

Android v1.8 has most iPad tools. Where one is missing, use this:

- **Alpha Lock:** Add a layer above, turn on Clipping Mask, and paint there.
- **Eyedropper:** Match the colour by eye, or set the Hue, Saturation and Brightness values given in the lab.
- **Colour Drop:** Use the Fill tool: tap Fill, then tap inside the closed shape.
- **Shape Snap and Ruler:** Use Shapes: Circle, Line or Rectangle. Turn on Fill shape for solid shapes.
- **Perspective guides:** Mark the vanishing points with dots, then draw every receding edge with Shapes → Line.
- **Bloom:** Duplicate the layer, add Gaussian Blur, then set the copy's blend mode to Add or Screen.
- **Insert a photo / reference:** Open the reference photo in split screen (or on a second device) beside the app.
- **Text layers:** Write labels by hand with Monoline at a small size.
- **Share / export:** Take a device screenshot of the finished sketch as your evidence.

---

Creative Digital Art and Design · TGS-2023037829 · v9.0 · © Tertiary Infotech Academy Pte Ltd
