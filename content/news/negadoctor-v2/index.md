---
title: "Negadoctor v2 : from inverting film to printing it"
date: 2026-12-24
draft: true
toc: true
authors:
    - Guillaume Stutin
tags:
    - film
    - negative
    - development
    - color science
---

A film negative is not a finished picture. It is an intermediate, made to be printed on a paper that has its own contrast, its own dyes and its own idea of what black is. Everything about the negative, starting with its low contrast and its orange mask, only makes sense once you know there is a paper at the other end.

Until now, [_negadoctor_](../../doc/views/darkroom/modules/negadoctor.md) did the first half of that job. It read the film in densities, as it should, and then stood in for the paper with an exposure, an offset and a power function. That gets you a positive image, but not a print.

The new version does the second half. It prints color negatives through the published curves and dyes of real papers, and black and white negatives on Ilford Multigrade with its filters. It takes slides, which it can show as they are or print on Cibachrome. It dodges and burns, under filters if you like. On the way, the color controls that never quite did what their name said have been rebuilt.

To see why any of this was needed, we have to go back to where _negadoctor_ comes from: a system that Kodak built in the early 1990's to bring motion pictures into computers.

{{< note >}}
A few terms used below, for readers who have never stood in a darkroom:

- **Density (D)**: how much light the film stops, on a logarithmic scale. 0.3 D halves the light, 1 D divides it by 10.
- **Film base**: the film where nothing was exposed. On a color negative, that's the orange. Densities are counted from there.
- **Grade**: the contrast of a paper. The higher, the harder.
- **Toe and shoulder**: the two ends of a film or paper curve, where the contrast fades out instead of clipping.
- **Dodging and burning**: giving a part of the print less light, or more, than the rest.
{{< /note >}}

<!-- FIGURE: hero image. One color negative scan, before (the orange scan) and after (printed on a full paper profile). -->

## What Cineon says

### A scanner that measures densities

Cineon was a complete chain: a scanner, workstations and a film recorder. Film went in, film came out, and the new negative had to print like the original one. So the files did not store colors, they stored what the lab works with: **densities**. Richard Patterson, who worked with these files, sums up the scanner as "a densitometer which takes 6 million density readings of each frame"[^patterson].

Glenn Kennel and David Snider, of Kodak, described the system in 1993[^kennel93]. Each channel is a number from 0 to 1023, and each step is worth 0.002 D. The whole scale therefore covers about 2.05 D, enough for the full range of a negative "with some margin at top and bottom". A normally exposed negative lands on it like this:

{{< table >}}
| In the scene | Code value | Density above the film base |
| ------------ | ---------- | --------------------------- |
| Nothing: the film base | 95 | 0 |
| Black card, 2 % | 180 | 0.17 D |
| Gray card, 18 % | 470 | 0.75 D |
| White card, 90 % | 685 | 1.18 D |
| End of the scale | 1023 | 1.86 D |
{{< /table >}}

Two things in there matter for us.

First, exposure is an addition. The typical negative has a slope of 0.6, so one stop more on the camera adds 0.18 D everywhere. An overexposed negative is not ruined: you print it with more light, or, in Cineon's terms, you subtract an offset.

Second, these are not just any densities. They are **printing densities**: "the density that is 'seen' by the print film when the negative is printed with a standard illuminant"[^kennel93]. Kodak chose the light and filters of the scanner so that it would see the negative as the print film does. Even the unit of measurement assumes a paper at the other end.

### Two ways to look at a negative

Now, how do you show that on a screen ? The same paper gives two answers, and the difference between them is the whole story of this new version.

For an ordinary computer monitor, it gives a recipe: clip everything above the white card, stretch what is left to the range of the display, and apply a gamma. It "requires some compromises", say the authors, and it is only meant to be a reasonable image.

For Kodak's own workstations, where people graded films, the recipe was not good enough. These monitors loaded a table "built from the print film characteristic curve", "to emulate a projected film print".

Patterson came to the same conclusion eight years later, after working for years without the curves of the print films. To see the picture the way it will look, "the only way to achieve this is to incorporate a characteristic curve for the print stock as well as the negative"[^patterson].

