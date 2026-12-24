---
title: "Digitizing film : good practices, and the reasons behind them"
date: 2026-12-24
draft: true
toc: true
authors:
    - Guillaume Stutin
tags:
    - film
    - negative
    - scan
    - color science
---

There is plenty of advice around on how to scan film with a camera. Most of it tells you what to do. Little of it tells you why, or how much it matters, so you can't tell what is worth an afternoon of work from what is worth nothing.

While rebuilding [_negadoctor_](../../news/negadoctor-v2/index.md), we had to know how far a scan could be trusted. So we scanned things whose values are known: a step wedge measured by a lab, and an IT8 color target. This page gathers what these tests taught us, what the literature says, and what remains to be checked.

It is about scanning with a digital camera, for color negatives, slides and black and white. If you want the finest possible grain from black and white film, read [Alain Oguse's work on point light scanning](../film-scan/index.md), which goes much further on that subject.

<!-- FIGURE: the scanning setup, seen from the side: light, film holder, black mask around the film, lens, camera. -->

## In short

{{< table >}}
| Do | Because | What it is worth |
| -- | ------- | ---------------- |
| Mask everything around the image | Stray light lightens the densest parts of the film | Up to 0.28 D, measured |
| Use a lens with a modern anti-reflective coating | Bare glass sends light back and forth inside the lens | 4 to 10 % reflected at each bare surface, 0.1 to 0.2 % with a good coating, according to Zeiss |
| Set the black level of the _exposure_ module to 0 | It subtracts a constant that weighs most on the densest parts | Up to 0.12 D, measured |
| Light the film evenly | Any falloff is read as density | Up to 0.05 D, measured |
| Under RGB light, correct the mix of the LEDs, or shoot them one by one | Your sensor does not separate them | Average color error on a slide from 6.9 down to 2.6 or 2.4, measured |
| Scan slides under white light, or tell the software which film it is | RGB light does not see the dyes as your eye does | Average color error from 7.0 to 2.4, measured |
| Scan slides under narrow red, green and blue if they have faded, or to archive their densities | Each channel then reads mostly one dye, whose density you can correct, or keep | Well documented, not tested by us |
| Scan color negatives under narrow red, green and blue | It is closer to what the paper sees, and the densities are worth keeping | Well argued, not measured by us |
| Under RGB light, level the three raw channels on the film base of a negative | The orange base starves the blue channel | Up to 2.7 stops of blue, computed |
| Scan black and white under the green LED alone, if you have an RGB light | One color means no chromatic aberration, and green has the most photosites | Known from optics, not measured by us |
| Expose as much as you can without clipping | Less noise in the dense parts | Known from sensor physics |
| Shoot the film base of each negative roll, at the center of the frame | It is the zero of all densities, and the center is where vignetting is the smallest | You can't invert properly without it |
| Keep the same settings for the whole roll | One calibration serves all the frames | Your time |
{{< /table >}}

If you do only two things, mask the film and reset the black level. They cost a piece of black card and a slider.

## What a scan has to deliver

A film records the scene as **densities**. The density is the logarithm of how much light the film stops: 0.3 D halves the light, 1 D divides it by 10, 2 D by 100. On a negative, the densest parts are the highlights of the scene. On a slide, they are the shadows.

To invert a negative, you compare each pixel to the unexposed film, the _film base_:

```
density above the base = log10(film base / pixel)
```

This is how Kodak's Cineon system worked in the 1990's, with a scanner conceived as a densitometer[^patterson], and this is how _negadoctor_ works today. It has two consequences:

- **What multiplies everything cancels out.** The exposure of the scan, the power of the light, the aperture: they are in both the base and the pixel. We pushed a scan by 1 EV, picked the film base again, and got the same picture.
- **What adds up does not.** Stray light, a wrong black level, the light of one LED leaking into another channel: these are added to the pixel, and they weigh more as the film gets denser. At 1 D above the base, a leak of 0.1 % of the light goes unnoticed. At 3 D, it is as strong as the image.

Nearly everything below comes down to this: **hunt down what adds up**.

## Fight stray light first

Light reaches your sensor in two ways: through the lens as intended, or after bouncing around between the glass elements, the walls of the camera and the shiny parts of your setup. The second kind is called _veiling glare_. It comes from the brightest parts of the frame, spreads everywhere, and limits the range of tones a camera can record, whatever its sensor[^talvala].

A film holder is a worst case for this: a dense picture surrounded by a bare light. With an orange negative, it gets worse still. The base of a color negative stops a lot of blue, 0.95 D on the Eastman film documented by Patterson[^patterson]. So in the blue channel, the bare light around your negative is about 9 times brighter than the lightest thing in it.

We measured what it costs on a Stouffer T2115[^stouffer], a strip of 21 grays whose densities had been measured by a lab, scanned with a Nikon Z6. First with its clear edges and numbers visible, then with a mask around the steps:

{{< table >}}
| Density above the first step | Error without a mask |
| ---------------------------- | -------------------- |
| 2.31 D | -0.03 D |
| 2.61 D | -0.10 D |
| 2.91 D | -0.28 D |
{{< /table >}}

At the densest step, the stray light amounted to about 0.1 % of the light of the clearest one. That is tiny, and yet it was almost as much as the image itself. With the mask, it fell to 0.005 %, and the green and blue channels read the lab's densities within about 2 %, up to 2.9 D above the first step.

What's funny is that we had first blamed the printed masks around the film, without measuring. In fact, more than half of the light in the frame came from the clear numbers and edges of the wedge itself, right next to the dense steps. **The light that hurts most is the closest.**

In practice:

- cover everything that is not film with something black and matt: the light panel around the holder, the perforations, the neighbouring frames,
- mask the unexposed film around the picture as well, since the film base gets [a shot of its own](#shoot-the-film-base-at-the-center-of-the-frame),
- scan in a dark room, with a lens hood, and turn off the lamp behind you. The guidelines of the American federal agencies (FADGI), written for libraries and archives, say the same thing[^fadgi],
- use a lens with a modern anti-reflective coating, for the reasons below,
- check your lens for haze by shining a small lamp through it.

The coating matters because each glass surface in contact with air sends back part of the light, some of which ends up on the sensor, where it should not be. According to Zeiss, bare glass reflects 4 to 10 % of the light, depending on its type. A single coating layer brings that down to about 1 %, and seven layers or more to 0.1 or 0.2 % over most of the visible spectrum[^zeiss]. A single layer also works less well in the blue and the red than in the green, and blue is where an orange negative is the darkest. So think twice before scanning with an old enlarger or macro lens: it may be very sharp, and yet uncoated, or coated with a single layer. Look for "multicoated" in its specifications.

This does not replace the mask. The sensor itself reflects about 5 % of the light it gets[^zeiss], and no lens coating can stop light from bouncing on a shiny film holder. We have not compared a coated and an uncoated lens on our step wedge, so I can't tell you how many hundredths of density you would gain.

On a negative, forgetting all this grays your clouds and wedding dresses. On a slide, it grays the blacks: on our IT8 target, the densest gray, at 3.3 D, still read only 2.7 to 2.8 D. There is no perfect mask when the bright patches are inside the picture.

<!-- FIGURE: the step wedge, unmasked and masked, with the curve of read density against lab density for both. -->

## Choose the light for the film

### Color negatives: narrow red, green and blue

A color negative is not made to be looked at. It is made to be printed on a paper which is sensitive to three rather narrow bands of the spectrum, and blind to what lies between them. Kodak took this at its word: the light and filters of the Cineon scanner were designed so that it would see the negative as the print film does[^kennel93]. The motion picture industry later made this a standard, the _Academy Printing Density_, defined by the lamp of a printer and the sensitivity of print films[^apd].

Your camera is made for something else: seeing colors as you do. Its red, green and blue filters overlap widely. Under white light, it records plenty of yellow and orange light that the paper would have ignored, and which goes through the film without telling much about any of its three dyes. The layers get mixed. Jack Whittaker, who designs the open source _Scanlight_, explains this in detail, with sample scans[^scanlight].

Three narrow LEDs give the camera nothing to see between the bands. This does not make your camera a Cineon scanner, but it goes in the right direction. It also makes a better [archive of the densities](#archive-the-densities) of your negatives.

{{< note >}}
We have not compared white and RGB light on a color negative with known values, so I can't give you a figure here, unlike for slides. The FADGI guidelines, for their part, ask for a light with a color rendering index above 90, which narrow LEDs can't reach: that index tells how well a light shows colors to the eye, and nobody looks at a negative that way.
{{< /note >}}

The lights we know something about:

{{< table >}}
| Light | Red / green / blue peaks | Where the figures come from |
| ----- | ------------------------ | ------ |
| Scanlight, v4 and big | 665 / 525 / 455 nm | Its maker |
| CineStill CS-LITE+ | 626 / 538 / 460 nm | Read on a spectrometer plot published by a user |
| Cute New Design RGB Pro and Light Air | 650 / 540 / 450 nm | Its maker |
{{< /table >}}

### Under RGB light, level the three channels on the film base

With a color negative under RGB light, there is one more thing to set: the power of each LED, so that the **unexposed film gives the same level in the red, green and blue channels of the raw file**, just below clipping. Do it on the film base, not on the bare light. Kodak did exactly that: "the scanner light source is balanced on film Dmin"[^kennel93], Dmin being the density of the unexposed film.

The orange base is the reason. On the Eastman film documented by Patterson, it stops 0.13 D of red, 0.55 D of green and 0.95 D of blue[^patterson]. If your LEDs are leveled on the bare light, then once the film is in place, blue reaches the sensor 6.6 times weaker than red. That is 2.7 stops of underexposure, in a picture that looks well exposed because the red channel is. Leveling on the film base brings you:

- **Less noise in the blue, and in the green.** Each channel gets as much light as the sensor can take. Without it, the blue would have about 2.6 times more noise in relation to the signal, if we count only the noise of light itself. The inversion then amplifies this noise, mostly in the highlights of the scene, where the negative is the densest.
- **More room before the errors that add up.** A black level slightly off is the same number of raw units in every channel, so it weighs 6.6 times more on a blue channel 6.6 times weaker. As it does not hit the three channels equally, you get a color cast in the dense parts, not just a loss of contrast.
- **A smaller worst leak between the LEDs**, if you light all three at once. On our camera, the blue photosites see 31 % of the green LED. With LEDs leveled on the bare light, the base would let 2.5 times more green than blue through, and that leak would reach 79 % of the blue signal. Leveled on the base, it stays at 31 %. The price is that more blue leaks into the green, 26 % instead of 10 %.
- **One exposure that suits the three channels.** None clips while another one is starving, and as nothing on the film is clearer than its base, nothing on the film can clip.

These figures are computed from the base of that Eastman film and the leaks of our Z6, not measured on a scan. Yours will differ, but in the same direction.

What it does not bring is better colors by itself. _negadoctor_ divides each channel by the film base anyway, so the difference of level between them cancels out. The noise and the leaks do not.

In practice:

1. Frame a piece of unexposed film, from the same roll, with everything else masked.
2. Shoot it in raw, and read the average of each channel in a software that shows the raw values, such as RawDigger. The histogram of your camera won't do: it comes from the JPEG, after the white balance.
3. Raise the power of the weakest LED, usually the blue. If it is already at its maximum, lower the two others and expose longer.
4. Start again until the three channels are close to each other, just below clipping. A few percent of difference do no harm, since the inversion takes care of them.
5. Write down the settings, and keep them for the whole roll.

If the LEDs can be lit one by one but their power can't be set, take [three shots](#one-shot-or-three-under-rgb-light) and give each its own **exposure time**, with the same aperture and ISO. Ansel takes the exposure times into account when it merges the shots, so the blue goes back to its real level, but with the light it gathered.

Slides have no orange mask: level the LEDs on the bare light. An ordinary black and white film needs [the green LED only](#black-and-white-green-light-if-you-can). For chromogenic films and stained negatives, whose base is often tinted, level the three on the base, as for a color negative.

### Slides: white light, or RGB with the right film

A slide is made to be looked at, so it has to be seen as your eye sees it, over the whole spectrum. A good white light and a camera profile do that. FADGI recommends to build the profile from the IT8 target closest to your film, and warns that a target on Ektachrome won't do for Kodachrome, whose dyes are different[^fadgi].

Under narrow LEDs, a slide comes out with wrong colors, and no white balance will fix them. But the error is predictable, once you know the dyes of the film and the color of the LEDs. This is what the _light source_ and _film_ settings of _negadoctor_ do. We tested them on an IT8 target on Velvia 100, 264 color patches, scanned one LED at a time. The errors are in CIEDE2000, where 1 is about the smallest difference you can see:

{{< table >}}
| Correction | Average error | 95 % of patches below |
| ---------- | ------- | --------------------- |
| None | 7.0 | 13.3 |
| Velvia 100 | 2.4 | 5.2 |
| Provia 100F, the wrong film on purpose | 2.8 | 5.9 |
| Best possible matrix, fitted on the target itself | 2.1 | 4.8 |
{{< /table >}}

Even the wrong film is much better than none.

#### What RGB light lets you do: edit the densities

A scan under narrow LEDs also has an advantage of its own: it lets you edit the picture **in the densities of the film**, close to its dyes, and not only in its colors.

A slide is three layers of dye: cyan stops red, magenta stops green, yellow stops blue. In light of a single wavelength, the density of a dye is proportional to the amount of it (this is the Beer-Lambert law). Narrow LEDs come near that, so the red channel tells mostly how much cyan there is, the green how much magenta, and the blue how much yellow. With wide filters, the law no longer holds, and the channels mix the dyes. Rudolf Gschwind, who worked on the digital restoration of faded films, showed that up to half of the density read by the red channel of an ordinary color camera can come from the magenta dye[^gschwind].

You can always take the logarithm of a scan made under white light and call it a density. But you would then be moving a mix of dyes, not a dye.

In _negadoctor_, with the film stock set to _Color slide_, this gives you, for each layer:

- its **white point**, which adds or removes the same density everywhere, like a color filter laid on the slide. It takes off a cast or a yellowed base,
- its **layer contrast**, which multiplies its densities, as if the layer held more or less dye. This is what a cast that changes between the highlights and the shadows needs, where a white balance fails.

These settings act on what the LEDs have read, before the _film_ correction turns it into the colors your eye would see.

The best use of this is **faded slides**. Dyes fade at different speeds, usually in proportion to their density: the picture loses contrast in one layer more than in the others, and often turns pink[^chatterjee]. Gschwind's model of fading is precisely a multiplication and an offset of the densities, plus some exchange between the layers, and he asks for a scan in narrow bands, at 450, 550 and 650 nm, to undo it[^gschwind]. More recent work goes further by using the measured spectra of the dyes[^chatterjee].

Mind the limits, though. Even under narrow LEDs, each dye absorbs a little in the bands of the two others, and these settings do not separate that. A dye that is completely gone can't be brought back, because there is nothing left to multiply. And we have not tested this on a faded slide yet.

#### So, which one ?

If you want your slides as they look on a light table, with the least effort, use a white light. Use an RGB light, preferably in [three shots](#one-shot-or-three-under-rgb-light), and tell the software which film is under it:

- if they have faded, or if you want to work on their dyes,
- if you want to [archive their densities](#archive-the-densities), and not only their colors.

### Archive the densities

This goes for **color negatives as well as slides**. A scan under white light keeps what the film looks like, through the filters of one camera. A scan under narrow LEDs keeps a measurement of the film itself, close to the amount of each dye. The dyes of color films, negatives included, are not stable: Gschwind counts their life in years to decades[^gschwind]. The film will go on fading, but the measurement won't, and you can still work from it later, with better tools. This is what he asks of a scan made for restoration: "measuring physical properties (i.e. optical densities) instead of mimicking visual colour perception"[^gschwind].

With slides, you have to choose between the look and the measurement, or correct the one to get the other. With color negatives, there is nothing to choose: nobody looks at them as they are, and the scan which suits the print is also the one to keep.

**Black and white films** are simpler. Silver stops all colors about equally, so one channel is enough, under the green LED alone or a white light. It is worth keeping too: silver outlives dyes, but it oxidizes and discolors with time[^gschwind]. Two kinds of black and white negatives are better treated as color ones, though, with narrow LEDs and the three channels kept: chromogenic films and stained negatives, [described below](#black-and-white-green-light-if-you-can).

For such an archive, the picture alone is not enough. Keep with it:

- the **raw files**, and not only the inverted picture: once a negative is printed, the curve of the paper has crushed part of its densities,
- the **zero of the densities**: a piece of unexposed film for a negative, and a shot of the bare light for both, with the same LED powers. If the bare light clips, shorten the exposure time only,
- a **note** with the name of the film, the light and the peaks of its LEDs. These are densities at three wavelengths, not the whole spectrum of the dyes: whoever opens the files later has to know which ones. For silver, write down whether the light was diffuse or directional, since it changes the densities you read.

### Black and white: green light if you can

Silver has no color, or hardly any: on our wedge, the red channel read 3 to 4 % denser than the green one, probably the silver itself, and that is all. So for an ordinary silver negative, any light gives you the right densities, and a white one will do.

But if you have an RGB light, **light the green LED alone**. The three channels would tell you the same thing anyway, and a single color has advantages for sharpness:

- **No chromatic aberration.** A lens does not focus all colors at the same place, nor at quite the same size. With a single narrow band, there is only one image to focus, and nothing to realign.
- **The most photosites.** Half of those of an ordinary (Bayer) sensor are green, against a quarter for the red and a quarter for the blue. The green LED alone therefore gives you the finest grid of the three.
- **Less diffraction than in red.** The blur of diffraction grows with the wavelength: at the same aperture, it is about 20 % smaller at 525 nm than at 665 nm. Blue would do better still, but with half the photosites.
- **Nothing to unmix, nothing to balance.** The other LEDs are off, so they can't leak into the green photosites. One shot is enough, without calibration, and only one channel to expose.

The raw file looks all green, which is normal. Expose for the green channel, just below clipping on the clear film, and use this channel only: the red and blue photosites also see some of the green LED (11 % and 31 % on our Z6), and they would mostly bring noise. The article on [Alain Oguse's method](../film-scan/index.md) gives the settings that keep the three channels apart in Ansel, from the demosaicing to the conversion to black and white. We have not measured on our own setup how much sharpness this brings.

With a **monochrome camera**, every photosite sees the green, so their number does not count any more. FADGI reports that a narrow blue light then increases the resolution, and warns that it does the opposite on a sensor with color filters[^fadgi].

What matters more for the densities is whether the light is **diffuse or directional**. Silver grains scatter light. Under a directional light, what they scatter misses the lens, so the dense areas look denser and the negative gains contrast. This is the _Callier effect_[^callier], and it is why the same negative printed harder in a condenser enlarger than under a diffuse head. The dyes of a modern color film scatter much less, so it hardly concerns them. Tinted and toned films are another story[^trumpy19].

Neither is wrong. A diffuse light hides scratches and matches the way densities are measured, a point light gives the crispest grain. But don't change in the middle of a roll.

Two kinds of black and white films do not follow these rules, because their image is not made of silver alone:

- **Chromogenic films**, such as Ilford XP2 Super, are developed like color negatives. Their image is made of dyes, and Ilford says that its contrast, unlike that of silver, "is virtually unaffected by the system of enlarger illumination used"[^xp2]. So the Callier effect is not a concern, but fading is, as for any dye.
- **Negatives developed in a staining developer**, such as pyro, carry a yellow or brown stain on top of the silver, which stops more blue than green. On a step wedge developed in pyro, Bob Herbst's readings put the blue density about 0.25 D above the green one[^herbst]. Here, the color of the light changes the contrast you get. Keep the three channels, and compare them before you choose the one to print from.

## Light it evenly

A corner that gets less light is read as a denser corner. Between the falloff of our panel and the vignetting of the lens, we lost up to 0.05 D in the middle of the wedge. That does not sound like much, but it is a sixth of a stop on the film, multiplied by the contrast of the paper.

- If the dust or the texture of the panel shows in the scan, move the film a little away from it, so they go out of focus.
- Use the center of the panel, and choose a panel much larger than your film.
- Stop the lens down a little, which reduces its vignetting.
- Shoot the bare light once, without film and at the same settings, and look at it with a strong contrast. You will know what you are dealing with.

The real cure is to divide the scan by that shot of the bare light, which is called a _flat field_ correction. Our measurements on the wedge and on the IT8 target were made that way. Ansel does not offer it yet for your own shots, so for now, it's worth improving the light itself.

### Shoot the film base, at the center of the frame

To invert a negative, you need a picture of its film base. Not a strip of it on the side of an image: a shot of its own, one per roll, with the **unexposed film at the center of the frame**. Its density is what Kodak calls _Dmin_, and all the others are counted from there.

The place matters because of what we have just seen. In a corner, the base gets less light, so it looks denser than it is. If you measure it there, all the densities of the roll come out too low, even those at the center of your pictures. A corner that is a third of a stop darker is enough to shift them by 0.10 D, when Cineon puts a black card at only 0.17 D above the base. And if the light panel does not have the same color everywhere, you get a color cast on top of that. The center is where the vignetting is the smallest, and the other defects of the lens too.

1. Take a piece of unexposed film from the same roll, developed with it.
2. Place it at the center of the frame and mask everything else. If all you have is the space between two pictures, center that.
3. Shoot it with the settings you use for the pictures: same light, same exposure, same aperture, same distance.
4. In _negadoctor_, pick the _color of the film base_ on a small area at the center of this shot, then copy it to the roll.

This gives you the right zero, but it does not remove the vignetting from your pictures: their corners still read denser than they are, and so print lighter. That is why you should light the film evenly in the first place.

For a slide, shoot the bare light source instead, not the film base. A slide is meant to be looked at as it is, so the color of its base is part of the picture: take it as the zero, and you remove it. Pick the bare light at the center too, for the same reason.

## Set the camera

**Shoot raw, at the lowest ISO, in manual mode, and expose as much as you can without clipping any channel.** On a negative, nothing should be brighter than the unexposed film, so set the exposure on [the shot of the film base](#shoot-the-film-base-at-the-center-of-the-frame): just below clipping, on the raw histogram and not on that of the JPEG. On a slide, set it on the bare light, without any film: this is the zero of its densities, so it must not clip either.

The reason is not the number of levels in the file, as often said. Emil Martinec showed that the noise of the sensor covers the steps between levels anyway. What you gain is light: more photons, hence less noise in relation to the signal[^martinec]. And the dense parts of the film are where light is scarce. At 2 D above the base, 1 % of it is left.

**Keep the same settings for the whole roll**: exposure, aperture, power of the LEDs, white balance. The film base is then the same in every frame, and you set it once.

**Use a macro lens made for flat subjects.** Lenses for general use are not suited to such close focusing. FADGI asks for a flat field and for all colors to focus on the same plane, and puts the best aperture "one to two f stops from maximum aperture", to be found by testing[^fadgi]. Don't stop down much further. At 1:1, your lens lets in the light of an aperture two stops smaller than the one engraved on it: f/8 behaves as f/16, and diffraction softens the grain.

**Get the film flat and the camera parallel to it.** A small mirror laid in place of the film helps: the camera is parallel when the lens sees itself in the center of the frame. Do without glass if the film allows it, because glass brings dust and Newton's rings. If you need it, FADGI recommends anti-reflective glass rather than the old anti-Newton glass[^fadgi].

**Avoid vibrations**, with the electronic shutter or a delayed release.

## One shot or three, under RGB light

Narrow LEDs don't make your sensor's filters any narrower. On our Nikon Z6, under our RGB light, the blue photosites see 31 % of the green LED, and the green ones 26 % of the blue LED. If you light the three at once, the layers get mixed again, this time in the camera.

There are two ways out, and Ansel has both, in the _File_ menu of the lighttable:

- **Three shots**, one per LED. _Blend or merge images…_, with _RGB trichrome_, takes from each shot the photosites of its own color and writes a single raw file. Nothing is left to unmix. The camera and the film must not move between the shots.
- **One shot**, with a correction. Photograph the bare light three times, one LED at a time, and _Apply RGB LED correction…_ will measure the leak and undo it on your scans.

On the same IT8 target, with the Velvia 100 correction:

{{< table >}}
| Scan | Average error (CIEDE2000) |
| ---- | ------------------------- |
| One shot, as it is | 6.9 |
| One shot, corrected | 2.6 |
| Three shots | 2.4 |
{{< /table >}}

On average, the corrected single shot is as good as the other. It fails on very dense and saturated colors. On three deep magentas of the target, the leak was larger than what was left of the green, and the correction had nothing to work with: their error reached 20 to 26. So shoot once for a roll of family pictures, and three times for a slide with deep colors that you want to keep.

{{< warning >}}
Shoot the calibration with the **same LED powers** as the film. The leak depends on them: between our settings for color negatives and the others, that of the green LED into the blue channel changed by 20 %. Only the exposure time can differ: LEDs leveled on the film base will probably clip on the bare light, and Ansel refuses overexposed calibration shots, so shorten it.
{{< /warning >}}

## Think of it when you shoot the film

Two habits help a lot, and they happen long before the scan:

- **Photograph a gray scale once per roll**, in the light of your pictures. The three layers of a color film don't have the same contrast, and this lets _negadoctor_ measure it. We tried several pairs of grays on a chart shot on Portra 400. With two grays taken inside the scale, all the grays from the white to the fifth one came out neutral within 0.09 EV, and the black within 0.26 EV. With the white patch as one of the two, the black was off by up to 0.9 EV. So pick two grays well apart, but neither the black nor the white.
- **Keep some unexposed film for the base.** The simplest is to sacrifice one frame, shot with the lens cap on: it is large enough to fill the center of the scan. Otherwise, don't cut away the end of the roll or the space between frames. Mind the leader: the part that saw daylight when you loaded the camera is black, not clear.

## Before you invert, in Ansel

- In the [_exposure_](../../doc/views/darkroom/modules/exposure.md) module, set the _black level correction_ to 0. Its default for raw files, -0.0002, is meant for digital photos and looks harmless. On our wedge, it cost up to 0.12 D in the densest step, for the reason seen above: it adds up.
- Disable [_filmic_](../../doc/views/darkroom/modules/filmic.md) and any other tone mapping. The module you invert with has to see the light of the film, not a picture of it.
- Under white light, leave the [_input color profile_](../../doc/views/darkroom/modules/input-color-profile.md) on the matrix of your camera. The files merged from three shots carry their own, and need nothing. The LED correction needs a profile made of a matrix, and refuses the others.
- Use the same settings on the whole roll, then go to [_negadoctor_](../../doc/views/darkroom/modules/negadoctor.md), film base first, picked at the center of its own shot.

## Test your own setup

You don't have to believe us. A step wedge will tell you what your own chain is worth.

1. Get one with known densities. The T2115 has 21 steps of 0.15 D, up to about 3 D[^stouffer]. Calibrated ones are more expensive and more accurate.
2. Scan it as you scan your film, with a mask along its edges.
3. Shoot the bare light with the same settings.
4. In a linear export, measure the average of the center of each step, and divide it by the bare light at the same place.
5. Take `-log10` of the result, subtract the value of the first step, and compare with the densities of the wedge.

If the points follow a straight line, then bend toward lower densities at the end, you have stray light, or a black level that is off. If the slope is wrong from the start, something in your chain is not linear: look for a tone curve.

Measure away from the edges. On ours, near the edges of the slit, the steps read up to 0.07 D denser than in the center. We think the silver scatters the light and that a point near the edge has fewer lit neighbours, but we did not verify it.

And know what this test does not say. A silver wedge is gray: it tells you that each channel measures light properly, not that your three channels separate the dyes of a negative.

## What we don't know yet

- How much RGB light brings on color negatives, in figures. It would take a negative of a chart whose printing densities are known.
- How well a faded slide can be brought back from its densities in _negadoctor_.
- How the CineStill and Cute New Design lights behave on a real target. Their corrections for slides are computed from their peaks, and only the Scanlight has been tested.
- How much of this carries over to other cameras. All our measurements come from a single camera, a Nikon Z6.

If you own one of these lights, a wedge or an IT8 target, your measurements are welcome.

The details of our tests, with the method and the mistakes, are in `doc/negadoctor.md` and `doc/trichrome.md`, in Ansel's source code.

[^patterson]: Patterson, Richard. _Understanding Cineon_. First draft, Illusion Arts, October 2001. [Archived copy](https://web.archive.org/web/20160919050553/http://www.digital-intermediate.co.uk/film/pdf/Cineon.pdf). The base densities quoted are those of Eastman 5245, in Status M: 0.13 in red, 0.55 in green and 0.95 in blue.

[^kennel93]: Kennel, Glenn, and Snider, David. Gray-Scale Transformations of Digital Film Data for Display, Conversion, and Film Recording. _SMPTE Journal_, vol. 102, no. 12, December 1993, p. 1109-1119. [doi:10.5594/J01652](https://doi.org/10.5594/J01652)

[^apd]: SMPTE ST 2065-2:2020, _Academy Printing Density (APD) — Spectral Responsivities, Reference Measurement Device and Spectral Calculation_. [URL](https://pub.smpte.org/doc/st2065-2/20200527-pub/st2065-2-2020.pdf). On the limits of these systems for archives, see: Plutino, Alice. Color systems for motion picture film digitization: A critical review. _Color Research & Application_, vol. 49, no. 6, 2024, p. 609-617. [doi:10.1002/col.22946](https://doi.org/10.1002/col.22946)

[^talvala]: Talvala, Eino-Ville, Adams, Andrew, Horowitz, Mark, and Levoy, Marc. Veiling glare in high dynamic range imaging. _ACM Transactions on Graphics_, vol. 26, no. 3, 2007, article 37. [doi:10.1145/1276377.1276424](https://doi.org/10.1145/1276377.1276424). See also: McCann, John J., and Rizzi, Alessandro. Camera and visual veiling glare in HDR images. _Journal of the Society for Information Display_, vol. 15, no. 9, 2007, p. 721-730. [doi:10.1889/1.2785205](https://doi.org/10.1889/1.2785205)

[^zeiss]: Blahnik, Vladan, and Voelker, Benjamin. _About the reduction of reflections for camera lenses. How T\*-coating made glass invisible_. Carl Zeiss AG, March 2016. [URL](https://lenspire.zeiss.com/photo/app/uploads/2022/02/technical-article-about-the-reduction-of-reflections-for-camera-lenses.pdf). Zeiss sells coated lenses, but the reflectance of bare glass follows from its refractive index alone.

[^stouffer]: Stouffer Industries, _Transmission Step Wedges_. [URL](https://www.stouffer.net/TransPage.htm). Ours goes from 0.07 to 2.98 D, according to the lab that measured it.

[^fadgi]: Federal Agencies Digital Guidelines Initiative. _Technical Guidelines for Digitizing Cultural Heritage Materials_, 3rd edition, May 2023. [URL](https://www.digitizationguidelines.gov/guidelines/digitize-technical.html). Flare is in section 2.6.5, lighting in 2.6.6, and slides and negatives in chapter 3.

[^gschwind]: Gschwind, Rudolf. Restoration of Movie Films by Digital Image Processing. In _Preserve Then Show_, Danish Film Institute, 2002, p. 168-178. [URL](https://www.dfi.dk/files/docs/2018-01/RudolfGschwind.pdf)

[^chatterjee]: Chatterjee, Sreya, Trumpy, Giorgio, and Ruedel, Ulrich. Digital Unfading of Chromogenic Film Informed by Its Spectral Densities. _Heritage_, vol. 6, no. 4, 2023, p. 3418-3428. [doi:10.3390/heritage6040181](https://doi.org/10.3390/heritage6040181)

[^scanlight]: Whittaker, Jack. _A Better Light Source For Scanning Color Negative Film_. 2024, updated in 2026. [URL](https://jackw01.github.io/scanlight/). On choosing the light from the dyes of the film, see also: Trumpy, Giorgio, and Flueckiger, Barbara. Light source criteria for digitizing color films. _Colour and Visual Computing Symposium_, IEEE, 2015. [doi:10.1109/CVCS.2015.7274894](https://doi.org/10.1109/CVCS.2015.7274894)

[^callier]: Chavel, Pierre, and Lowenthal, Serge. Noise and coherence in optical image processing. I. The Callier effect and its influence on image contrast. _Journal of the Optical Society of America_, vol. 68, no. 5, 1978, p. 559. [doi:10.1364/JOSA.68.000559](https://doi.org/10.1364/JOSA.68.000559). Densities are measured under the diffuse geometry of ISO 5-2:2009.

[^xp2]: Ilford Photo, _XP2 Super, Technical Information_. [URL](https://www.freestylephoto.com/pdf/product_pdfs/ilford/Ilford_XP2.pdf)

[^herbst]: Herbst, Bob. _A Densitometer for Reading Pyro Negatives_. Unblinking Eye. [URL](https://unblinkingeye.com/Articles/Densi/densi.html). He gives the stain in stops, against a reading in ultraviolet: 2/3 of a stop more than in the blue channel, 1.5 stop more than in the green one. The 0.25 D is the difference between the two.

[^trumpy19]: Trumpy, Giorgio, and Flueckiger, Barbara. Chromatic Callier Effect and its Repercussions on the Digitization of Early Film Colors. _Journal of Imaging Science and Technology_, vol. 63, no. 1, 2019, 010506. [doi:10.2352/J.ImagingSci.Technol.2019.63.1.010506](https://doi.org/10.2352/J.ImagingSci.Technol.2019.63.1.010506)

[^martinec]: Martinec, Emil. _Noise, Dynamic Range and Bit Depth in Digital SLRs_, page 3, 2008, updated in 2010. [URL](https://homes.psd.uchicago.edu/~ejmartin/pix/20d/tests/noise/noise-p3.html)
