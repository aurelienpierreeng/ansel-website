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

[_Negadoctor_](../../doc/views/darkroom/modules/negadoctor.md) was written by Aurélien Pierre, who introduced it on the pixls.us forum on 28 February 2020 as "an experimental module", born from the idea of adding Kodak's Cineon scan system to Darktable[^pixls]. It was released in August of that year with Darktable 3.2, and Ansel, which grew out of Darktable, inherited it.

This module has real qualities, compared with other programs that invert negatives without giving good results. Above all, it works in a fully linear workflow. It is efficient and simple, and it gives you beautiful pictures, provided you have a good scan. It reads the film the way a laboratory does: it measures the color of the base, which takes the orange out of the negative, then counts densities from there. And its controls speak the language of the darkroom.

And yet, if you have ever printed under an enlarger, its first version soon feels strange. You can choose a grade, the paper black and the exposure of the negative on the paper, but not the paper itself; _D max_, which should belong to the film, changes from one frame to the next; you neutralize a gray, and the shadows still turn blue or green; as for the sliders meant to fix them, they do nothing, or the opposite. Having used this module a lot, I had the feeling that something was off in its formula, as if a gear was missing from the engine.

I did some research and a lot of tests to understand where these oddities come from. I also gathered equipment and tried several light sources. I drew several conclusions from all this: Aurélien Pierre's approach to inverting the negative with Cineon is the right one, but some settings are applied at a stage where they don't belong and, above all, the paper is missing.

It was time for a new version.

## Disclaimer: where our measurements come from