## Your camera measures densities too

You probably don't own a Cineon scanner, but a digital camera can do that job. The numbers of a raw file are proportional to the light that reached the sensor, and a density is only the ratio of two lights: what comes through the film, against what comes through its base. Divide one by the other, take the logarithm, and your camera is a densitometer. This is the first thing _negadoctor_ does with your scan.

We checked it on a Stouffer T2115[^stouffer], a strip of 21 grays whose densities had been measured by a lab. We scanned it with a Nikon Z6, under red, green and blue LEDs:

{{< plotly title="Density read in the scan against density measured by the lab, both counted from the first step of the strip. On the dashed line, the scan reads exactly what the lab does. The strip is made of silver, so these are not the densities of a color film. Note that it absorbs red more than green and blue." src="stouffer-t2115.json" >}}

Green and blue stay within 3 % of the lab, up to 2.9 D above the first step. Cineon's scale stops at 1.86 D above the film base, so a color negative fits in with room to spare. Red reads up to 7 % denser. Most of that gap is already in the raw file, and it follows the density of the steps, so it most likely comes from the silver itself, not from the camera.

It takes some care, though. We masked everything around the strip: in an earlier shot without a mask, the densest gray was off by 0.28 D. We set the _black level correction_ of the _exposure_ module to 0, because its default alone cost 0.12 D on that same gray. And we divided the scan by a shot of the bare light, to remove the falloff of the light and of the lens. Our guide on [digitizing film](../../workflows/film-digitization/index.md) explains how to get there.

There is a limit to this test. The strip is a piece of black and white film, whose grays are made of silver grains. It shows that each channel measures light properly, not that the camera sees the dyes of a color film as a paper does. That part depends on the light you scan with.

## Where the old version went wrong

The first half of _negadoctor_ follows Cineon, and it still does: divide the pixel by the film base, take the logarithm, work in densities. That is the right way to read a negative, and it was a real step forward when the module came out.

The trouble is in what comes next.

### The print was a screen

After the inversion, the old version offers a paper black, a print exposure, a paper grade and a paper gloss. These are darkroom words. But look at what they do: a black point, a white level, a gamma, and a soft clip of the highlights. Those are the four display controls that Ken McGaugh recommended in 2005 on the OpenEXR mailing list for looking at Cineon files on a monitor[^mcgaugh]. That message is one of the three references in the source code of the module, and the highlight compression comes straight from it.

In other words, behind the names of Kodak's second answer, the old version is much closer to the first, the one for ordinary monitors.

What does that change ? I put Cineon's reference tones through both, and set the exposure and the grade so that the white card prints at 90 % and the gray card at 18 % in each[^calc]:

{{< table >}}
| In the scene | Old version, default settings | Old version, adjusted | Kodak Endura Premier curve, adjusted |
| ------------ | ------ | ------ | ------ |
| White card, 90 % | 36 % | 90 % | 90 % |
| Gray card, 18 % | 17 % | 18 % | 18 % |
| Dark gray, 5 % | 5.5 % | 1.6 % | 1.5 % |
| Black card, 2 % | 1.0 % | 0.02 % | 0.5 % |
{{< /table >}}

With its default settings, the old version prints the white card at 36 %: a flat, dull image to start from. To bring that white up, you need a grade around 7, close to the end of the slider. The mid tones are then fine. In fact, they fall about where those of a real paper do. But the deep shadows fall off a cliff, when a paper settles gently into its own black.

### The shadows took all the color casts

That cliff has a consequence that I find worse than the lost shadows. Suppose one of the three layers of your film is off by a tiny 0.05 D. How much does it tint the print ?

{{< table >}}
| In the scene | Old version, adjusted | Kodak Endura Premier curve |
| ------------ | ------ | ------ |
| White card, 90 % | 0.19 EV | 0.09 EV |
| Gray card, 18 % | 0.37 EV | 0.48 EV |
| Dark gray, 5 % | 0.73 EV | 0.50 EV |
| Black card, 2 % | 1.70 EV | 0.17 EV |
{{< /table >}}

On paper, a cast is strongest in the mid tones, where you see it and can judge it, and dies out at both ends. In the old version, it kept growing toward the blacks. You could neutralize a gray and still see the shadows go blue or green by more than one EV. It did not take a bad film or a bad scan: a small and perfectly normal error went through a curve that blew it up.

### The shadows color cast that did nothing, or the opposite

There was a control for that, _shadows color cast_. It did not correct the shadows. It multiplied the _scan exposure bias_. With the bias at zero, it multiplied zero and you could move the sliders all day long. With a negative bias, it worked backwards. And the default bias was negative.

### The D max that measured nothing

_D max_ looks like a property of your film, and it came with a color picker, so it had to be important. Its default, 2.046, is not a film though. It is 1023 × 0.002, the length of Cineon's scale: the size of the box, not of what is inside.

And the density of each pixel is read from the scan without it. All _D max_ did was scale the contrast, which other sliders of the module already do. It was a contrast setting dressed up as a measurement. The new version does not use it at all.

### The three layers do not have the same contrast

Kodak's recipe assumes that a gray has the same density in the three channels, from black to white. Patterson checked it on a real negative film of the time, Eastman 5245, and found slopes of 0.47 in red, 0.59 in green and 0.63 in blue[^patterson]. A gray balanced in one place is then no longer gray elsewhere. These are the crossed casts, where the shadows go one way and the highlights the other.

The old version had the right tool to correct them, but under misleading names: _highlights white balance_, with an _illuminant gain_ for each channel. They suggest that you should balance the colors for the light of the scene you photographed, as you would with the white balance of a digital photo. The setting does something else. It changes the contrast of each layer, and its purpose is calibration: making the grays achromatic all along the dynamic range of the film, from the shadows to the highlights. It has nothing to do with the light of the scene, which shifts a whole layer by the same density and is corrected by the black points.

### The primaries of the print

The last one is the least visible in the interface, and the most visible in the pictures.

The old version printed each channel on its own: the red density of the film made the red of the image, and nothing else. But _which_ red ? The one of the working color space, which is Rec. 2020 by default. Its three primaries are pure spectral colors[^bt2020], the kind you get from a laser. So the module was printing on a paper whose dyes were perfect: a cyan that stops only red, a magenta that stops only green, a yellow that stops only blue.

Nobody ever made such dyes. On Kodak Endura Premier, when the magenta layer takes away 0.70 D of green, it also takes away 0.23 D of red and 0.15 D of blue. Every dye dirties the two others. This is even why your negatives are orange: the mask is there to compensate for the unwanted absorptions of the dyes of the _film_[^hanson]. Those of the paper stay in the print, and they are part of its look.

{{< table >}}
| Chroma of a dye at density 1 | Cyan | Magenta | Yellow |
| ------------ | ------ | ------ | ------ |
| Old version (Rec. 2020 primaries) | 96 | 118 | 97 |
| Average of six color papers | 57 | 72 | 75 |
{{< /table >}}

Then the grade made it worse. As it raises each channel to a power, it stretches the differences between channels just as much as the tones. On a frame of Agfa HDC 200, going from grade 4.5 to 8.5 took the share of the reds that do not fit in sRGB from 30 % to 56 %. And we have just seen that you had to raise the grade to get a white.

You could pull the global saturation down afterwards, but that treats all colors alike, and dyes don't. The result was not the look of film. It was the look of film printed on a paper that cannot exist.

## One black point per channel

So, what do we do about it ? Let's start with the casts. The new version replaces the bias and the shadows color cast with three _black points_: the density above the film base, in red, green and blue, that prints as black. A color cast is now simply a difference between the three. It does not depend on anything else, and it works the same way at any value. The sliders read in densities or, if you come from a lab, in printer points.

The controls are now sorted by what they describe, and it is worth spelling out, because it tells you which ones to set once and which ones to set on every frame:

- **What belongs to the film**: the color of its base, and the contrast of each of its three layers, which is now called by its name. This comes from the emulsion, its development and your scanning light. It is the same for the whole roll.
- **What belongs to the frame**: how it was exposed, and the color of the light that day.
- **What belongs to the print**: the paper, the exposure, the black, the grade. This is where you make decisions.