All our tests were made with the same equipment: a Nikon Z6 camera, a 50 mm Rodenstock lens at f/11 and, for scanning, the [_Big Scanlight_](https://jackw01.github.io/scanlight/), whose red, green and blue LEDs peak at 665, 525 and 455 nm. With other equipment, your figures will be different: [test it with a wedge](../../workflows/film-digitization/index.md#test-your-own-setup). At f/11, diffraction softens the grain a little: our measurements are about densities and colors, not sharpness.

The targets used for these tests:

- **A gray wedge**, a black and white [Stouffer T2115](https://www.stouffer.net/TransPage.htm), whose manufacturer measured the density of each step. It served for stray light, the black level and the flat field.
- **A color target**, an IT8 made by [Wolf Faust](http://www.targets.coloraid.de/), on Velvia 100, for the colors of slides.
- **A [Datacolor Spyder Checkr](https://www.datacolor.com/spyder/products/spyder-checkr/) chart**, with 48 patches, shot on Portra 400 under a [Yujileds](https://www.yujiintl.com/) D65 LED lamp with a high color rendering index. The film was developed by a lab we trust. On it, we chose the two grays that set up a color negative.

"Measured" means that the figure comes from our own shots. "Computed" means that it comes mostly from published data on films, papers and LEDs, and was not checked on a scan.

These tests date from November and December 2026, with versions of Ansel under development. The method and the mistakes are detailed in `doc/negadoctor.md` and `doc/trichrome.md`, in its source code. [What the module does not claim](#what-it-does-not-claim) is at the end of this page.

## Negadoctor only did half the job

A film negative is not a finished picture. It is an intermediate: it records a scene so that you can bring it home, and it is then printed on a paper that has its own contrast, its own dyes and its own idea of what black is. Everything about the negative, starting with its low contrast and its orange mask, only makes sense once you know there is a paper at the other end.

The old version reads the film well, and then stands in for the paper with an exposure, an offset and a power function. That gets you a positive image, but not a print.

Before touching the module, I tried to get closer to the look of a paper with [_filmic_](../../doc/views/darkroom/modules/filmic.md) and some color modules, without a satisfying result. So I added matrices to _Negadoctor_ that reproduce the colors of a paper, and the result is better.

The new version does the second half. It prints color negatives through the published curves and dyes of real papers, and black and white negatives on Ilford Multigrade with its filters. It takes slides, which it can show as they are or print on Cibachrome, a special paper made for slides, now discontinued. It dodges and burns, under filters if you like. On the way, it rebuilds the color controls whose names don't say what they do.

To see why any of this is needed, we have to go back to Cineon, which Kodak built in the early 1990's to bring motion pictures into computers.

<!-- The note shortcode, written out: footnotes do not work inside it. -->
<div class="alert alert-info" role="alert">
<p class="alert-heading h6"><i class="fas fa-info-circle"></i> Note</p>

A few terms used below, for readers who have never stood in a darkroom:

- **Density (D)**: how much light the film stops, on a logarithmic scale. It is worked out from the transmission, the share of the light that goes through the film: a difference of 0.3 D divides or multiplies the light by 2, 1 D by 10, and 2 D by 100.
- **Film base**, short for _film base + fog_: the film where nothing was exposed. On a color negative, that's the orange. Densities are counted from there.
- **Dmin and Dmax**: the lowest and the highest density measured on a film, at the two ends of its characteristic curve. Dmin is the density of its base, and Dmax the one it cannot exceed, even with more light.
- **Layers and dyes**: a color film has three layers, sensitive to red, green and blue. In development, they form cyan, magenta and yellow dyes.
- **Status M**: the standard for measuring the densities of color negatives. A dye stops some colors more than others, so its density depends on the exact blue, green and red you measure it with. The standard sets these three colors, with peaks at 450, 540 and 640 nm[^iso53], so that two labs can compare their numbers.
- **Status A**: the equivalent for pictures made for the human eye, such as slides and prints[^patterson]. Its blue, green and red are slightly different, with peaks at 440, 530 and 620 nm[^iso53].
- **Grade**: the contrast of a paper. The higher, the harder.
- **Characteristic curve**: an analysis curve that shows how a film or a paper, once developed, responds to the light it has received. It gives the density obtained for each exposure. The slope of its straight part is called gamma: the steeper it is, the higher the contrast.
- **Toe and shoulder**: the two ends of a film or paper curve, where the contrast fades out instead of clipping.
- **Dodging and burning**: giving a part of the print less light, or more, than the rest.
- **Black, gray and white cards**: Kodak's standard references, which reflect 2 %, 18 % and 90 % of the light, for the shadows, the midtones and the highlights.

</div>

<mark style="background-color: #ff00ff; color: #000">[image 1 à fournir : image d'ouverture. Un scan de négatif couleur, avant (le scan orange) et après (tiré avec un profil de papier complet)]</mark>

## What Cineon says

### A scanner that measures densities

Cineon was a complete chain: a scanner, workstations and a film recorder. Film went in, film came out, and the new negative had to print like the original one. So the files did not store colors, they stored what the lab works with: **densities**. Richard Patterson, who worked with these files, sums up the scanner as "a densitometer which takes 6 million density readings of each frame"[^patterson].

Glenn Kennel and David Snider, of Kodak, described the system in 1993[^kennel93]. Each channel is a number from 0 to 1023, and each step is worth 0.002 D. The whole scale therefore covers about 2.05 D, enough for the full range of a negative "with some margin at top and bottom". A normally exposed negative lands on it like this:

{{< figure src="cineon-scale.svg" class="narrow-width" >}}<strong>1)</strong> The Cineon scale, with its standard values. The grays are those of the film on a light table, without its orange mask: the denser the film, the darker it looks, and the brighter the scene was. The hatched part stays empty, since nothing on a film is clearer than its base. LAD is the gray patch that Kodak's laboratories use to set their printers.{{< /figure >}}

Two things in there matter for us.

First, exposure is an addition. On a logarithmic scale, multiplying the light comes down to adding a density. One stop more on the camera doubles the light, and so adds the same density to every tone: 0.18 D on a typical negative[^gamma]. An overexposed negative is not ruined: you print it with more light, or, in Cineon's terms, you subtract an offset.

Second, these are not just any densities. They are **printing densities**: "the density that is 'seen' by the print film when the negative is printed with a standard illuminant"[^kennel93]. Kodak chose the light and filters of the scanner so that it would see the negative as the print film does. Even the unit of measurement assumes a paper at the other end.

### Two ways to look at a negative

Now, how do you show that on a screen ? The same paper gives two answers, and the difference between them is the whole story of this new version.

- **For an ordinary computer monitor**, it gives a recipe: clip everything above the white card, stretch what is left to the range of the display, and apply a gamma. It "requires some compromises", say the authors, and it is only meant to be a reasonable image.

- **For Kodak's own workstations**, where people graded films, the recipe was not good enough. These monitors loaded a table "built from the print film characteristic curve", "to emulate a projected film print".

Patterson came to the same conclusion eight years later, after working for years without the curves of the print films. To see the picture the way it will look, "the only way to achieve this is to incorporate a characteristic curve for the print stock as well as the negative"[^patterson].

## Your camera measures densities too

You probably don't own a Cineon scanner, but a digital camera can do that job. The numbers of a raw file are proportional to the light that reached the sensor, and a density is only the ratio of two amounts of light, both measured on the developed film: what comes through its base, where nothing was exposed, and what comes through the image. Divide the first by the second, take the logarithm, and your camera is a densitometer. This is the first thing _Negadoctor_ does with your scan.

A consumer film scanner works too, even if it gives you a TIFF or a JPEG instead of a raw file, as long as it scans the film as a positive, with no inversion and no correction. The numbers in it went through a curve made for the screen, but Ansel undoes that curve with the color profile of the file, and they are proportional to the light again. What the scanner software corrects on its own, such as the levels or the contrast, cannot be undone.

For the camera, we checked it on a Stouffer T2115[^stouffer], a strip of 21 grays, whose manufacturer measured each density in the lab:

{{< plotly title="**2)** Density read in the scan against density measured by the lab, both counted from the first step of the strip. On the dashed line, the scan reads exactly what the lab does. The shaded area is the Cineon scale, taking the first step as the film base." class="narrow-width" src="stouffer-t2115.json" >}}

Green and blue stay within 3 % of the lab, up to 2.9 D above the first step. Cineon's scale stops at 1.86 D above the film base, so a color negative fits in with room to spare. The sensor itself only stops at about 4.3 D, where the read noise equals the signal. Red reads up to 7 % denser. Most of that gap is already in the raw file, and it follows the density of the steps, so it most likely comes from the silver itself, not from the camera[^photrio].

It takes some care, though. We masked everything around the strip: in an earlier shot without a mask, the densest gray was off by 0.27 D. We set the _black level correction_ of the _exposure_ module to 0, because its default alone cost 0.12 D on that same gray. And we divided the scan by a shot of the bare light, to remove the falloff of the light and of the lens. Our guide on [digitizing film](../../workflows/film-digitization/index.md) explains how to get there.

There is a limit to this test. The strip is a piece of black and white film, whose grays are made of silver grains. It shows that each channel measures light properly, not that the camera sees the dyes of a color film as a paper does. That part depends on the light you scan with.

Nor does the camera see those dyes as the densitometer of a lab does. Your camera follows neither Status M nor Status A: it measures through its own filters, in the light you give it, which peaks at 455, 525 and 665 nm for our LEDs. On the same spot of a color film, it reads other densities.

So don't expect the numbers of _Negadoctor_ to match those of a data sheet or of a lab. Cineon's don't either, and no single conversion would do, since the relationship between the two "changes from film to film"[^h387]. _Negadoctor_ does without one: what it needs, starting with the film base, is measured on your own scans. What matters is that the light stays the same from one to the next.

## Where the old version went wrong

The way it reads the film follows Cineon, and that hasn't changed. The trouble is in what comes next.

### The print was a screen

Look at what the paper black, the print exposure, the paper grade and the paper gloss do: a black point, a white level, a gamma, and a soft clip of the highlights. Those are the four display controls that Ken McGaugh recommended in 2005 on the OpenEXR mailing list for looking at Cineon files on a monitor[^mcgaugh]. The highlight compression comes straight from that message.

In other words, behind the names of Kodak's second answer, the old version is much closer to the first, the one for ordinary monitors.

What does that change ? I put Cineon's reference tones through both, and set the exposure and the grade so that the white card prints at 90 % and the gray card at 18 % in each[^calc]:

{{< plotly title="**3)** Cineon's reference tones, printed by the old version and on Kodak Endura Premier. Each step of the left scale is 10 times brighter than the one below. Past the white card, the paper bends before it reaches 100 %, while the old version runs into it and clips, unless you set its _paper gloss_. Once its levels are tuned and its black is set to that of the paper, [_filmic_](../../doc/views/darkroom/modules/filmic.md), the tone mapping module of Ansel, keeps the tones within 0.3 EV of the paper." class="narrow-width" src="print-curves.json" >}}

With its default settings, the old version prints the white card at 36 %: a flat, dull image to start from. To bring that white up, you need a grade around 7, close to the end of the slider. The midtones are then fine. In fact, they fall about where those of a real paper do. But the deep shadows fall off a cliff, when a paper settles gently into its own black: the black card prints at 0.02 %, against 0.5 % on the paper.

### The shadows took all the color casts

That cliff has a consequence that I find worse than the lost shadows. Suppose one of the three layers of your film is off by a tiny 0.05 D. How much does it tint the print ?

{{< plotly title="**4)** How much brighter that layer prints, for the same 0.05 D all along the film. Everything is set as in **3)**. The old version clips right after the white card: the three layers all print at 100 % there, so no cast is left." class="narrow-width" src="print-cast.json" >}}

On paper, a cast is strongest in the midtones, where you see it and can judge it, and dies out at both ends. In the old version, it kept growing toward the blacks. You could neutralize a gray and still see the shadows go blue or green by more than one EV. It did not take a bad film or a bad scan: a small and perfectly normal error went through a curve that blew it up.

_Filmic_ could remove most of that cast, but it took a lot of adjusting: the exposure and the grade in _Negadoctor_, then the levels of _filmic_, and finally its black, to set by hand to that of the paper. And after all that, the colors were still not those of a paper, since its dyes were missing. It was tedious, for an unsatisfying result.

### The shadows color cast that did nothing, or the opposite

There was a control for that, _shadows color cast_. It did not correct the shadows. It multiplied the _scan exposure bias_. With the bias at zero, it multiplied zero and you could move the sliders all day long. With a negative bias, it worked backwards. And the default bias was negative. Even the user documentation got lost: it says that the setting has no effect when the bias is _not_ zero[^olddoc]. It is the other way around.

Now, suppose it had worked as intended. It would still have been the wrong tool.

The documentation explains the idea: pick a gray in the shadows and make it neutral, then do the same in the highlights, each with its own sliders. That's how you grade a digital picture, where the shadows and the highlights can each have their own tint. On a film, a color cast comes from one of three places, and none of them is "the shadows":

- **The film base and the light of the scan** add the same density to the whole frame. Measuring the film base removes both, even when the base has decayed with age, which is the main use that the documentation gives for these sliders.
- **The light of the scene** shifts a whole layer by the same density, except in the deepest shadows.
- **The contrast of the layers** is not the same, so the cast changes from the shadows to the highlights. Only a slope can correct that, as we will see below.

What these sliders add is a density, the same for the whole layer. It can't stay in the shadows: the 0.05 D that clears a cast of 1.7 EV on the black card also moves the gray card by 0.37 EV. So you cleaned the blacks, which tinted the rest of the picture, then you changed the contrast of the layers to clean up the rest. Two spots came out neutral, and you still didn't know what was wrong with the film.

The shadows are also the worst place to judge a color. The curve of the film bends there, its layers drift apart, and we have just seen how the print blew up the smallest error.

Adding a density to each layer was still a good idea. It is how you correct the light of the scene. But it balances the whole picture, so it is a white balance, and you set it on a mid gray.

### The D max that measured nothing

_D max_ looks like a property of your film, and its color picker suggested that you could measure it on the picture. Its default, 2.046, is not a film though. It is 1023 × 0.002, the length of Cineon's scale: the range of densities that a Cineon file can hold.

And the density of each pixel is read from the scan without it, because it comes straight from the raw values: it is the logarithm of the ratio between that of the film base and that of the pixel. All _D max_ did was scale the contrast, which other sliders of the module already do. It was a contrast setting dressed up as a measurement.

So, would it have been enough to measure it properly ? No, because the idea itself does not hold. For the documentation, _D max_ is "the dynamic range of your film", it "effectively sets the film's white point", and its picker makes "maximal use of the histogram without clipping"[^olddoc]. That's three different things for one slider:

- **The maximum density of the film** does exist. But it takes all the light that the film can receive, and a picture hardly ever gets there, as we will see below. You can't measure it on a frame, and you don't need it: a density means the same thing on any film, there is no need to compare it with the highest one.
- **The highest density of the picture** is what the picker finds. So did you have to set _D max_ once for the whole roll, or frame by frame ? The documentation doesn't say. The slider sits in the _film properties_, but its tooltip says that it also depends on "the dynamic range of the scene", which is not the same on every frame. And the picker gives a different value depending on the frame you choose. Even a speck of dust can throw the measurement off, as it stops the light and passes for a very dense area. On one of our frames, a speck in the sky brought _D max_ to 1.6, when the rest of the picture hardly went past 1.4.
- **Filling the histogram** is what the automatic levels of a digital photo do. A print doesn't have to. A landscape in the fog has no black and no white, and if you stretch it until it has both, the fog is gone.

Follow the documentation to the letter, and you see where this leads. On a normal negative, the gray card prints at 23 %[^dmax]. Now put a lamp in the frame, three stops brighter than the white card. Its density becomes the new _D max_, and the gray card falls to 10 %. Yet nothing has changed on that card, neither its light nor its density on the film.

There was a real question behind _D max_: which density should print as white ? But you won't find the answer on the film. Under an enlarger, the paper sets the contrast, and the exposure time decides what stays white. **It is a choice, and it belongs to the print**. That's where the new version lets you make it.

### The three layers do not have the same contrast

Kodak's recipe assumes that a gray has the same density in the three channels, from black to white. Patterson checked it on a real negative film of the time, Eastman 5245, and found slopes of 0.47 in red, 0.59 in green and 0.63 in blue[^patterson]. A gray balanced in one place is then no longer gray elsewhere. These are the crossed casts, where the shadows go one way and the highlights the other.

{{< plotly title="**5)** The three layers of an imaginary film, in the light it was made for, with contrasts further apart than on a real one. A density was added to the red and green layers, to match the three on the gray card only: the curves cross there. A denser negative prints brighter: the red layer takes over in the dark grays, the blue one in the bright grays. The band in the background mixes the three layers, to show the color that each gray takes. The film base is already removed, so the orange mask does not show." class="narrow-width" src="crossed-curves.json" >}}

The old version had the right tool to correct them, but under misleading names: _highlights white balance_, with an _illuminant gain_ for each channel. They suggest that you should balance the colors for the light of the scene you photographed, as you would with the white balance of a digital photo. The setting does something else. It changes the contrast of each layer, and its real purpose is calibration: making the cast the same from the shadows to the highlights, so that a white balance can then remove it.

It also mixed two things in the measurement:
- You picked one area that should be neutral,
- the module gave each channel the slope that made it so, counting from the black point that the _scan exposure bias_ set.

A single slope took care of both, the contrast of the layer and the light of the scene. Take a film whose three layers have exactly the same contrast, in a light with half a stop more red and half a stop less blue. It needs no contrast correction at all, yet the old version gave it slopes about 15 % apart. The area you picked came out neutral, the darker tones did not, and the setting was only good for that picture.

### The primaries of the print

The last one is the least visible in the interface, and the most visible in the pictures.

The old version printed each channel on its own: the red density of the film made the red of the image, and nothing else. But _which_ red ? The one of the working color space, which is Rec. 2020 by default. Its three primaries are pure spectral colors[^bt2020], the kind you get from a laser. So the module was printing on a paper whose dyes were perfect: a cyan that stops only red, a magenta that stops only green, a yellow that stops only blue.

Nobody ever made such dyes. On Kodak Endura Premier, when the magenta layer takes away 0.70 D of green, it also takes away 0.23 D of red and 0.15 D of blue. Every dye dirties the two others. This is even why your negatives are orange: the mask is there to compensate for the unwanted absorptions of the dyes of the _film_[^hanson]. Those of the paper stay in the print, and they are part of its look.

On a chromaticity diagram, then on a picture, it looks like this:

{{< figure src="paper-gamut.svg" class="narrow-width" >}}<strong>6)</strong> The CIE 1976 u'v' diagram, with the colors of Rec. 2020 and those of a print on Kodak Endura Premier. This is an RA-4 paper, RA-4 being the process that prints color negatives. The further from white, the more saturated. The dots show how far a single dye goes at density 1. The colors are only a guide, since no screen can show them all.{{< /figure >}}

<div style="max-width: var(--reading-width, 36rem)">
<div class="mx-auto" style="max-width: 481px">

{{< compare before="print-primaries-before.jpg" after="print-primaries-after.jpg" >}}
The same negative printed with the primaries of Rec. 2020 (_before_), then with those of Kodak Endura Premier (_after_). Both come from the new version, with _paper profile_ set to _None_, then to _Paper primaries only_. The wand raised the saturation of the second one, to make up for what the dyes take away, but the hues still differ: the sky goes from turquoise to blue, and the stone from pink to orange.
{{< /compare >}}

</div>
</div>

In **6)**, the paper as a whole covers most of Rec. 2020, and its darkest blues even step out of it. But a dye only gets near the edge of the diagram when there is a lot of it, and a lot of dye is dark. In the light tones, the paper covers half of Rec. 2020 at best[^gamut].

Then the grade made it worse. As it raises each channel to a power, it stretches the differences between channels just as much as the tones. On a frame of Agfa HDC 200, going from grade 4.5 to 8.5 took the share of the reds that do not fit in sRGB from 30 % to 56 %. And we have just seen that you had to raise the grade to get a white.

You could pull the global saturation down afterwards, but that treats all colors alike, and dyes don't.

You could also pick a narrower working space, closer to a paper, but the module read the negative in that same space: the gaps between channels widened at the reading, and the saturation came back in the print, often stronger than before. And the primaries of such a space are fixed, while the colors a paper can reach change with lightness: a space that is right in the light tones is too dull in the dark ones.

The result was not the look of film. It was the look of film printed on a paper that cannot exist.

### What was missing

All of this is about what the old version did. There are also things that it could not do at all:

- **Black and white paper**. The contrast of a Multigrade print comes from a filter, and there was none.
- **Slides**. The _film stock_ was either a _color film_ or a _black and white film_, and the module took both for negatives. Nor did it correct the colors of a slide scanned with narrow red, green and blue lights.
- **Dodging and burning**. All you had here was another instance of the [_exposure_](../../doc/views/darkroom/modules/exposure.md) module, with a mask.

  That mask does not give the right result, on either side of _Negadoctor_[^burn]:

  - **Before it**, you change the scan. On a color film, each channel then goes through the contrast of its own layer, so your correction is not equally strong in all three. With the slopes that Patterson measured, half a stop on the scan is enough to print the gray card with its red half a stop darker than its blue. A black and white film, with its single layer, does not have this problem.
  - **After it**, you change a print that is already made. Take two tones of a cloud, one and two stops brighter than the white card. The old version prints both at 100 %. Darken that print by one stop, and both fall to 50 %: you get a gray stain, not a cloud. Yet the film did record it. Give one more stop of light to a paper, and the same two tones print at 68 % and 91 %.

## What the new version changes

So, what do we do about it ? Let's follow the picture through the module: the film, the frame, the print, then your hands. Slides and digital photos come last.

### The controls are sorted by film, frame and print

The controls are now sorted by what they describe, so you know which ones to set once, and which ones to set on every frame:

- **What belongs to the film**: the color of its base, and the contrast of each of its three layers, which is now called by its name. This comes from the emulsion, its development and your scanning light. It is the same for the whole roll.
- **What belongs to the frame**: how it was exposed, and the color of the light that day.
- **What belongs to the print**: the paper, the exposure, the black, the grade. This is where you make decisions.

These are the first three tabs of the module: _film properties_, _corrections_ and _print properties_, in that order. _D max_ is in none of them: the new version does not use it at all.

### Matching the contrast of the three layers

The contrast of each layer, which used to hide behind _highlights white balance_, is now measured on two areas in the picture. A contrast is a slope, and it takes two points to measure one. The two areas must have the same hue, the same saturation and the same light source, but one must be darker than the other: for example a plain wall lit by a single lamp, picked close to the lamp, then far from it. The safest is to pick them in a picture of a gray chart: a _darker neutral_ and a _lighter neutral_. In each channel, their color and that of the light shift both areas by the same density, so they cancel out: what still separates these areas is the contrast of the layer, and nothing else. The module then raises the two softer layers to the contrast of the hardest one, and **the three curves become parallel**. This is the whole point: Kodak wants the curves of a color film to be "as similar to each other as possible", because it means that the three layers respond to light equally[^h740].

Here is the film of **5)** with its contrasts matched, this time in a warmer light:

{{< plotly title="**7)** The same imaginary film in the new version, with its base removed and its contrasts matched on two grays. Both grays are in the same light, but it does not have to be the one the film was made for: here, it is warmer, which sets the curves apart without changing their slope. On their straight part, they are parallel, with the same density between the two grays in each of them. The band in the background, made as before, shows that a cast remains." class="narrow-width" src="matched-curves.json" >}}

### One black point per channel

The new version replaces the bias and the shadows color cast with a general _black point_, and one more for each channel: red, green and blue. All four are densities counted from the film base: whatever has this density on the film prints as black. The general one does not add up with the others: it is the level of the three, their mean. Move it, and the three follow. A color cast is now simply a difference between the three. The sliders read in densities or, if you come from a lab, in printer points.

Parallel curves still have to lie on top of each other, and this depends on the light. A film is made for one light, daylight or tungsten. In that light, once the film base is removed and the contrasts are matched, the picture "will have a neutral color balance"[^kennel93]. Any other light leaves the contrasts alone, but it slides the curves sideways: to the left for a layer that gets more light, to the right for a layer that gets less. In **7)**, the light is warmer, so the red goes to the left and the blue to the right.

The _white balance_ brings them back together. You show it a neutral point of the scene, and it changes the black point of each channel until that point prints neutral. This subtracts a density from the whole layer, so **it moves the curves up or down**, not sideways. On the straight part, both moves give the same result. In the toe they don't, and the deep shadows can keep a slight cast when the light was far from the one the film was made for.

Here is the same film after the white balance:

{{< plotly title="**8)** The film of **7)** after the white balance, set on a neutral point of the scene, here the gray card. The three curves have the same density there, and they match on their whole straight part. The black point, here the black card, is at the mean level of the three. The band in the background, made as before, is now gray wherever the layers match." class="narrow-width" src="white-balance.json" >}}

The pickers no longer step on each other's toes. _White balance_ sets the color of the black points and keeps their level. _Black point_ sets their level and keeps their color. Use them in whichever order you like, the result is the same.

{{< figure src="black-points.svg" class="narrow-width" >}}<strong>9)</strong> The black points of an imaginary film, in densities above the film base, and the print they give, from the black card to the white card. Both ways lead to the same values. If you start with the white balance, green and blue first go below the film base, hence their negative values in <strong>b)</strong>: the black point then brings them back above it.{{< /figure >}}

### The Dmin and Dmax are not the black and white points of the picture, and they are not neutral

Why not simply take the film base as the black ? After all, its density is the lowest of the negative, the Dmin, so it prints darker than anything else.

Because the film base is where the film received _no light at all_, and there is hardly such a place in a photograph. A black coat still reflects some light, and that light leaves a density. Kodak makes the difference too, between a "typical scene black" and an "absolute black"[^lad].

How far apart they are depends on the exposure. In Cineon's figures, a 2 % black card sits 0.17 D above the base when the negative is normally exposed, and 0.53 D when it is overexposed by two stops[^kennel93]. Print that second negative with the film base as black, and its blacks come out gray.

So these are two settings: the zero of the densities, and the black of the picture.

The two can meet, when the shadows were so underexposed that the film recorded nothing there. And some pictures have no black at all. In that case, don't use the picker on the darkest gray you find, it would turn it into a black. Set the level by eye, with the _black point_ slider.

It is the same at the other end: the Dmax of the film is not the white point of the picture either. Kodak says of black and white films that "in normal use the film never gets exposed enough" to reach it[^h740]. The white of a picture comes well before that. In Cineon's figures, a white card sits 1.18 D above the base, and a negative can still record about ten times more light beyond it, for reflections, lamps and overexposed frames[^kennel93]. Print the Dmax as white, and that white card comes out gray.