These are the first three tabs of the module: _film properties_, _corrections_ and _print properties_, in that order.

The pickers follow the same split, and they no longer step on each other's toes. _White balance_ sets the color of the black points and keeps their level. _Black point_ sets their level and keeps their color. Use them in whichever order you like, the result is the same.

### The black of the film is not the black of the picture

Why not simply take the film base as the black ? After all, it is the clearest part of the negative, so it prints darker than anything else.

Because the film base is where the film received _no light at all_, and there is hardly such a place in a photograph. A black coat still reflects some light, and that light leaves a density. Kodak made the difference on its own control film for laboratories, which holds two blacks side by side: a black patch reflecting 2.5 % of the light, which "represents typical scene black", and a background without any illumination, left at the density of the base, which "represents absolute black"[^lad].

How far apart they are depends on the exposure. In Cineon's figures, a 2 % black card sits 0.17 D above the base when the negative is normally exposed, and 0.53 D when it is overexposed by two stops[^kennel93]. Print that second negative with the film base as black, and its blacks come out gray. On our own test images, the black points landed at about 0.02 D on one frame, and 0.21 D on another.

So these are two settings, and they live in two different tabs. The film base is the zero from which densities are counted: it belongs to the film, and you set it once per roll. The black point says which density should print as black: it belongs to the picture, and you set it on each frame.

The two can meet, when the shadows were so underexposed that the film recorded nothing there. And some pictures have no black at all, like a landscape in the fog. In that case, don't use the picker on the darkest gray you find, it would turn it into a black. Set the level by eye.

## Choosing a paper

This is Kodak's second answer. In _print properties_, a color negative now has a _paper profile_, which says how the print is made:

- _Full paper profile_, the default: the image goes through the characteristic curve of the paper, then through its three dyes,
- _Paper primaries only_: only the primaries of the paper, which its three dyes make, are applied to the image that comes out of the film. The curve of the paper is left out, so you keep the contrast of the film, and the _paper grade_ is yours to set. Neutral grays do not move, only the colors do,
- _None_: the old print, exposure and power, in the primaries of the working color space.

And then there is the _paper_ itself:

{{< table >}}
| Negative papers | Print films |
| --------------- | ----------- |
| Fujicolor Crystal Archive | Kodak Vision 2383 |
| Kodak Ektacolor Edge | Kodak Vision Premier 2393 |
| Kodak Endura Premier | |
| Kodak Portra Endura | |
| Kodak Supra Endura | |
| Kodak Ultra Endura | |
| Generic paper | |
{{< /table >}}

What does it change ? The curve has a real toe and a real shoulder, so highlights melt into the paper white instead of hitting a ceiling, and the shadows pack toward the black of the paper, which you can keep as it is or take down to the black of your screen. The dyes bring the colors back to those a paper can make, less saturated than RGB primaries, and not evenly so across hues. A good part of what we call the "look" of a print lives there.

If the contrast you want brings too much color with it, the new _paper saturation_ slider separates the two.

The _generic paper_ is the only one that never existed. It has the average curve of the six others and the hues of their dyes, cleaned of as much of their unwanted absorption as the Rec. 2020 color space allows. Use it when you want the tones of a paper with more vivid colors.

<!-- FIGURE: the same frame, three variants side by side: None / Kodak Endura Premier / Generic paper. Same black points for all, wand run on each. -->

### Multigrade, for black and white

Black and white negatives can be printed on two Ilford papers, _Multigrade FB Classic_ and _Multigrade RC Deluxe_, from the _print on_ list. By default they are printed without a paper, as before. Here the _paper grade_ slider becomes the filter, from 00 to 5, and the curves are fitted to the ones Ilford publishes for each filter.

A Multigrade paper is three emulsions that react alike to blue light and differently to green. The filter changes the mix of the two, and that's how one box of paper gives you every contrast. The module models exactly that, which is why half filters work too, as they do on a color head.

The module holds the white in place: changing the filter turns the contrast around it, so you can compare filters without setting the exposure again.