Here is a film whose white balance was set, by mistake, on its two ends, the Dmin and the Dmax:

{{< plotly title="**10)** An imaginary film, exposed normally, in a light warmer than the one it was made for. Balanced on the Dmin and the Dmax, its three layers match at both ends. But all along the picture, in bold, they are apart: it has a cast." class="narrow-width" src="film-ends-dmin.json" >}}

Here it is with the _white balance_ set on a neutral point of the picture:

{{< plotly title="**11)** The same film, with its white balance set on a gray of the picture: in color its three layers, in black their average, which follows Cineon's densities. The picture, in bold, goes from its black point, here the black card, to its white point, here the white card. In the toe and in the shoulder, the three layers drift apart, so the Dmin and the Dmax are not neutral." class="narrow-width" src="film-ends.json" >}}

That is one more reason not to use them: balancing the colors on the Dmin or on the Dmax does not guarantee that the picture will be neutral.

So you decide which density prints as white with the _print exposure adjustment_, or you show a highlight with detail to the wand, as we will see below. Whatever is denser melts into the white of the paper.

### Choosing a paper

This is Kodak's second answer. In _print properties_, a color negative now has a _paper profile_, which says how the print is made:

- _Full paper profile_, the default: the image goes through the characteristic curve of the paper, then through its three dyes,
- _Paper primaries only_: only the primaries of the paper, which its three dyes make, are applied to the image that comes out of the film. The curve of the paper is left out, so you keep the contrast of the film, and the _paper grade_ is yours to set. Neutral grays do not move, only the colors do,
- _None_: the old print, exposure and power, in the primaries of the working color space.