You will find a _000_ filter at the soft end. It is not one of Ilford's. It extends the model below filter 00 for negatives that are too contrasty for any real filter, and it comes at a price: past a point, the paper's emulsions separate and the dark grays print flat. Take it as a last resort.

<!-- FIGURE: one black and white negative on FB Classic through filters 0, 2 and 4. -->

### The wand

You don't have to set all this by hand. _Auto tune print_, right below the paper, asks for one thing: a white that should keep its detail. A white shirt, a cloud, a wall in the sun. It then sets the black, the exposure and the grade, in that order, so that this white prints at 90 % and a mid gray at 18 %. The distance between the two on the film, 0.43 D, is the one between Cineon's white and gray cards.

We first used Cineon's densities as they are, with the gray at 0.75 D above the base. It works on a normally exposed negative. On two underexposed frames, it printed 12 % and 36 % of the pixels black. Kodak knew it: a negative that was not exposed normally needs its own printing light. So the wand keeps the distance, and takes the position from your white.

If you'd rather set the sliders yourself, follow the same order. The black depends on neither the exposure nor the grade, and the grade turns around the white that the exposure has set, so you don't have to chase one slider with the other.

{{< warning >}}
Never give the wand a lamp, a reflection on chrome or a speck of dust. It will take it for your white, as you asked, and print everything else in the dark.
{{< /warning >}}

## Dodging and burning

The fourth tab, _dodge and burn_, gives back the most physical part of printing. Draw a shape, give it a strength in EV, and this area of the paper gets more light or less of it. A positive strength burns, a negative one dodges. Burning darkens the print of a negative and lightens that of a slide, as under an enlarger.

"But I can already do that with a mask on the [_exposure_](../../doc/views/darkroom/modules/exposure.md) module." Not quite. Before _negadoctor_, you are changing the scan, whose three channels each go through the contrast of their own layer: lighten an area there and you can tint it. After _negadoctor_, the print is already made, and what the paper has burnt to white is gone. The new tab works on the light that falls on the paper, between the two. A 1 EV burn is exactly the print exposure lowered by 1 EV, only there.

Each shape can also have:

- **a color filter**, in yellow, magenta and cyan as on an enlarger's color head, or as a hue and a density. This is how you clean up a blue shadow or warm up a sky without touching the rest,
- **a grade of its own**, with _split grade_. Burn a sky through a soft grade to bring back its light tones, or a shadow through a hard one to seat it without graying the whites around it.

Shapes add their light where they overlap and along their feathered edges, as two hands do above the easel. They sit in a list where you can hide, duplicate or delete each of them.

<!-- FIGURE: before / after of a sky burnt in, with the dodge and burn tab visible and the shape drawn on the image. -->

## Slides, too

Set the _film stock_ to _Color slide (no inversion)_ and the module shows the light through the film instead of printing it. The controls are renamed accordingly: the film base becomes the _bare light_, to be picked where the light reaches the camera through nothing at all, and the grade becomes a _contrast_.

### Scanning with RGB lights

Many of us now scan with narrow red, green and blue LEDs. On a slide, this has a catch. Your eye sees the dyes of the film over the whole spectrum, while each LED looks at them through a keyhole. The magenta dye, for instance, also absorbs some red, which a deep red LED does not see. The colors come out wrong, and no white balance can fix it, because the error is not the same for all colors.

So the module now asks which _light source_ you use (Scanlight, CineStill CS-LITE+, Cute New Design) and which _film_ is under it (Provia 100F, Velvia 100, Ektachrome E100, Kodachrome 64), and puts back what the LEDs missed.

I checked it on an IT8 target on Velvia 100, whose 264 color patches have known values, scanned with a Nikon Z6 one LED at a time. The numbers are color differences (CIEDE2000) with the target, where 1 is about the smallest you can see:

{{< table >}}
| Correction | Average | 95 % of patches below |
| ---------- | ------- | --------------------- |
| None | 7.0 | 13.3 |
| Velvia 100 | 2.4 | 5.2 |
| Provia 100F, the wrong film on purpose | 2.8 | 5.9 |
| Best possible matrix, fitted on the target itself | 2.1 | 4.8 |
{{< /table >}}