And then there is the paper itself. You choose it in _paper_ for a color negative, and in _print on_ for a black and white negative or a slide:

{{< table class="full-width w-100" >}}
| Papers for color negatives |
| -------------------------- |
| Fujicolor Crystal Archive |
| Kodak Ektacolor Edge |
| Kodak Endura Premier |
| Kodak Portra Endura |
| Kodak Supra Endura |
| Kodak Ultra Endura |
| Generic paper |
{{< /table >}}

{{< table class="full-width w-100" >}}
| Print films for color negatives |
| ------------------------------- |
| Kodak Vision 2383 |
| Kodak Vision Premier 2393 |
{{< /table >}}

{{< table class="full-width w-100" >}}
| Papers for black and white negatives |
| ------------------------------------ |
| Ilford Multigrade FB Classic |
| Ilford Multigrade RC Deluxe |
{{< /table >}}

{{< table class="full-width w-100" >}}
| Papers for slides |
| ----------------- |
| Cibachrome |
| Cibachrome, soft toe and shoulder |
{{< /table >}}

What does it change ? The curve has a real toe and a real shoulder, so highlights melt into the paper white instead of hitting a ceiling, and the shadows pack toward the black of the paper, which you can keep as it is or take down to the black of your screen. The dyes bring the colors back to those a paper can make, less saturated than RGB primaries, and not evenly so across hues. A good part of what we call the "look" of a print lives there.