Under white light, leave _light source_ on _White light_: the input profile of your camera already does this work. And if your RGB light is not in the list, take the one whose green is closest to yours. I expected the red to matter most, but the simulation says otherwise.

<!-- FIGURE: the IT8 target scanned under the RGB light, without a film and with Velvia 100. -->

### Printing on Cibachrome

Slides had their own paper, Cibachrome, later renamed Ilfochrome Classic. It is gone, but you can now choose it in _print on_.

It is labelled _approximate_, and it is. Ilford's data sheets give the dyes as clean curves, but reduce the tone curve to three numbers: a density range, a slope and an exposure range. There is more than one way to draw a curve through those, which is why there are two entries, one of them with a softer toe and shoulder. The paper also had a masking layer that cleaned up its colors, mentioned in a US Army photography course that gives no figure for it. Its strength was fitted on the same IT8 target.

## Printing a digital photo

Since we have a paper, why keep it for film ? With _Digital image (virtual negative)_ as the _film stock_, _negadoctor_ turns a digital photo into the color negative it could have made, correctly exposed, then prints it as any other. The preset _digital image on a color paper_ sets it all up on Kodak Endura Premier, with the mid gray where it was.

Mind that it is a paper simulation, not a film simulation. The virtual negative has no grain, no color of its own and no brand. What you get is the curve of the paper and its dyes, and that does shift hues: on a set of test colors, by 9° on average, with blues moving toward cyan and oranges toward yellow.

## In practice : your film from start to finish

Here is the whole path at a glance. Each step is explained below.

```mermaid
%%{init: {"themeCSS": ".cluster-label { translate: -130px 0; } .spacer rect { x: -0.5px; width: 1px; fill: #666; stroke: none; }"}}%%
flowchart TD
    scan["Step 0 : scan the roll<br/>and its film base,<br/>or the bare light for slides"]
    scan -->|Color negative| cn1
    scan -->|Black and white negative| bw1
    scan -->|Color slide| sl1

    subgraph film["Step 1 : the film, once per roll"]
        cn1["Color of the film base"] --> cn2["Layer calibration,<br/>if you shot a gray chart"]
        bw1["Color of the film base"] --- bw2[" "]:::spacer
        sl1["Color of the bare light"] --> sl2["Light source and film,<br/>if your light is RGB"]
    end

    cn2 -->|Copy to the roll| cn3
    bw2 -->|Copy to the roll| bw3
    sl2 -->|Copy to the roll| sl3

    subgraph frame["Step 2 : the frame"]
        cn3["White balance"] --> cn4["Black point"]
        bw3["Black point"]
        sl3["White point"]
    end

    cn4 --> cn5
    bw3 --> bw5
    sl3 --> sl5

    subgraph print["Step 3 : the print"]
        cn5["Paper profile,<br/>then paper"] --> tune
        bw5["Multigrade paper,<br/>or none"] --> tune
        sl5["Cibachrome,<br/>or none"] --> tune
        tune["Auto tune print"] --> expo["Exposure"]
        expo --> grade["Paper grade, or contrast"]
    end

    grade --> hands["Step 4 : dodge and burn"]
```

### Step 0 : the scan

The module can only print what the scan has recorded, and we learned a lot about this while testing. It became an article of its own: [Digitizing film](../../workflows/film-digitization/index.md). The short version, in order:

1. If you are scanning with a DSLR camera, set up your gear. For color negatives, prefer a light made of narrow red, green and blue LEDs: it is the closest to what the paper sees. For slides, use a white light, or an RGB light that the module knows. For black and white, light the green LED alone if you can.
2. Mask everything around the image.
3. - Still with a camera, normalize the signal **on the film base**: with nothing but unexposed film in front of the lens, set the exposure so that the raw channels peak just below clipping. If you can set the power of each LED, bring red, green and blue to the same level. Nothing in a negative is clearer than its base, so no picture of the roll will clip, and you use all the range of the sensor. Then don't touch anything until the end of the roll.
   - Slides are the exception: normalize **on the bare light source**, without any film, because that is what their densities are counted from.