If the contrast you want brings too much color with it, the new _paper saturation_ slider separates the two.

The _generic paper_ is the only one that never existed. It has the average curve of the six other color negative papers and the hues of their dyes, cleaned of as much of their unwanted absorption as the Rec. 2020 color space allows. Use it when you want the tones of a paper with more vivid colors.

<mark style="background-color: #ff00ff; color: #000">[image 2 à fournir : la même photo en trois variantes côte à côte, <em>None</em>, <em>Kodak Endura Premier</em> et <em>Generic paper</em>. Mêmes points noirs pour les trois, baguette utilisée sur chacune]</mark>

#### Multigrade, for black and white

By default, a black and white negative is printed without a paper, as before. With a Multigrade paper, the _paper grade_ slider becomes the filter, from 00 to 5, and the curves are fitted to the ones Ilford publishes for each filter.

A Multigrade paper is three emulsions that react alike to blue light and differently to green. The filter changes the mix of the two, and that's how one box of paper gives you every contrast. The module models exactly that, which is why half filters work too, as they do on a color head.

The module holds the white in place: changing the filter turns the contrast around it, so you can compare filters without setting the exposure again.

{{< plotly title="**12)** Multigrade RC Deluxe through each of its filters, as the module prints it. The colors go from yellow to magenta, like those of the filters. All the curves meet at the white. From there, the lower the filter, the more slowly the print darkens: through filter 00, the paper takes a range of film densities almost three times as wide as through filter 5. The dashed line is the module's own _000_ filter." class="narrow-width" src="multigrade-curves.json" >}}

You will find a _000_ filter at the soft end. It is not one of Ilford's. It extends the model below filter 00 for negatives that are too contrasty for any real filter, and it comes at a price: past a point, the paper's emulsions separate and the dark grays print flat. Take it as a last resort.

<mark style="background-color: #ff00ff; color: #000">[image 3 à fournir : un négatif noir et blanc tiré sur <em>Multigrade FB Classic</em> avec les filtres 0, 2 et 4]</mark>

#### The wand

You don't have to set all this by hand. _Auto tune print_, right below the paper, asks for one thing: a highlight with detail. A white shirt, a cloud, a wall in the sun. It then sets the black, the exposure and the grade, in that order, so that this highlight prints at 90 % and the midtones at 18 %. The distance between the two on the film, 0.43 D, is the one between Cineon's white and gray cards.

Here they are on the curve of a film:

{{< plotly title="**13)** An imaginary film of ordinary contrast, exposed normally, with its contrasts matched and its white balance done. You pick a detailed highlight, and the midtones follow. A lamp or a reflection is denser than that highlight, so it prints even brighter, up to the white of the paper, and loses its detail there." class="narrow-width" src="wand-curve.json" >}}

The wand always keeps this distance, but it takes the position from your highlight, because a negative that was not exposed normally needs its own printing light.

If you'd rather set the sliders yourself, follow the same order. The black depends on neither the exposure nor the grade, and the grade turns around the highlight that the exposure has set, so you don't have to chase one slider with the other.

{{< warning >}}
Never give the wand a lamp, a reflection on chrome or a speck of dust. It will take it for your highlight, as you asked, and print everything else in the dark.
{{< /warning >}}

### Dodging and burning

The fourth tab, _dodge and burn_, gives back the most physical part of printing. Draw a shape, give it a strength in EV, and this area of the paper gets more light or less of it. A positive strength burns, a negative one dodges. Burning darkens the print of a negative and lightens that of a slide, as under an enlarger.