4. - Shoot the film base too. **You need this picture**, one per roll: a piece of unexposed film, placed at the center of the frame, with the same light and the same camera settings as the rest of the roll.
   - For slides, shoot the bare light source instead, not the film base: a slide is meant to be looked at as it is, so the color of its base is part of the picture, and should not be removed.
5. In Ansel, on all the pictures of the roll, the film base included, open the [_exposure_](../../doc/views/darkroom/modules/exposure.md) module and set the _black level correction_ to 0. Its default is made for digital photos. On a scan, it flattens the densest parts of the film, which are the highlights of a negative and the shadows of a slide.
6. Disable [_filmic_](../../doc/views/darkroom/modules/filmic.md) or any other tone mapping. The paper is your tone mapping.

### Step 1 : the film, once per roll

Open the picture of the film base, or that of the bare light for slides. In _film properties_, start with the _film stock_, because it decides which controls you get. Then use the color picker **at the center of the scan**:

- **Color negative**: pick the _color of the film base_ on the unexposed film. This sets the _D min_, the zero from which all the densities of the roll are counted.
- **Black and white negative**: the same, with a single _D min_ instead of three.
- **Color slide (no inversion)**: pick the _color of the bare light_ on the light source, never on the film base. If you scan with an RGB light, also choose the _light source_, then the _film_.

Why the center ? Because of the vignetting of the lens and the falloff of the light panel, which the module can't tell from a density. Pick the base in a corner that is a third of a stop darker, and every density of the roll is counted 0.10 D too low, when a black card sits only 0.17 D above the base. The center is also where the other defects of the lens are the smallest.

For a color film, if you have shot a gray chart on the roll, copy these settings to its picture, then open _layer calibration_ there and pick a _darker neutral_ and a _lighter neutral_. This measures the contrast of the three layers and removes the crossed casts, those where shadows go green while highlights go pink. Choose two grays well apart, but neither the black nor the white of the chart: the film bends at both ends. No chart ? Leave it alone.

Then copy these settings to the rest of the roll. They only hold for frames scanned with the same settings as the film base, or the bare light.

### Step 2 : the frame

In _corrections_:

- **Color negative**: use the _white balance_ picker on something neutral, a mid gray rather than a black, then the _black point_ picker on the shadows that should print black, not on the unexposed film.
- **Black and white negative**: go straight to the _black point_. There is no color to balance.
- **Color slide**: the _black point_ becomes a _white point_. Pick it on the whites. Use the _white balance_ only if there is a cast you want to remove, since the colors of a slide are already those of the picture.

### Step 3 : the print

In _print properties_, start with the paper:

- **Color negative**: choose the _paper profile_, then the _paper_.
- **Black and white negative**: in _print on_, choose a Multigrade paper, whose filter is set by the _paper grade_, or keep _None_ to print without a paper.
- **Color slide**: in _print on_, keep _None (the slide itself)_ to see it as on a light table, or choose a Cibachrome. The grade is called _contrast_.

Then use _Auto tune print_ on a white with detail. This is your work print. Now look at it, and adjust the exposure, then the grade, to your taste. If you change the paper, use the wand again.

### Step 4 : the hands

Dodge and burn what needs it. You're done.

<!-- FIGURE: the same frame after each of the steps 1, 2, 3 and 4 (gallery, 2 columns). -->

## Your old edits don't move

Pictures already edited with _negadoctor_ keep the old version, with its old controls, and render as before. New ones start with v2. You can switch with the _version_ list at the top of the module. Going from v1 to v2 converts the black points, but not the contrast: if your _D max_ was away from its default of 2.046, the print will get harder or softer. This is a good time to give it a paper and use the wand.

## What it does not claim

I'd rather say it here than have you find out:

- The papers are modelled from published data, not from sheets we exposed and measured. The dyes are reduced to a matrix, whose average error is around 1 CIEDE2000 against a full spectral computation for most papers, and about 3 for Ultra Endura.
- The densities are read by your camera or scanner. They are not Cineon's printing densities, and _negadoctor_ does not convert them: on a color negative, how well the three layers are separated depends on your light. They won't match the numbers of a lab to the second decimal either.
- Split grade on color papers assumes a soft and a hard emulsion that those papers do not have. It is a tool, not a simulation. On Multigrade, it uses the paper's own.
- The corrections for the CineStill and Cute New Design lights are computed from the peaks of their LEDs. Only the Scanlight has been checked on a real target so far. If you own one of the others and an IT8 slide, your measurements are welcome.

## Thanks

The paper curves and most of the dye data come from [spektrafilm](https://github.com/andreavolpato/spektrafilm), by Andrea Volpato, and from [NegPy](https://github.com/marcinz606/NegPy). Both do beautiful work on simulating film and paper, and both share their data under free licenses, without which there would be no papers in this module. If you are curious about how the numbers were obtained, the scripts that derive them are in the `tools/` folder of Ansel's source code, and the measurements made on images and films are in `doc/negadoctor.md`, along with the ones that proved us wrong.

{{< note >}}
<!-- TODO before publishing: replace with the first build that ships it. -->
The new _negadoctor_ is available for Ansel build versions > TODO.
{{< /note >}}

[^patterson]: Patterson, Richard. _Understanding Cineon_. First draft, Illusion Arts, October 2001. [Archived copy](https://web.archive.org/web/20160919050553/http://www.digital-intermediate.co.uk/film/pdf/Cineon.pdf). The slopes quoted are "best fit for contrast" values, 0.474, 0.592 and 0.627.

[^kennel93]: Kennel, Glenn, and Snider, David. Gray-Scale Transformations of Digital Film Data for Display, Conversion, and Film Recording. _SMPTE Journal_, vol. 102, no. 12, December 1993, p. 1109-1119. [doi:10.5594/J01652](https://doi.org/10.5594/J01652). The scanner and the recorder are described in: Kennel, Glenn. Digital Film Scanning and Recording: The Technology and Practice. _SMPTE Journal_, vol. 103, no. 3, March 1994. [doi:10.5594/J03691](https://doi.org/10.5594/J03691). Kodak still gave the 0.002 D per code value in 2011, in its publication [H-387](https://web.archive.org/web/20240117202706/https://www.kodak.com/content/products-brochures/Film/Users-Guide-and-Digital-Recorder-Calibration-and-Aims-H-387.pdf).

[^lad]: Eastman Kodak Company. _LAD for KODAK Color Negative Film_, publication H-61A, 1992. [URL](https://www.kodak.com/content/products-brochures/Film/LAD-for-KODAK-Color-Negative-Film-H-61a.pdf)

[^mcgaugh]: McGaugh, Ken. Re: Cineon -> half conversion? _openexr-devel_ mailing list, 2 March 2005. [URL](https://lists.gnu.org/archive/html/openexr-devel/2005-03/msg00009.html)

[^calc]: This is a calculation on neutral tones, not a measurement on an image. The densities are Cineon's (0.17, 0.75 and 1.18 D, and 0.43 D for the 5 % gray, from the slope of 0.6). The old version is computed from its formula with a _D max_ of 2.046 and a _paper black_ of 7.55 %. The default column includes the default bias and gloss; the adjusted one has no bias and no gloss, an exposure of 1.216 and a grade of 7.07. The paper is the curve _negadoctor_ uses for Endura Premier, without the paper black correction. In the next table, one channel is made 0.05 D denser on the film, and the figure is the change of that channel in the print.

[^bt2020]: ITU-R Recommendation BT.2020, _Parameter values for ultra-high definition television systems for production and international programme exchange_. [URL](https://www.itu.int/rec/R-REC-BT.2020)

[^hanson]: Hanson, W. T. Color Correction with Colored Couplers. _Journal of the Optical Society of America_, vol. 40, no. 3, 1950, p. 166. [doi:10.1364/JOSA.40.000166](https://doi.org/10.1364/JOSA.40.000166)

[^stouffer]: Stouffer Industries, _Transmission Step Wedges_. [URL](https://www.stouffer.net/TransPage.htm). Ours goes from 0.07 to 2.98 D, according to the lab that measured it.