Unlike [a mask on the _exposure_ module](#what-was-missing), this tab works on the light that falls on the paper. A 1 EV burn is exactly the print exposure lowered by 1 EV, only there.

Each shape can also have:

- **a color filter**, in yellow, magenta and cyan as on an enlarger's color head, or as a hue and a density. This is how you clean up a blue shadow or warm up a sky without touching the rest,
- **a grade of its own**, with _split grade_. Burn a sky through a soft grade to bring back its light tones, or a shadow through a hard one to seat it without graying the whites around it.

Shapes add their light where they overlap and along their feathered edges, as two hands do above the easel. They sit in a list where you can hide, duplicate or delete each of them.

<mark style="background-color: #ff00ff; color: #000">[image 4 à fournir : avant / après d'un ciel assombri (<em>burn</em>), avec l'onglet <em>dodge and burn</em> visible et la forme dessinée sur l'image]</mark>

### Slides, too

Set the _film stock_ to _Color slide (no inversion)_ and the module shows the light through the film instead of printing it. The controls are renamed accordingly: the film base becomes the _bare light_, to be picked where the light reaches the camera through nothing at all, and the grade becomes a _contrast_.

#### Scanning with RGB lights

Many of us now scan with narrow red, green and blue LEDs. On a slide, this has a catch. Your eye sees the dyes of the film over the whole spectrum, while each LED looks at them through a keyhole. The magenta dye, for instance, also absorbs some red, which a deep red LED does not see. The colors come out wrong, and no white balance can fix it, because the error is not the same for all colors.

So the module now asks which _light source_ you use (Scanlight, CineStill CS-LITE+, Cute New Design) and which _film_ is under it (Provia 100F, Velvia 100, Ektachrome E100, Kodachrome 64), and puts back what the LEDs missed.

I checked it on an IT8 target on Velvia 100: the average color error (CIEDE2000) falls from 7.0 to 2.4, where 1 is about the smallest you can see. Our guide on digitizing film gives [the details](../../workflows/film-digitization/index.md#slides-white-light-or-rgb-with-the-right-film).

Under white light, leave _light source_ on _White light_: the input profile of your camera already does this work. And if your RGB light is not in the list, take the one whose green is closest to yours.

<mark style="background-color: #ff00ff; color: #000">[image 5 à fournir : la mire IT8 scannée sous la lumière RGB, sans film choisi puis avec <em>Velvia 100</em>]</mark>

#### Printing on Cibachrome

Cibachrome, later renamed Ilfochrome Classic, is labelled _approximate_, and it is. Ilford's data sheets give the dyes as clean curves, but reduce the tone curve to three numbers: a density range, a slope and an exposure range. There is more than one way to draw a curve through those, which is why there are two entries, one of them with a softer toe and shoulder. The paper also had a masking layer that cleaned up its colors, whose strength we fitted on the same IT8 target. A Cibachrome starts with 15 % of _saturation_: this is a choice, not a measurement, since we have no real print of a target to compare with. At 0 %, you get the curve, the masking layer and the dyes alone.

<div style="max-width: var(--reading-width, 36rem)">
<div class="mx-auto" style="max-width: 576px">

{{< compare before="it8-rec2020.jpg" after="it8-cibachrome.jpg" >}}
The IT8 target, scanned under RGB light. First with neither a _film_ nor a paper, so with the primaries of Rec. 2020 (_before_), then with its _light source_ and its _film_ set, and printed on _Cibachrome, soft toe and shoulder_ (_after_). The exposure and the contrast are the same. The dyes of the paper turn the magentas from pink to violet, take the orange tint off the yellows and calm down the reds. Its curve plays its part too: it makes the light tones lighter. The first picture is not what you would see on a light table: for that, the _film_ has to be set as well.
{{< /compare >}}

</div>
</div>

### Printing a digital photo

Since we have a paper, why keep it for film ? With _Digital image (virtual negative)_ as the _film stock_, _Negadoctor_ turns a digital photo into the color negative it could have made, correctly exposed, then prints it as any other. The preset _digital image on a color paper_ sets it all up on Kodak Endura Premier, with the mid gray where it was.

Mind that it is a paper simulation, not a film simulation. The virtual negative has no grain, no color of its own and no brand. What you get is the curve of the paper and its dyes, and that does shift hues: on a set of test colors, by 9° on average, with blues moving toward cyan and oranges toward yellow.

## In practice

The whole path, from the scan to the print, is in our guide on digitizing film: [your film from start to finish](../../workflows/film-digitization/index.md#in-practice-your-film-from-start-to-finish). Take care of the scan first, because the module can only print what the scan has recorded.

## Your old edits don't move

Pictures already edited with _Negadoctor_ keep the old version, with its old controls, and render as before. New ones start with v2. You can switch with the _version_ list at the top of the module. Going from v1 to v2 converts the black points, but not the contrast: if your _D max_ was away from its default of 2.046, the print will get harder or softer. This is a good time to give it a paper and use the wand.

## What it does not claim

I'd rather say it here than have you find out:

- The papers are modelled from published data, not from sheets we exposed and measured. The dyes are reduced to a matrix, whose average error is around 1 CIEDE2000 against a full spectral computation for most papers, and about 3 for Ultra Endura.
- The densities are read by your camera or scanner. [They are not those of a lab](#your-camera-measures-densities-too), and on a color negative, how well the three layers are separated depends on your light.
- Split grade on color papers assumes a soft and a hard emulsion that those papers do not have. It is a tool, not a simulation. On Multigrade, it uses the paper's own.
- The corrections for the CineStill and Cute New Design lights are computed from the peaks of their LEDs. Only the Scanlight has been checked on a real target so far. If you own one of the others and an IT8 slide, your measurements are welcome.

## Thanks

Thank you to Aurélien Pierre, who wrote the first version of _Negadoctor_, on which the new one is built.

The paper curves and most of the dye data come from [spektrafilm](https://github.com/andreavolpato/spektrafilm), by Andrea Volpato, and from [NegPy](https://github.com/marcinz606/NegPy). Both do beautiful work on simulating film and paper, and both share their data under free licenses, without which there would be no papers in this module. If you are curious about how the numbers were obtained, the scripts that derive them are in the `tools/` folder of Ansel's source code.

{{< note >}}
<!-- TODO before publishing: replace with the first build that ships it. -->
The new _Negadoctor_ is available for Ansel build versions > TODO.
{{< /note >}}

[^pixls]: Pierre, Aurélien. Re: inverting photos of color negatives with darktable. _pixls.us_ forum, 28 February 2020. [URL](https://discuss.pixls.us/t/inverting-photos-of-color-negatives-with-darktable/9140/42)

[^patterson]: Patterson, Richard. _Understanding Cineon_. First draft, Illusion Arts, October 2001. [Archived copy](https://web.archive.org/web/20160919050553/http://www.digital-intermediate.co.uk/film/pdf/Cineon.pdf). The slopes quoted are "best fit for contrast" values, 0.474, 0.592 and 0.627. Status A is explained on pages 17 and 18.

[^kennel93]: Kennel, Glenn, and Snider, David. Gray-Scale Transformations of Digital Film Data for Display, Conversion, and Film Recording. _SMPTE Journal_, vol. 102, no. 12, December 1993, p. 1109-1119. [doi:10.5594/J01652](https://doi.org/10.5594/J01652). The scanner and the recorder are described in: Kennel, Glenn. Digital Film Scanning and Recording: The Technology and Practice. _SMPTE Journal_, vol. 103, no. 3, March 1994. [doi:10.5594/J03691](https://doi.org/10.5594/J03691). Kodak still gave the 0.002 D per code value in 2011, in its publication [H-387](https://web.archive.org/web/20240117202706/https://www.kodak.com/content/products-brochures/Film/Users-Guide-and-Digital-Recorder-Calibration-and-Aims-H-387.pdf).

[^gamma]: A typical negative has a gamma of 0.6: when the light is multiplied by 10, its density rises by 0.6 D. One stop only multiplies it by 2, which is 0.3 on the logarithmic scale: the density then rises by 0.6 × 0.3, or 0.18 D.

[^iso53]: American National Standards Institute. _Photography - Density Measurements - Part 3: Spectral Conditions_, ANSI/ISO 5-3-1995, ANSI/NAPM IT2.18-1996, tables 3 and 4. [URL](https://law.resource.org/pub/us/cfr/ibr/001/aimm.it2.18.1996.pdf). The current edition is [ISO 5-3:2009](https://www.iso.org/standard/52915.html).

[^h387]: Eastman Kodak Company. _KODAK Digital LAD Test Image_, publication H-387, 2011, p. 4 and table VII. [Archived copy](https://web.archive.org/web/20240117202706/https://www.kodak.com/content/products-brochures/Film/Users-Guide-and-Digital-Recorder-Calibration-and-Aims-H-387.pdf).

[^lad]: Eastman Kodak Company. _LAD for KODAK Color Negative Film_, publication H-61A, 1992. [URL](https://www.kodak.com/content/products-brochures/Film/LAD-for-KODAK-Color-Negative-Film-H-61a.pdf)

[^h740]: Eastman Kodak Company. _Basic Photographic Sensitometry Workbook_, publication H-740, 2006, p. 8 and 14. [URL](https://www.kodak.com/content/products-brochures/Film/Basic-Photographic-Sensitometry-Workbook.pdf)

[^mcgaugh]: McGaugh, Ken. Re: Cineon -> half conversion? _openexr-devel_ mailing list, 2 March 2005. [URL](https://lists.gnu.org/archive/html/openexr-devel/2005-03/msg00009.html)

[^olddoc]: Ansel user documentation, _Negadoctor_, sections _Film properties_ and _Corrections_, version of September 2026. [URL](https://github.com/aurelienpierreeng/ansel-doc/blob/f62f36c318437c6cd19ac8577be52023b37f79a4/content/views/darkroom/modules/negadoctor.md)

[^calc]: This is a calculation on neutral tones, not a measurement on an image. The densities are Cineon's (0.17, 0.75 and 1.18 D, and 0.43 D for the 5 % gray, from the slope of 0.6). The old version is computed from its formula with a _D max_ of 2.046 and a _paper black_ of 7.55 %. The default curve includes the default bias and gloss; the adjusted one has no bias and no gloss, an exposure of 1.216 and a grade of 7.07. _Filmic_ is computed with the code of Ansel. Its levels are those that _auto tune levels_ finds on this print, a white at +2.44 EV and a black at -13.56 EV from middle gray. Its _target black luminance_ is 0.40 %, the deepest black of Endura Premier, and the rest is left at the defaults. With all its default settings for a raw file, it would print the white card at 76 % and the black card at 0.015 %. The paper is the curve _Negadoctor_ uses for Endura Premier, without the paper black correction. One EV of light is worth 0.18 D on the film. In **4)**, one channel is made 0.05 D denser on the film, and the curves show by how much that channel changes in the print. _Filmic_ mixes the channels, so its curve is the average of the three layers, which differ by about 0.1 EV at most.

[^dmax]: This is a calculation too, on the same cards, with the default print settings of the old version. _D max_ and the _scan exposure bias_ are set the way their pickers do it, on the densest and on the least dense spot of the frame. The lamp is at 1.72 D above the film base.

[^burn]: Another calculation. The old version is adjusted as in **3)**, and the paper is the same Endura Premier. To print a gray, Patterson's slopes require a gain of 1.32 on the red layer and of 1.06 on the green one. With a _paper gloss_ of 75 %, the two tones of the cloud print at 98 and nearly 100 %, and darkening them gives the same flat gray.

[^bt2020]: ITU-R Recommendation BT.2020, _Parameter values for ultra-high definition television systems for production and international programme exchange_. [URL](https://www.itu.int/rec/R-REC-BT.2020)

[^hanson]: Hanson, W. T. Color Correction with Colored Couplers. _Journal of the Optical Society of America_, vol. 40, no. 3, 1950, p. 166. [doi:10.1364/JOSA.40.000166](https://doi.org/10.1364/JOSA.40.000166)

[^gamut]: This is a calculation, not a measurement on a print. The spectral densities of the dyes come from Kodak's data sheet for Endura Premier (publication E-4070), as read by NegPy. They go up to a _D max_ of 2.4 D, under a D50 light, and the result is adapted to the white of Rec. 2020. The color of the paper base is left out, and so are the reflections on its surface, which would pull the outline a little toward white. The light tones are those with a lightness _L*_ of 65 or more.

[^stouffer]: Stouffer Industries, _Transmission Step Wedges_. [URL](https://www.stouffer.net/TransPage.htm). Ours goes from 0.07 to 2.98 D, according to the manufacturer's measurements.

[^photrio]: The Stouffer step wedge I received today (January 23, 2023). _Photrio_ forum. [URL](https://www.photrio.com/forum/threads/the-stouffer-step-wedge-i-received-today-january-23-2023.196814/). A post there sees the same thing with a red light at 660 nm, very close to that of our LEDs: "Why would a red light produce a higher slope on a Stouffer wedge?" The theory put forward is that the spacing of the grains causes interference. The cause is not established: the silver may absorb red a little more, or scatter it differently.
