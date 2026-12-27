---
title: "Digitizing film : good practices, and the reasons behind them"
date: 2026-12-24
draft: true
toc: true
latex: true
authors:
    - Guillaume Stutin
tags:
    - film
    - negative
    - scan
    - color science
---

There is plenty of advice around on how to scan film with a camera. Most of it tells you what to do. Little of it tells you why, or how much it matters, so you can't tell what is worth an afternoon of work from what is worth nothing.

While rebuilding [_Negadoctor_](../../news/negadoctor-v2/index.md), we had to know how far a scan could be trusted. So we scanned [targets whose values are known](#disclaimer-where-our-measurements-come-from). This page gathers what these tests taught us, what the literature says, and what remains to be checked.

It is mostly about scanning with a digital camera, for color negatives, slides and black and white, then about [the steps in _Negadoctor_, up to the print](#in-practice-your-film-from-start-to-finish). If you have a film scanner, [a short passage](#with-a-film-scanner) is for you. If you want the finest possible grain from black and white film, read [Alain Oguse's work on point light scanning](../film-scan/index.md), which goes much further on that subject.

<mark style="background-color: #ff00ff; color: #000">[image 1 à fournir : le montage de numérisation vu de côté, avec la lumière, le porte-film, le cache noir autour du film, l'objectif et l'appareil photo]</mark>

## In short

{{< table >}}
| Do | Because | What it is worth |
| -- | ------- | ---------------- |
| Mask everything around the image | Stray light lightens the densest parts of the film | Up to 0.27 D, measured |
| Use a lens with a modern anti-reflective coating | Bare glass sends light back and forth inside the lens | 4 to 10 % reflected at each bare surface, 0.1 to 0.2 % with a good coating, according to Zeiss |
| Set the black level of the _exposure_ module to 0 | It subtracts a constant that weighs most on the densest parts | Up to 0.12 D, measured |
| Light the film evenly, and correct the rest with a [flat field](#correct-the-rest-with-a-flat-field) | Any falloff is read as density | Up to 0.05 D, measured |
| Under RGB light, correct the mix of the LEDs, or shoot them one by one | Your sensor does not separate them | Average color error on a slide from 6.9 down to 2.6 or 2.4, measured |
| Scan slides under [white light](#white-light), or tell the software which film it is | RGB light does not see the dyes as your eye does | Average color error from 7.0 to 2.4, measured |
| Scan slides under narrow red, green and blue if they have faded, or to archive them | Each channel then reads mostly one dye, whose density you can correct, now or later | Well documented, not tested by us |
| Scan color negatives under narrow red, green and blue | It imitates the paper that the negative was made for, and the measurement is worth keeping | Well argued, not measured by us |
| Under RGB light, level the three raw channels on the film base of a negative | The orange base starves the blue channel | Up to 2.7 stops of blue, computed |
| Scan black and white under the green LED alone, if you have an RGB light | One color means no chromatic aberration, and green has the most photosites | Known from optics, not measured by us |
| Expose as much as you can without clipping | Less noise in the dense parts | Known from sensor physics |
| Shoot the film base of each negative roll, at the center of the frame | The densities of the negative are counted from it, and the center is where vignetting is the smallest | You can't invert properly without it |
| Keep the same settings for the whole roll | One calibration serves all the frames | Your time |
{{< /table >}}

If you do only two things, mask the film and reset the black level. They cost a piece of black card and a slider.

The page then follows the order of a scan: the film, the light, the setup, the shots, and what to do in Ansel. The [last chapter](#where-the-colors-of-a-film-come-from) explains the colors of film, for the curious. The densities, in D, are explained [just below](#what-a-developed-film-is).

## Disclaimer: where our measurements come from

All our tests were made with the same equipment: a Nikon Z6 camera, a 50 mm Rodenstock lens at f/11 and, for scanning, the [_Big Scanlight_](https://jackw01.github.io/scanlight/), whose red, green and blue LEDs peak at 665, 525 and 455 nm. With other equipment, your figures will be different: [test it with a wedge](#test-your-own-setup). At f/11, diffraction softens the grain a little: our measurements are about densities and colors, not sharpness.

The targets used for these tests:

- **A gray wedge**, a black and white [Stouffer T2115](https://www.stouffer.net/TransPage.htm), whose manufacturer measured the density of each step. It served for stray light, the black level and the flat field.
- **A color target**, an IT8 made by [Wolf Faust](http://www.targets.coloraid.de/), on Velvia 100, for the colors of slides.
- **A [Datacolor Spyder Checkr](https://www.datacolor.com/spyder/products/spyder-checkr/) chart**, with 48 patches, shot on Portra 400 under a [Yujileds](https://www.yujiintl.com/) D65 LED lamp with a high color rendering index. The film was developed by a lab we trust. On it, we chose the two grays that set up a color negative.

"Measured" means that the figure comes from our own shots. "Computed" means that it comes mostly from published data on films, papers and LEDs, and was not checked on a scan.

These tests date from November and December 2026, with versions of Ansel under development. The method and the mistakes are detailed in `doc/negadoctor.md` and `doc/trichrome.md`, in its source code. [What we don't know yet](#what-we-dont-know-yet) is at the end of this page.

## What a developed film is

A photographic film is a sheet of clear plastic coated with a thin layer of gelatin, the _emulsion_, which holds countless tiny crystals of silver halide. When light hits these crystals, it leaves a mark in them that nobody can see: the _latent image_. The developer turns the marked crystals into metallic silver, which looks black. Then the fixer takes away the crystals that are left, because they would still react to light[^kodakguide].

So the picture is made of matter, spread more or less thickly over the film. It gives off no light of its own: **a developed film is a filter**, and you only see its picture by shining a light through it.

What this filter is made of depends on the film:

- **A black and white negative** is made of silver, [with a few exceptions](#black-and-white-green-light-if-you-can). The more light the film received, the more silver there is, and the darker it looks: the sky is black, and the shadows are clear.
- **A color negative** is made of dyes. It holds three kinds of emulsion on top of each other, sensitive to blue, green and red. While the developer makes silver, it also makes a dye around it: yellow in the blue layer, magenta in the green one, cyan in the red one. The silver is then removed, and the dyes stay[^kodakguide]. Each dye stops the color of light that its layer recorded, so the colors are inverted along with the brightness: a blue sky comes out dark and brownish, once the orange tint of the film is added.
- **A slide** is made of the same three dyes, but it is developed twice. The first developer turns the exposed crystals into silver, without any dye. The second one makes the dyes from the crystals that are left, and all the silver is removed[^z119]. The dyes therefore end up where the light did _not_ go, and the picture is positive.

Here is what happens to the light in the two kinds of negatives, at three points of each film[^section]:

{{< figure src="film-section.svg" class="narrow-width" >}}<strong>1)</strong> and <strong>2)</strong> show the film cut through and seen from the side. It was not exposed in <strong>a)</strong>, a little in <strong>b)</strong>, and a lot in <strong>c)</strong>. The width of an arrow is the share of the light that gets through. Silver stops all the colors alike, while each dye mostly stops one: yellow stops blue, magenta stops green, and cyan stops red. The tint of the magenta and cyan layers is the orange mask, and the few grains and dots in <strong>a)</strong> are the fog, both explained below. Nothing is to scale.{{< /figure >}}

On a negative, the parts that received no light are the clearest of all, but they still stop some of it: there is the plastic, a slight fog left by the developer, and, on color films, the well-known [orange tint](#why-color-negative-films-are-orange). This unexposed but developed film is called _film base + fog_. On this page, as in _Negadoctor_, we say _film base_ for short.

Digitizing a film therefore comes down to **measuring how much light it lets through**, at each point and, for a color film, in each color. This is its **transmission**, from 0 when it stops everything to 1 when it stops nothing. Films are usually described the other way around, by their **density**, which tells how much light they stop. It is the logarithm of the ratio between the light that enters the film and the light that comes out. At 0.3 D, half of the light gets through, at 1 D a tenth, at 2 D a hundredth.

## What a scan has to deliver

A scan records the [transmission](#what-a-developed-film-is) of the film. On a negative, the values closest to 0 are the highlights of the scene. On a slide, they are the shadows.

But the amount of silver or dye in the film follows its density, not its transmission. To work on the film itself, the software has to convert the scan with a logarithm:

```math
\text{density} = -\log_{10}(\text{transmission})
```

The two scales are very different. From 0 to 1 D, the transmission falls from 1 to 0.1, which takes up 90 % of the range of the scan. The second D takes up 9 %, and the third 0.9 %. The densest parts of the film are therefore told apart by very small numbers, where a tiny error on the light becomes a large one on the density.

The conversion also needs a reference, since a pixel alone doesn't say how much light went into the film. Compared to a shot of the bare light, it gives the density of the film. To invert a negative, you compare each pixel to the unexposed film instead, the _film base_:

```math
\text{density above the base} = \log_{10}\left(\frac{\text{film base}}{\text{pixel}}\right)
```

This is how Kodak's Cineon system worked in the 1990's, with a scanner conceived as a densitometer[^patterson], and this is how _Negadoctor_ works today. It has two consequences:

- **What multiplies everything cancels out.** The exposure of the scan, the power of the light, the aperture: they are in both the base and the pixel. We pushed a scan by 1 EV, picked the film base again, and got the same picture.
- **What adds up does not.** Stray light, a wrong black level, the light of one LED leaking into another channel: these are added to the pixel, and they weigh more as the film gets denser. At 1 D above the base, a leak of 0.1 % of the light goes unnoticed. At 3 D, it is as strong as the image.

Nearly everything below comes down to this: **hunt down what adds up**.

## Choose the light for the film

The light has to bring the colors that the film will hold back, and your camera has to tell them apart. What the light does not bring can't be read, and no slider will put it back.

What you are after depends on the film:

- **On a slide**, usually its colors, as your eye sees them on a light table. This asks for a light that holds all the colors, in the proportions that your camera is calibrated for.
- **On a color negative**, the amount of dye in each of the three layers, since its colors are not made to be looked at. This asks for a red, a green and a blue that are well apart. The light between them tells little about any dye, and it is one more thing that [adds up](#what-a-scan-has-to-deliver).
- **On a black and white negative**, the amount of silver. It stops all the colors about equally, so nearly any light will do.

For a color film, **the choice of the light is therefore critical**. Under a light that does not suit the film, the colors come out wrong, and a white balance won't fix them: it levels the three channels, but it can't separate layers that were mixed. We measured by how much [on a slide](#slides-white-light-or-rgb-with-the-right-film).

You can light a film in four ways: with a white light, with the color head of an enlarger, with an RGB light whose three LEDs are on together, or with the same LEDs one at a time. Here is what each of them is. The [next chapter](#what-each-film-needs) tells what it brings to your film.

### White light

On this page, **white light** does not mean any lamp that looks white. It means a lamp with a high _color rendering index_ (CRI), above 90[^fadgi], and with a color temperature as close as possible to that of the [CIE D65 daylight](https://en.wikipedia.org/wiki/Standard_illuminant#Illuminant_series_D), 6504 K. The CRI tells how well a light shows colors to the eye, compared to daylight. As for D65, it is the white for which camera sensors are calibrated: the color profile that Ansel applies to your raw files [assumes it](../../resources/white-balances/index.md#white-balance-in-ansel).

Look at both numbers, because one can be good without the other. Here are five lights that all look white to the eye, once it is used to them[^cielights]:

{{< figure src="white-lights.svg" class="narrow-width" >}}<strong>3)</strong> The closer to <strong>a)</strong>, the better. <strong>b)</strong> comes near it, with a little less blue. <strong>c)</strong> has every color and a CRI of 100, because lights below 5000 K are compared to a bulb rather than to daylight. But next to the green, it holds about three times less blue than <strong>a)</strong>. An LED makes its white from a peak of violet, as in <strong>d)</strong>, or most often of blue, as in <strong>e)</strong>, part of which a phosphor turns into the other colors. <strong>e)</strong> has almost the color temperature of <strong>a)</strong>, but it lacks light around 480 nm and in the deep red, and its CRI falls to 80.{{< /figure >}}

Why D65, when light tables are at 5000 K ? Because 5000 K is a standard for the eye: it is the light under which you look at a slide, to compare it with its scan on a screen[^fadgi]. Here, it is your camera that looks at the film. For our Z6, a D50 light holds about 17 % less blue next to the green than D65, as computed from its color matrix. The white balance makes up for it, at the price of a little more noise in the blue.

You can check your own lamp. Shoot it with no film in front of it, in raw and without clipping, then open the picture in Ansel. Leave [_white balance_](../../doc/views/darkroom/modules/white-balance.md) on _camera reference_, its default setting, and turn off [_color calibration_](../../doc/views/darkroom/modules/color-calibration.md), which would hide the tint of the lamp. Near D65, you get a neutral gray. At 5000 K, the picture leans toward orange. This tells you about the color of the lamp, not about its CRI: a lamp can look neutral and still show colors badly.

### The color head of an enlarger

This is the light that color negatives were made for. In the darkroom, a **color head** sends it through the negative to print it on paper. If you have one, it can light a film for your camera too.

It holds a halogen bulb and three _dichroic_ filters. The yellow one stops the blue, the magenta one the green, and the cyan one the red. The further a filter slides into the beam, the less there is of the color it stops[^colorhead].

{{< figure src="color-head.svg" class="narrow-width" >}}<strong>4)</strong> With the filters out, as in <strong>a)</strong>, it is a white light, close to the bulb of <strong>3c)</strong>, but a little less orange. <strong>b)</strong> is a usual setting to print a color negative. There is little blue and green, because the paper is much more sensitive to them than to red. <strong>c)</strong> gives the same level in the three channels of our Nikon Z6 behind the orange base of a negative. None of them is made of three narrow bands: there is light everywhere in between.{{< /figure >}}

### RGB light: the three LEDs together

An **RGB light** holds red, green and blue LEDs. Each color is a narrow band of the spectrum, with very little in between. Together, they may look white to you, but this is not the white light described above: the colors between the bands are missing, and the CRI can't reach 90.

One shot is enough, as under white light. But the filters of your sensor are wider than the bands, so each LED also leaks into the channels of the others. Ansel can [measure this leak and undo it](#one-shot-or-three-under-rgb-light).

The lights we know something about:

{{< table >}}
| Light | Red / green / blue peaks | Where the figures come from |
| ----- | ------------------------ | ------ |
| Scanlight, v4 and big | 665 / 525 / 455 nm | Its maker |
| CineStill CS-LITE+ | 626 / 538 / 460 nm | Read on a spectrometer plot published by a user |
| Cute New Design RGB Pro and Light Air | 650 / 540 / 450 nm | Its maker |
| toneScan RGB System | 660 / 530 / 448 nm | Its maker |
{{< /table >}}

Here is what their light is made of, drawn from these peaks[^ledbands]:

{{< figure src="rgb-lights.svg" class="narrow-width" >}}<strong>5)</strong> Each light puts its three bands at its own place. This matters most for slides, where the software <a href="#slides-white-light-or-rgb-with-the-right-film">has to know which light you used</a>. The three LEDs are drawn equally strong, but some lights let you set the power of each.{{< /figure >}}

### Narrow-band R, G, B: one LED at a time

If your RGB light lets you turn on each color alone, you can take one shot per LED. From each shot, you keep only the channel of the LED that was lit, so nothing leaks from one channel into another. Ansel then [merges the three shots](#one-shot-or-three-under-rgb-light) into a single raw file. The price is two more shots.

{{< figure src="led-shots.svg" class="narrow-width" >}}<strong>6)</strong> The three shots, with the light of <strong>5a)</strong>. In <strong>b)</strong>, the blue photosites of the sensor also see some of the green LED, but only the green ones are kept. The same goes for the two other shots.{{< /figure >}}

## What each film needs

### Color negatives: narrow red, green and blue

What each light brings:

- **White light**: a simple scan, in one shot. But the layers get mixed, as explained below.
- **Color head**: the light that the paper gets in the darkroom. For your camera, it is one more white light, but its cyan and magenta filters let you level the three channels on the film base. You can also push two filters to their maximum, which leaves only red, green or blue, and take one shot for each.
- **RGB light**: three narrow bands, which imitate what the paper sees. If you can set the power of each LED, you can also [level the three channels on the film base](#under-rgb-light-level-the-three-channels-on-the-film-base), which gives the blue the light it lacks.
- **One LED at a time**: the same as the three LEDs together, without the leaks. And if the power of the LEDs can't be set, you can level the channels with the exposure time of each shot.

A color negative is made to be printed on a paper sensitive to three rather narrow bands of the spectrum, and almost blind to what lies between them. Kodak took this at its word: the light and filters of the Cineon scanner were designed so that it would see the negative as the print film does[^kennel93].

Your camera is made for something else: seeing colors as you do. Its red, green and blue filters overlap widely. Under white light, it records plenty of yellow and orange light that the paper would have ignored, and which goes through the film without telling much about any of its three dyes. The layers get mixed. Jack Whittaker, who designs the open source _Scanlight_, explains this in detail, with sample scans[^scanlight].

{{< figure src="paper-bands.svg" class="narrow-width" >}}<strong>7)</strong> The paper is Kodak Endura Premier. In <strong>a)</strong>, under the daylight of <strong>3a)</strong>, it ignores nearly all the yellow and orange, but your camera records them. <strong>b)</strong> is the light it is made for, that of the color head in <strong>4b)</strong>. This light holds some yellow and orange too, and the paper ignores them just as well: the three narrow bands come from the paper, not from the light. The three black lines are brought to the same height.{{< /figure >}}

So the paper reads the dyes well, even under a light that holds all the colors[^papersens]. Of a dye that stops 1 D at its peak, it reads 0.77 to 0.89 D under its color head. Put your camera in its place, and it reads only 0.4 to 0.6 D with any of the three settings of **4)**, because its wide filters also take in light that the dye lets through[^headread]. With two filters of the head at their maximum, in three shots, it would read 0.64 to 0.70 D.

**Narrow LEDs imitate the paper.** They put the three narrow bands in the light itself, and give the camera nothing to see in between. One LED at a time, the same camera reads about 0.9 D of each dye. It also makes a better [archive](#archive-a-measurement-of-the-film) of your negatives.

You may then want LEDs right at the peaks of the paper, which are at 475, 550 and 695 nm. **This is not a good idea**: it is not the paper that looks at your film here, but the sensor of your camera, and you have to take its own spectral sensitivity into account[^camsens]:

{{< figure src="paper-and-camera.svg" class="narrow-width" >}}<strong>8)</strong> The LEDs are those of <strong>5a)</strong>, and the paper that of <strong>7)</strong>. In <strong>a)</strong>, no LED is at a peak of the paper, but each of them falls in the band of a single layer. In <strong>b)</strong>, the dashed lines show what the camera sees at the peaks of the paper.{{< /figure >}}

At each of these peaks:

- **Red at 695 nm**: the sensor hardly sees it, because the filter that protects it from infrared also stops most of this deep red. It would record about ten times less light than at 665 nm.
- **Blue at 475 nm**: the green photosites see this blue too, about twice as much as at 455 nm. With the three LEDs on together, twice as much blue would leak into the green channel.
- **Green at 550 nm**: this one would suit the camera as well as the paper, but green LEDs give little light at this wavelength[^scanlight].

So the right LEDs are a compromise. Each one has to fall in the band of a single layer of the paper, where one channel of the camera sees it well and the two others as little as possible. This leads to a blue around 450 nm, a green between 525 and 550 nm, and a red around 660 nm, about where most of the lights of **5)** have theirs.

The LEDs also fall on the three dyes of the film, more or less close to their peaks. So each of them reads mostly one dye, as each layer of the paper does[^ledread]:

{{< figure src="leds-on-dyes.svg" class="narrow-width" >}}<strong>9)</strong> This color negative is imaginary: it holds as much of each dye as it takes to stop 1 D at its peak, on top of the film base. Each curve has the color of its dye, and the colored bands are the LEDs of the four lights of <strong>5)</strong>. They all read 0.87 D or more, except the red LED of <strong>b)</strong>: it falls on the slope of the cyan dye and reads only 0.68 D of it, so the red channel gets less contrast. The other dyes leak little into the bands. The strongest leak is that of the yellow dye under the green LEDs, 0.13 to 0.17 D.{{< /figure >}}

{{< note >}}
We have not compared white and RGB light on a color negative with known values, so I can't give you a figure here, unlike for slides. The guidelines of the American federal agencies (FADGI), written for libraries and archives, ask for a CRI above 90, which narrow LEDs can't reach. But that index is about colors as the eye sees them, and nobody looks at a negative that way.
{{< /note >}}

#### Under RGB light, level the three channels on the film base

With a color negative under RGB light, there is one more thing to set: the power of each LED, so that the **unexposed film gives the same level in the red, green and blue channels of the raw file**, just below clipping. Do it on the film base, not on the bare light. Kodak did exactly that: "the scanner light source is balanced on film Dmin"[^kennel93], Dmin being the density of the unexposed film.

The orange base is the reason. On the Eastman film documented by Patterson, it stops 0.13 D of red, 0.55 D of green and 0.95 D of blue[^patterson]. If your LEDs are leveled on the bare light, then once the film is in place, blue reaches the sensor 6.6 times weaker than red. That is 2.7 stops of underexposure, in a picture that looks well exposed because the red channel is.

Here are the raw levels of the same picture, as on a scope in RGB parade[^parade]. The LEDs are leveled on the bare light in **a)**, and on the film base in **b)**:

{{< plotly title="**10)** Each column is a channel of the raw file, with the picture from left to right. On a negative, the shadows of the scene are at the top, against the film base, and the highlights at the bottom: the spike is a reflection of the sun. In **a)**, the exposure is set on the film base, but only the red gets just below clipping, and the blue goes down toward the noise of the camera. In **b)**, all three channels get there, and the blue moves 2.7 EV away from the noise. An overexposed negative, so a denser one, would go down even lower." class="narrow-width" src="raw-parade.json" >}}

Leveling on the film base brings you:

- **Less noise in the blue, and in the green.** Each channel gets as much light as the sensor can take. Without it, the blue would have about 2.6 times more noise in relation to the signal, if we count only the noise of light itself. The inversion then amplifies this noise, mostly in the highlights of the scene, where the negative is the densest.
- **More values for the blue.** A raw file is linear: the first stop below clipping takes half of the values, the next one a quarter, and so on. With leveling, a white sheet in the scene lands around 760 in the blue, instead of 115. On our Z6 in 14 bits, you won't see the difference, because the noise is larger than the gap between two values, and hides it. In 12 bits, without leveling, it no longer does: steps can show in the dense parts, once the picture is inverted.
- **More room before the errors that add up.** A black level slightly off is the same number of raw units in every channel, so it weighs 6.6 times more on a blue channel 6.6 times weaker. As it does not hit the three channels equally, you get a color cast in the dense parts, not just a loss of contrast.
- **A smaller worst leak between the LEDs**, if you light all three at once. On our camera, the green LED leaks into the blue channel by 31 % of its signal, instead of 79 %. The price is that more blue leaks into the green, 26 % instead of 10 %.

These figures are computed from the base of that Eastman film, and the noise and leaks of our Z6, not measured on a scan. Yours will differ, but in the same direction.

What it does not bring is better colors by itself. _Negadoctor_ divides each channel by the film base anyway, so the difference of level between them cancels out. The noise and the leaks do not.

In practice:

1. Frame a piece of unexposed film, from the same roll, with everything else masked.
2. Shoot it in raw, and read the average of each channel in a software that shows the raw values, such as RawDigger. The histogram of your camera won't do: it comes from the JPEG, after the white balance.
3. Raise the power of the weakest LED, usually the blue. If it is already at its maximum, lower the two others and expose longer.
4. Start again until the three channels are close to each other, just below clipping. A few percent of difference do no harm, since the inversion takes care of them.
5. Write down the settings, and keep them for the whole roll.

If the LEDs can be lit one by one but their power can't be set, take [three shots](#one-shot-or-three-under-rgb-light) and give each its own **exposure time**, with the same aperture and ISO. Ansel takes the exposure times into account when it merges the shots, so the blue goes back to its real level, but with the light it gathered.

### Slides: white light, or RGB with the right film

What each light brings:

- **White light**: their colors as you see them on a light table, with a good camera profile. This is the simplest way to scan them.
- **RGB light**: [densities that you can edit](#what-rgb-light-lets-you-do-edit-the-densities), close to the dyes, which helps most when a slide has faded. But its colors are wrong until you tell the software which film it is.
- **One LED at a time**: colors as accurate as in a corrected single shot, and better in the deep and saturated ones, where [the correction can fail](#one-shot-or-three-under-rgb-light). The software still has to know the film. This is also the best scan to [archive](#archive-a-measurement-of-the-film).

**So, which one ?** Use a white light if you want their colors with the least effort. Use an RGB light, preferably in [three shots](#one-shot-or-three-under-rgb-light), if they have faded, if you want to work on their dyes, or to [archive them](#archive-a-measurement-of-the-film).

Under white light, the colors are as good as the profile of your camera. FADGI recommends to build the profile from the IT8 target closest to your film, and warns that a target on Ektachrome won't do for Kodachrome, whose dyes are different[^fadgi].

Under narrow LEDs, the error on the colors is predictable, once you know the dyes of the film and the color of the LEDs. This is what the _light source_ and _film_ settings of _Negadoctor_ do. We tested them on an IT8 target on Velvia 100, 264 color patches, scanned one LED at a time. The errors are in CIEDE2000, where 1 is about the smallest difference you can see:

{{< table >}}
| Correction | Average error | 95 % of patches below |
| ---------- | ------- | --------------------- |
| None | 7.0 | 13.3 |
| Velvia 100 | 2.4 | 5.2 |
| Provia 100F, the wrong film on purpose | 2.8 | 5.9 |
| Best possible matrix, fitted on the target itself | 2.1 | 4.8 |
{{< /table >}}

Even the wrong film is much better than none.

Slides have no orange mask, so level the LEDs on the bare light. **Don't level them on the film base**, as you would for a negative. The clearest parts of a slide may have a slight tint, and this tint [belongs to the picture](#shoot-the-film-base-at-the-center-of-the-frame): level the LEDs on it, and you remove it from the whole slide.

#### What RGB light lets you do: edit the densities

A scan under narrow LEDs also has an advantage of its own: it lets you edit the picture **in the densities of the film**, close to its dyes, and not only in its colors.

In light of a single wavelength, the density of a dye is proportional to the amount of it (this is the Beer-Lambert law). Narrow LEDs come near that, so the red channel tells mostly how much cyan there is, the green how much magenta, and the blue how much yellow. With wide filters, the law no longer holds, and the channels mix the dyes. Rudolf Gschwind, who worked on the digital restoration of faded films, showed that up to half of the density read by the red channel of an ordinary color camera can come from the magenta dye[^gschwind].

In _Negadoctor_, with the film stock set to _Color slide_, this gives you, for each layer:

- its **white point**, which adds or removes the same density everywhere, like a color filter laid on the slide. It takes off a cast or a yellowed base,
- its **layer contrast**, which multiplies its densities, as if the layer held more or less dye. This is what a cast that changes between the highlights and the shadows needs, where a white balance fails.

The best use of this is **faded slides**. Dyes fade at different speeds, usually in proportion to their density: the picture loses contrast in one layer more than in the others, and often turns pink[^chatterjee]. Gschwind's model of fading is precisely a multiplication and an offset of the densities, plus some exchange between the layers, and he asks for a scan in narrow bands, at 450, 550 and 650 nm, to undo it[^gschwind].

Mind the limits, though. Even under narrow LEDs, each dye absorbs a little in the bands of the two others, and these settings do not separate that. A dye that is completely gone can't be brought back, because there is nothing left to multiply. And we have not tested this on a faded slide yet.

### Black and white: green light if you can

What each light brings:

- **White light**: the right densities for ordinary silver films, since silver stops all colors about equally.
- **RGB light**: nothing more than a white light for ordinary silver films. Chromogenic films and stained negatives, described below, are better off under it, if you keep the three channels.
- **One LED at a time**: for ordinary silver films, the green LED alone, as in **6b)**, is enough, in one shot. It is also the sharpest, as explained below.

Silver has no color, or hardly any: on our wedge, the red channel read 3 to 4 % denser than the green one, probably the silver itself, and that is all.

But if you have an RGB light, **light the green LED alone**. The three channels would tell you the same thing anyway, and a single color has advantages for sharpness:

- **No chromatic aberration.** A lens does not focus all colors at the same place, nor at quite the same size. With a single narrow band, there is only one image to focus, and nothing to realign.
- **The most photosites.** Half of those of an ordinary (Bayer) sensor are green, against a quarter for the red and a quarter for the blue. The green LED alone therefore gives you the finest grid of the three.
- **Less diffraction than in red.** The blur of diffraction grows with the wavelength: at the same aperture, it is about 20 % smaller at 525 nm than at 665 nm. Blue would do better still, but with half the photosites.
- **Nothing to unmix, nothing to balance.** The other LEDs are off, so they can't leak into the green photosites. One shot is enough, without calibration, and only one channel to expose.

The raw file looks all green, which is normal. Expose for the green channel, just below clipping on the clear film, and use this channel only: the red and blue photosites also see some of the green LED (11 % and 31 % on our Z6), and they would mostly bring noise. The article on [Alain Oguse's method](../film-scan/index.md) gives the settings that keep the three channels apart in Ansel, from the demosaicing to the conversion to black and white. We have not measured on our own setup how much sharpness this brings.

With a **monochrome camera**, every photosite sees the green, so their number does not count any more. FADGI reports that a narrow blue light then increases the resolution, and warns that it does the opposite on a sensor with color filters[^fadgi].

#### Diffuse or directional light

What matters more for the densities is whether the light is **diffuse or directional**. Silver grains scatter light. Under a directional light, what they scatter misses the lens, so the dense areas look denser and the negative gains contrast. This is the _Callier effect_[^callier], and it is why the same negative printed harder in a condenser enlarger than under a diffuse head. The dyes of a modern color film scatter much less, so it hardly concerns them.

Neither is wrong. A diffuse light hides scratches and matches the way densities are measured, a point light gives the crispest grain. But don't change in the middle of a roll.

#### Films that are not made of silver alone

Two kinds of black and white films do not follow these rules, because their image is not made of silver alone:

- **Chromogenic films**, such as Ilford XP2 Super, are developed like color negatives. Their image is made of dyes, and Ilford says that its contrast, unlike that of silver, "is virtually unaffected by the system of enlarger illumination used"[^xp2]. So the Callier effect is not a concern, but fading is, as for any dye.
- **Negatives developed in a staining developer**, such as pyro, carry a yellow or brown stain on top of the silver, which stops more blue than green. On a step wedge developed in pyro, Bob Herbst's readings put the blue density about 0.25 D above the green one[^herbst]. Here, the color of the light changes the contrast you get. Keep the three channels, and compare them before you choose the one to print from.

The base of these two kinds is often tinted. Under RGB light, [level the three channels on it](#under-rgb-light-level-the-three-channels-on-the-film-base), as for a color negative.

## Set up the scan

Whatever the film and the light, the setup comes down to four things.

### Fight stray light first

Light reaches your sensor in two ways: through the lens as intended, or after bouncing around between the glass elements, the walls of the camera and the shiny parts of your setup. The second kind is called _veiling glare_. It comes from the brightest parts of the frame, spreads everywhere, and limits the range of tones a camera can record, whatever its sensor[^talvala].

A film holder is a worst case for this: a dense picture surrounded by a bare light. With a color negative, it gets worse still: because of the orange base, the bare light around the picture is about 9 times brighter, in the blue channel, than the lightest thing in it.

We measured what it costs on the Stouffer T2115[^stouffer], a strip of 21 grays. First with its clear edges and numbers visible, then with a mask around the steps:

{{< plotly title="**11)** Error on the density of the 21 steps, without and with a mask around them, in the green channel of the raw files. At zero, a step falls on the straight line that the lighter ones follow." class="narrow-width" src="stray-light.json" >}}

At the densest step, the stray light amounted to about 0.1 % of the light of the clearest one. That is tiny, and yet it was almost as much as the image itself. With the mask, it fell below 0.01 %, and the green and blue channels read the manufacturer's densities within about 2 %, up to 2.9 D above the first step.

What's funny is that we had first blamed the printed masks around the film, without measuring. In fact, more than half of the light in the frame came from the clear numbers and edges of the wedge itself, right next to the dense steps. **The light that hurts most is the closest.**

In practice:

- cover everything that is not film with something black and matt: the light panel around the holder, the perforations, the neighbouring frames,
- mask the unexposed film around the picture as well, since the film base gets [a shot of its own](#shoot-the-film-base-at-the-center-of-the-frame),
- scan in a dark room, with a lens hood, and turn off the lamp behind you. FADGI says the same thing[^fadgi],
- use a lens with a modern anti-reflective coating, for the reasons below,
- check your lens for haze by shining a small lamp through it.

The coating matters because each glass surface in contact with air sends back part of the light, some of which ends up on the sensor, where it should not be. According to Zeiss, bare glass reflects 4 to 10 % of the light, depending on its type. A single coating layer brings that down to about 1 %, and seven layers or more to 0.1 or 0.2 % over most of the visible spectrum[^zeiss]. So think twice before scanning with an old enlarger or macro lens: it may be very sharp, and yet uncoated, or coated with a single layer. Look for "multicoated" in its specifications.

This does not replace the mask. The sensor itself reflects about 5 % of the light it gets[^zeiss], and no lens coating can stop light from bouncing on a shiny film holder. We have not compared a coated and an uncoated lens on our step wedge, so I can't tell you how many hundredths of density you would gain.

On a negative, forgetting all this grays your clouds and wedding dresses. On a slide, it grays the blacks: on our IT8 target, the densest gray, at 3.3 D, still read only 2.7 to 2.8 D. There is no perfect mask when the bright patches are inside the picture.

<mark style="background-color: #ff00ff; color: #000">[image 2 à fournir : la gamme de gris sans cache puis avec cache, et pour les deux la courbe de la densité lue en fonction de la densité du labo]</mark>

### Light it evenly

A corner that gets less light is read as a denser corner. Between the falloff of our panel and the vignetting of the lens, we lost up to 0.05 D in the middle of the wedge. That does not sound like much, but it is a sixth of a stop on the film, multiplied by the contrast of the paper.

- If the dust or the texture of the panel shows in the scan, move the film a little away from it, so they go out of focus.
- Use the center of the panel, and choose a panel much larger than your film.
- Stop the lens down a little, which reduces its vignetting.

### Correct the rest with a flat field

Even with a good panel, some falloff is left, and so is the vignetting of the lens. To remove both, shoot the bare light, without any film, and divide your scans by this shot. This is called a _flat field_ correction. It also takes care of a panel whose color changes from one side to the other.

In Ansel, the _raw flat field_ module does it:

1. Shoot the bare light in raw, with everything as in your scans: same camera, lens, aperture, distance and focus, same light, same LED powers. Only the exposure time can differ: shorten it if the bare light clips.
2. In _raw flat field_, choose this shot as the reference.
3. Copy the module to the whole roll, and to the shot of the film base too.

The center of the picture is left as it is, and the rest is brought to its level. The module blurs the reference, so that its dust and its noise don't end up in your pictures.

If you [merge three shots](#one-shot-or-three-under-rgb-light), do the same with the bare light: one shot per LED, merged the same way. The merged file is your reference, and each channel is corrected by the shot of its own LED.

This is no reason to neglect the light: a corner that got less of it is brought back to the right level, but keeps its noise.

### Set the camera

**Shoot raw, at the lowest ISO, in manual mode, and expose as much as you can without clipping any channel.** On a negative, nothing should be brighter than the unexposed film, so set the exposure on [the shot of the film base](#shoot-the-film-base-at-the-center-of-the-frame): just below clipping, on the raw histogram and not on that of the JPEG. On a slide, set it on the bare light, without any film: this is the zero of its densities, so it must not clip either.

What you gain is light: more photons, hence less noise in relation to the signal[^martinec]. And the dense parts of the film are where light is scarce. At 2 D above the base, 1 % of it is left.

**Keep the same settings for the whole roll**: exposure, aperture, power of the LEDs, white balance. The film base is then the same in every frame, and you set it once.

**Use a macro lens made for flat subjects.** Lenses for general use are not suited to such close focusing. FADGI asks for a flat field and for all colors to focus on the same plane, and puts the best aperture "one to two f stops from maximum aperture", to be found by testing[^fadgi]. Don't stop down much further. At 1:1, your lens lets in the light of an aperture two stops smaller than the one engraved on it: f/8 behaves as f/16, and diffraction softens the grain.

**Get the film flat and the camera parallel to it.** A small mirror laid in place of the film helps: the camera is parallel when the lens sees itself in the center of the frame. Do without glass if the film allows it, because glass brings dust and Newton's rings. If you need it, FADGI recommends anti-reflective glass rather than the old anti-Newton glass[^fadgi].

**Avoid vibrations**, with the electronic shutter or a delayed release.

## Take the shots

### One shot or three, under RGB light

If you light the three LEDs at once, each one [leaks into the channels of the others](#rgb-light-the-three-leds-together), and the layers get mixed again, this time in the camera.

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
Shoot the calibration with the **same LED powers** as the film. The leak depends on them. Only the exposure time can differ: LEDs leveled on the film base will probably clip on the bare light, and Ansel refuses overexposed calibration shots, so shorten it.
{{< /warning >}}

### Shoot the film base, at the center of the frame

To invert a negative, you need a picture of its film base. Not a strip of it on the side of an image: a shot of its own, one per roll, with the **unexposed film at the center of the frame**. All the densities of the roll are counted from it.

The place matters because [the light is never quite even](#light-it-evenly). In a corner, the base gets less light, so it looks denser than it is. If you measure it there without a flat field, all the densities of the roll come out too low, even those at the center of your pictures. A corner that is a third of a stop darker is enough to shift them by 0.10 D, when Cineon puts a black card at only 0.17 D above the base. Even with a flat field, the center is the safest place.

1. Take a piece of unexposed film from the same roll, developed with it.
2. Place it at the center of the frame and mask everything else. If all you have is the space between two pictures, center that.
3. Shoot it with the settings you use for the pictures: same light, same exposure, same aperture, same distance.
4. In _Negadoctor_, pick the _color of the film base_ on a small area at the center of this shot, then copy it to the roll.

For a slide, shoot the bare light source instead, not the film base. The tint of its base [belongs to the picture](#slides-white-light-or-rgb-with-the-right-film). Pick the bare light at the center too, since the corners get less light. The shot you made for the flat field will do, if it has the same exposure as your scans.

### Archive a measurement of the film

This goes for **color negatives as well as slides**. A scan under white light keeps what the film looks like, through the filters of one camera. A scan under narrow LEDs keeps a measurement of the film itself, close to the amount of each dye. The dyes of color films, negatives included, are not stable: Gschwind counts their life in years to decades[^gschwind]. The film will go on fading, but the measurement won't, and you can still work from it later, with better tools.

With color negatives, the scan which suits the print is also the one to keep. With slides, you have to choose between the look and the measurement.

**Black and white films** are simpler. One channel is enough, under the green LED alone or a white light. Silver outlives dyes, but it oxidizes and discolors with time[^gschwind]. Treat [chromogenic films and stained negatives](#films-that-are-not-made-of-silver-alone) as color ones, though.

For such an archive, the picture alone is not enough. Keep with it:

- the **raw files**, which hold the transmissions, and not only the inverted picture: once a negative is printed, the curve of the paper has crushed part of its densities,
- the **references**, without which nobody can turn these transmissions into densities: a shot of the bare light, and for a negative a shot of the unexposed film too, with the same LED powers,
- a **note** with the name of the film, the light and the peaks of its LEDs. The scan measures the film at three wavelengths, and not over the whole spectrum of the dyes: whoever opens the files later has to know which ones. For silver, write down whether the light was diffuse or directional, since it changes the densities you read.

### With a film scanner

A film scanner can replace the camera, as long as it scans the film as a positive: the film as it is, with no inversion and no correction.

**The raw mode is the safest**, if your software has one. The file then keeps what the scanner measured, with no inversion, no correction and no curve for the screen:

- **In VueScan**, choose the _Professional_ options. In the _Output_ tab, set _Raw file_ to _TIFF_ and _Raw file type_ to _48 bit RGB_. Leave _Raw output with_ on _Scan_, and _Raw save film_ and _Raw DNG format_ off[^vuescan].
- **In SilverFast**, choose the 48-bit _HDR_ raw format, and not _HDRi_, which adds an infrared channel[^silverfast].

**Without a raw mode**, scan the negative as if it were a slide, and turn off every correction, such as the levels, the contrast or the color restoration. Save a 16-bit TIFF, not a JPEG: in the dense parts of the film, 1.86 D above the base, a JPEG moves in steps of 0.02 D, ten times those of Cineon.

In every case, set the exposure on the unexposed film, then lock it for the whole roll. Scan [this base](#shoot-the-film-base-at-the-center-of-the-frame) too, with the same exposure.

In Ansel, the [_input color profile_](../../doc/views/darkroom/modules/input-color-profile.md) then depends on the file:

- **A file from the raw mode** looks very dark, and this is normal: its numbers are proportional to the light. Choose _linear Rec2020 RGB_. It is also the working profile of Ansel, so the three channels reach _Negadoctor_ without being mixed. Without this setting, Ansel takes a file with no profile for sRGB, and the densities come out about twice too large.
- **An ordinary TIFF** usually carries its own profile: the menu shows _embedded ICC profile_, and there is nothing to change. For a slide, prefer this file, because its colors need the profile.

In the list below, skip the _raw flat field_ step: in principle, a scanner image does not need it, because the scanner already calibrates itself on its own light.

We have not measured any film scanner. This advice comes from the documentation of the two programs, and from the way Ansel reads the files.

## Before you invert, in Ansel

- Turn on _raw flat field_, with [your shot of the bare light](#correct-the-rest-with-a-flat-field) as the reference.
- In the [_exposure_](../../doc/views/darkroom/modules/exposure.md) module, set the _black level correction_ to 0. Its default for raw files, -0.0002, is meant for digital photos and looks harmless. On our wedge, it cost up to 0.12 D in the densest step, for the reason seen above: it adds up.
- Disable every other module that changes the tones or the colors of the preview, whether Ansel turned it on by itself or a preset did. [_Filmic_](../../doc/views/darkroom/modules/filmic.md) and any other tone mapping: the module you invert with has to see the light of the film, not a picture of it. [_Highlight reconstruction_](../../doc/views/darkroom/modules/highlight-reconstruction.md): it is useless here, since nothing on the film should be clipped, and no bare light should show in the picture. [_Color calibration_](../../doc/views/darkroom/modules/color-calibration.md): it adapts the colors to the light of a digital photo, and would tint your print. You can keep [_Lens correction_](../../doc/views/darkroom/modules/lens-correction.md), but set its _vignetting_ to _no correction_: the flat field already takes care of it. You can turn on your creative modules again once the picture is inverted.
- Under white light, leave the [_input color profile_](../../doc/views/darkroom/modules/input-color-profile.md) on the matrix of your camera. The files merged from three shots carry their own, and need nothing. The LED correction needs a profile made of a matrix, and refuses the others.
- Use the same settings on the whole roll, then go to [_Negadoctor_](../../doc/views/darkroom/modules/negadoctor.md), starting with [the film base](#shoot-the-film-base-at-the-center-of-the-frame).

## In practice: your film from start to finish

Here is the whole path at a glance. Step 0, the scan, is everything above. The others happen in _Negadoctor_, and [the article on its new version](../../news/negadoctor-v2/index.md) explains what each control does.

```mermaid
---
title: "12) Steps from the scan to the print"
---
%%{init: {"themeCSS": ".flowchartTitleText { font-weight: bold; } .cluster-label { translate: -130px 0; } .spacer rect { x: -0.5px; width: 1px; fill: #666; stroke: none; }"}}%%
flowchart TD
    scan["Step 0: scan the roll<br/>and its film base,<br/>or the bare light for slides"]
    scan -->|Color negative| cn1
    scan -->|Black and white negative| bw1
    scan -->|Color slide| sl1

    subgraph film["Step 1: the film, once per roll"]
        cn1["Color of the film base"] --> cn2["Layer calibration,<br/>if you shot a gray chart"]
        bw1["Color of the film base"] --- bw2[" "]:::spacer
        sl1["Color of the bare light"] --> sl2["Light source and film,<br/>if your light is RGB"]
    end

    cn2 -->|Copy to the roll| cn3
    bw2 -->|Copy to the roll| bw3
    sl2 -->|Copy to the roll| sl3

    subgraph frame["Step 2: the frame"]
        cn3["White balance"] --> cn4["Black point"]
        bw3["Black point"]
        sl3["White point"]
    end

    cn4 --> cn5
    bw3 --> bw5
    sl3 --> sl5

    subgraph print["Step 3: the print"]
        cn5["Paper profile,<br/>then paper"] --> tune
        bw5["Multigrade paper,<br/>or none"] --> tune
        sl5["Cibachrome,<br/>or none"] --> tune
        tune["Auto tune print"] --> expo["Exposure"]
        expo --> grade["Paper grade, or contrast"]
    end

    grade --> hands["Step 4: dodge and burn"]
```

### Step 1: the film, once per roll

Open the picture of the film base, or that of the bare light for slides. In _film properties_, start with the _film stock_, because it decides which controls you get. Then use the color picker [**at the center of the scan**](#shoot-the-film-base-at-the-center-of-the-frame):

- **Color negative**: pick the _color of the film base_ on the unexposed film. This sets the _D min_, the zero from which all the densities of the roll are counted.
- **Black and white negative**: the same, with a single _D min_ instead of three.
- **Color slide (no inversion)**: pick the _color of the bare light_ on the light source, never on the film base. If you scan with an RGB light, also choose the _light source_, then the _film_.

For a color film, if you have [shot a gray chart, or two grays,](#think-of-it-when-you-shoot-the-film) on the roll, copy these settings to its picture, then open _layer calibration_ there and pick a _darker neutral_ and a _lighter neutral_. This measures the contrast of the three layers and removes the crossed casts, those where shadows go green while highlights go pink. Otherwise, leave it alone.

Then copy these settings to the rest of the roll. They only hold for frames scanned with the same settings as the film base, or the bare light.

### Step 2: the frame

In _corrections_:

- **Color negative**: use the _white balance_ picker on something neutral, a mid gray rather than a black, then the _black point_ picker on the shadows that should print black, not on the unexposed film.
- **Black and white negative**: go straight to the _black point_. There is no color to balance.
- **Color slide**: the _black point_ becomes a _white point_. Pick it on the whites. Use the _white balance_ only if there is a cast you want to remove, since the colors of a slide are already those of the picture.

The picker is only a start. If the shadows of the print, or the whites of a slide, don't suit you, drag the slider of the _black point_, or of the _white point_. It moves the level alone, so your white balance stays.

### Step 3: the print

In _print properties_, start with the paper:

- **Color negative**: choose the _paper profile_, then the _paper_.
- **Black and white negative**: in _print on_, choose a Multigrade paper, whose filter is set by the _paper grade_, or keep _None_ to print without a paper.
- **Color slide**: in _print on_, keep _None (the slide itself)_ to see it as on a light table, or choose a Cibachrome, the paper for slides. The grade is called _contrast_.

Then use [the wand](../../news/negadoctor-v2/index.md#the-wand), _Auto tune print_, on a highlight with detail. This is your work print. Now look at it, and adjust the exposure, then the grade, that is the contrast, to your taste. If you change the paper, use the wand again.

### Step 4: the hands

[Dodge and burn](../../news/negadoctor-v2/index.md#dodging-and-burning) what needs it. You're done.

<mark style="background-color: #ff00ff; color: #000">[image 3 à fournir : la même photo après chacune des étapes 1, 2, 3 et 4 (galerie sur 2 colonnes)]</mark>

## Think of it when you shoot the film

Two habits help a lot, and they happen long before the scan:

- **Photograph a gray scale once per roll**, lit by a single light. It does not have to be the light the film was made for, nor the light of all your pictures. The three layers of a color film don't have the same contrast, and this lets _Negadoctor_ measure it. Pick two grays well apart, but neither the black nor the white: on a chart shot on Portra 400, the black was off by up to 0.9 EV when we picked the white, and by 0.26 EV at most with two grays inside the scale. You don't need a whole scale, though: a dark gray and a light gray are enough, in the same light, as long as their tint does not change from one to the other. _Negadoctor_ only looks at what separates them, so a tint they share cancels out, but a difference in tint would pass for a difference between the layers. This is why a single neutral surface, partly lit and partly in the shade, does not work: the shade gets its light from elsewhere, from the blue sky for example, so its tint is different.
- **Keep some unexposed film for the base.** The simplest is to sacrifice one frame, shot with the lens cap on: it is large enough to fill the center of the scan. Otherwise, don't cut away the end of the roll or the space between frames. Mind the leader: the part that saw daylight when you loaded the camera is black, not clear.

## Test your own setup

You don't have to believe us. A step wedge will tell you what your own chain is worth.

1. Get one with known densities. The T2115 has 21 steps of 0.15 D, up to about 3 D[^stouffer]. Calibrated ones are more expensive and more accurate.
2. Scan it as you scan your film, with a mask along its edges.
3. Shoot the bare light with the same settings, and use it as a [flat field](#correct-the-rest-with-a-flat-field).
4. In a linear export, measure the average of the center of each step.
5. Take `-log10` of the result, subtract the value of the first step, and compare with the densities of the wedge.

If the points follow a straight line, then bend toward lower densities at the end, you have stray light, or a black level that is off. If the slope is wrong from the start, something in your chain is not linear: look for a tone curve.

Measure away from the edges. On ours, near the edges of the slit, the steps read up to 0.07 D denser than in the center.

And know what this test does not say. A silver wedge is gray: it tells you that each channel measures light properly, not that your three channels separate the dyes of a negative.

## Where the colors of a film come from

You can scan very well without reading this. It explains how the dyes make the colors, why color negatives are orange, and what is done about the defects of the dyes.

### Six colors from three dyes

In a color film, the dyes work by taking colors away from the white light. One or two of them are enough to make the six main colors:

{{< figure src="film-colors.svg" class="narrow-width" >}}<strong>13)</strong> The color film of <strong>2)</strong>, with one dye on the left, and two on the right. Each dye stops its color, and what is left mixes into the color you see. The dyes are drawn as if they were perfect, and without the orange mask.{{< /figure >}}

In a color negative, the orange mask changes how these colors look to the eye:

{{< figure src="film-negative-colors.svg" class="narrow-width" >}}<strong>14)</strong> The dyes of <strong>13)</strong> in a color negative, with the color of the object at the top. The dyes alone would give the opposite color: yellow for a blue object, cyan for a red one. But the couplers left in the magenta and cyan layers also stop some of the light: the yellowish ones narrow the blue arrow, and the reddish ones the green arrow. They are the orange mask, explained below. With them, yellow turns orange, and cyan turns green. This is computed for 1.5 D of each dye, on the film base of <strong>2)</strong>.{{< /figure >}}

### Why color negative films are orange

The orange of color negative films is a **mask**. Its color is in the film from the start, and development removes it where the dyes form. It is there because no dye is perfect. The magenta one should stop green only, but it also stops some blue, and the cyan one also stops some green and some blue. Left alone, this would spoil the colors of the print.

So the _couplers_, the substances in the emulsion that turn into dye, are given a color of their own: yellowish for those that make magenta, reddish for those that make cyan. A coupler loses this color when it turns into dye, and keeps it where the film was not exposed. The blue that the magenta dye stops in one place is therefore stopped by the unused coupler in another, and the layer stops about the same amount of it everywhere, whatever the picture[^kodakcolor].

Yellowish and reddish together make orange. The defects of the dyes are still there, but they have become more uniform, as if an orange filter were laid over the whole film. And a uniform filter is easy to take off: a lab does it with the filters of its enlarger, and _Negadoctor_ by dividing the scan by the film base. Slides have no such mask, although their dyes [have the same defects](#slides-and-prints-have-the-same-defects): they are made to be looked at directly, and a mask would turn their whites orange[^kodakguide][^pfaff].

You can see this mask at work in the curves that Kodak publishes for its Vision3 500T, a color negative film for cinema[^v3dyes]. In the blue, the magenta dye even goes a little below zero: where there is magenta, the film stops slightly _less_ blue than its bare base does, because the yellowish coupler is gone.

{{< plotly title=`**15)** the three dyes of Kodak Vision3 500T, each brought to 1 D at its peak and counted from the film base. The dashed lines are the magenta and cyan dyes without their mask, and the filled areas are what the mask makes up for. The dotted lines are the couplers of these two dyes where the film got no light, counted from the bare plastic. They stop light whatever dye is around them, and go away as their own dye forms. **16)** the film base. The vertical bands are the blue, green and red of Status M, stronger where they count more.` class="narrow-width" min-width="576px" src="dye-absorption.json" >}}

The dashed and dotted curves are estimated from other films and papers[^maskless] and from a Kodak patent of 1947[^coupler].
- At 450 nm, 1 D of magenta uses up about 0.13 D of yellowish coupler, or anything from 0.10 to 0.24 D depending on the dye we compare with: this leak is corrected.
- At 540 nm, 1 D of cyan uses up only about 0.04 D of reddish coupler, and still stops 0.09 D of green: this one is corrected in part. Take this second result as an order of magnitude, since it comes from a single dye, and an old one.

These two wavelengths are the peaks of the blue and the green of _Status M_, the standard that labs use to measure color negatives[^iso53]. Narrow LEDs peak elsewhere, so don't expect to read the same densities under them.

Here is what happens at three points of the film, for each of these two couplers. Point **a)** got no light, so all the coupler is still there. Point **c)** got a lot of it, which formed 1.5 D of dye, and point **b)** has half of that dye. The more dye there is, the less coupler is left, and the light that the dye stops by mistake takes its place.

{{< plotly title=`**17)** layer of Kodak Vision3 500T that makes the magenta dye, alone, in the blue. - **18)** the one that makes the cyan dye, alone, in the green.
-- The black line is everything the layer stops. In **b)** and **c)**, the dotted line repeats the coupler of **a)**, to show how much of it is gone.
-- The percentages are shares of the dye, not the amount of received light: with half the light, this film would still form almost as much dye.
-- The vertical bands are the blue and the green of Status M, stronger where they count more. The densities of blue and green at the top are computed over these whole bands.` class="narrow-width" min-width="576px" src="couplers-by-exposure.json" >}}

- In the blue, the layer that makes the magenta dye stops almost the same density with no dye at all or with a lot of it. If the coupler had no color, the blue would go from 0 to about 0.18 D instead. The balance is lost past 470 nm, where the magenta dye begins its real work, but this light counts little in the blue.

- In the green, the balance is not kept: the cyan dye adds more density than the coupler takes away, so the black line rises above the dotted one. As an order of magnitude, the mask makes up for about a quarter of this leak.

### Slides and prints have the same defects

None of this is special to negatives: the dyes of slides and color papers are not perfect either. In the three slide films and five papers behind the dashed magenta curve of **15)**, 1 D of magenta also stops about 0.1 D of blue, at 450 nm. When nothing makes up for these leaks, the colors of a print are duller. The blues, cyans and greens come out too dark, the reds, oranges and yellows too light, and some hues shift[^kodakcolor].

On a slide, the leaks count once. On a print from a negative, they count twice, in the film and then in the paper, and the mask only makes up for those of the film.

This mask was made for printing[^kodakguide]. A camera, a scanner or your eye does not read the film at the same wavelengths as the paper, so it does not get exactly the same correction.

Slides are not left without any help, though. Their couplers have no color, and are chosen to make dyes as pure as possible[^kodakguide]. And their layers act on each other: **while a layer develops, it holds back its neighbors**. This is the _interimage effect_[^interimage], already used against the leaks of the dyes in 1952.

- **In a slide**, where there is a lot of magenta, there is a little less yellow, and this makes up for part of the blue that the magenta stops by mistake.
- **In a color negative**, it can be added to the mask, with the same result[^pfaff].

All of this is over once the film is developed, so there is nothing to set for it in the software.

## What we don't know yet

- How much RGB light brings on color negatives, in figures. It would take a negative of a chart whose printing densities are known.
- How a color head does on a real negative. All we say about it is computed.
- How well a faded slide can be brought back from its densities in _Negadoctor_.
- How the CineStill and Cute New Design lights behave on a real target. Their corrections for slides are computed from their peaks.
- How much of this carries over to other cameras.

If you own one of these lights, a wedge or an IT8 target, your measurements are welcome.

[^kodakguide]: Eastman Kodak Company. _The Essential Reference Guide for Filmmakers_. [URL](https://www.kodak.com/content/products-brochures/Film/kodak-essential-reference-guide-for-filmmakers.pdf). The structure of a film and its dyes are on p. 29-32, the fog on p. 50, the orange mask and its absence from slides on p. 58-59, and the development on p. 141-142.

[^section]: This is an example computed from densities, not a measurement. The film base stops 0.13 D of red, 0.55 D of green and 0.95 D of blue on the color film, as on the Eastman film documented by Patterson[^patterson]. In each color, 0.13 D of it is the plastic and the fog, and the rest is the orange mask. The source does not separate the plastic from the fog: we assumed 0.04 D for the plastic, about what its two faces reflect, and 0.09 D for the fog, in the dye of each layer. On the black and white film, we assumed 0.20 D in all. The exposure then adds 0.4 D in **b)** and 1 D in **c)**, of silver or of each of the three dyes.

[^kodakcolor]: Eastman Kodak Company. _Exploring the Color Image_, publication H-188, 1996, p. 40-42. [URL](https://www.kodak.com/content/products-brochures/Film/Exploring-the-Color-Image.pdf). See also: Hanson, W. T. Color Correction with Colored Couplers. _Journal of the Optical Society of America_, vol. 40, no. 3, 1950, p. 166. [doi:10.1364/JOSA.40.000166](https://doi.org/10.1364/JOSA.40.000166)

[^v3dyes]: Eastman Kodak Company. _KODAK VISION3 500T Color Negative Film 5219 / 7219_, technical data H-1-5219t, July 2015. [URL](https://www.kodak.com/content/products-brochures/Film/VISION3-500T-Color-Negative-Film-7219-TECHNICAL-DATA.pdf). The curves of the figure are read from the drawing in this document.

[^maskless]: Kodak Ektachrome E100, read from the drawing of its data sheet, [publication E-4000](https://imaging.kodakalaris.com/sites/default/files/files/products/e4000_ektachrome_100.pdf), August 2018. Fujifilm Provia 100F, Velvia 100 and Crystal Archive Type II, Kodak Ektacolor Edge, Endura Premier, Portra Endura and Ultra Endura, digitized by Andrea Volpato in [spektrafilm](https://github.com/andreavolpato/spektrafilm), under license CC BY-SA 4.0. We brought the peak of each magenta dye to 1 D and to the wavelength of that of the negative, then subtracted the curve of the negative. The 0.13 D and the dashed magenta line of the figure are the median of the eight results.

[^coupler]: Vittum, Paul W., and Arnold, Rebecca J., Eastman Kodak Company. _Photographic Color Correction Using Colored Couplers_. US patent 2,428,054, September 30, 1947. [URL](https://patents.google.com/patent/US2428054A/en). We read the curves from the drawings. The cyan dye is curve E of fig. 4, whose coupler is all used up. It peaks at 678 nm, against 685 nm in the negative, while those of our eight films and papers peak too far away, between 630 and 660 nm. We took 0.18 D off it for the film underneath, then brought its peak to 1 D and to the wavelength of that of the negative. With 0.15 or 0.21 D instead of 0.18, the correction at 540 nm would be 0.06 or 0.03 D. The yellowish coupler is curve A of fig. 3. To separate the couplers of the film base, we assumed that the plastic and the fog stop 0.15 D at every wavelength, and that the reddish coupler stops ten times less blue than green, about as the magenta dye does without its mask. If it stopped no blue at all, the yellowish curve would peak at 0.72 D, and if it stopped three times more, at 0.61 D. In the green, the reddish curve would hardly change. This curve is what remains of the film base, so it holds anything else there may be in it.

[^pfaff]: Pfaff, Maurice, and Thomas, Regis, Eastman Kodak Company. _Color Image-Forming Photographic Reversal Element with Improved Interimage Effects_. US patent 4,729,943, March 8, 1988. [URL](https://patents.google.com/patent/US4729943A/en). It explains why a slide can't have a mask, and describes how a layer can hold back its neighbors.

[^interimage]: Hanson, W. T., and Horton, C. A. Subtractive Color Reproduction: Interimage Effects. _Journal of the Optical Society of America_, vol. 42, no. 9, 1952, p. 663-669. [doi:10.1364/JOSA.42.000663](https://doi.org/10.1364/JOSA.42.000663). We have not read this article, only what a Kodak patent says about it: Bent, Richard L., and Mowrey, Rowland G., Eastman Kodak Company. _Reversal Color Photographic Processes_. US patent 3,658,525, April 25, 1972. [URL](https://patents.google.com/patent/US3658525A/en). This patent also says that a layer which was held back makes more dye. That there is less yellow where there is a lot of magenta is what we deduce from it.

[^iso53]: American National Standards Institute. _Photography - Density Measurements - Part 3: Spectral Conditions_, ANSI/ISO 5-3-1995, ANSI/NAPM IT2.18-1996, table 4. [URL](https://law.resource.org/pub/us/cfr/ibr/001/aimm.it2.18.1996.pdf). The current edition is [ISO 5-3:2009](https://www.iso.org/standard/52915.html).

[^z119]: Eastman Kodak Company. _Processing Solutions and Their Effects_, first chapter of the manual of Process E-6, publication Z-119. [Copy](https://125px.com/docs/unsorted/kodak/z119-1.pdf)

[^parade]: This is computed for an imaginary picture in full sun, not measured on a scan, with the LEDs lit one at a time. The base is that of Eastman 5245. The densities follow the tones of Cineon, with the slopes that Patterson gives for each layer: 0.474, 0.592 and 0.627. The reflection is about 8 times brighter than a white sheet, which makes 1.8 D above the base in the blue. The noise of the camera is that of reading the sensor, 14.3 EV below clipping for the Nikon Z6 at ISO 100, from the noise profile of Ansel. The noise of light itself adds to it.

[^patterson]: Patterson, Richard. _Understanding Cineon_. First draft, Illusion Arts, October 2001. [Archived copy](https://web.archive.org/web/20160919050553/http://www.digital-intermediate.co.uk/film/pdf/Cineon.pdf). The base densities quoted are those of Eastman 5245, in Status M: 0.13 in red, 0.55 in green and 0.95 in blue.

[^kennel93]: Kennel, Glenn, and Snider, David. Gray-Scale Transformations of Digital Film Data for Display, Conversion, and Film Recording. _SMPTE Journal_, vol. 102, no. 12, December 1993, p. 1109-1119. [doi:10.5594/J01652](https://doi.org/10.5594/J01652)

[^papersens]: The curves of the paper come from its data sheet, Kodak's publication E-4070, digitized by Andrea Volpato in [spektrafilm](https://github.com/andreavolpato/spektrafilm), under license CC BY-SA 4.0.

[^colorhead]: This is computed, not measured. We took a halogen bulb at 3400 K behind a Schott KG3 glass, which protects the film from the heat and also takes a part of the deep red. The curves of the filters, those of a Durst head, and the setting of **4b)**, for a Kodak Portra 400 printed on Kodak Endura Premier, come from [spektrafilm](https://github.com/andreavolpato/spektrafilm), by Andrea Volpato. Behind the film base, this setting gives the three layers of the paper the same exposure to within 20 %. Without the filters, the red layer would get three times less than the green one. The film base is that of Kodak Vision3 500T, and the sensitivity of the Z6 is that of **8)**. With the filters out, its blue channel would be 2.6 times weaker than the red one.

[^headread]: This is computed, not measured, with the dyes and the film base of Kodak Vision3 500T, and the data of **4)** and **8)**. We took 130 as the maximum of the filters. At 170, the result is the same.

[^camsens]: This is computed for LEDs 25 nm wide, not measured on a scan. The sensitivity of our Nikon Z6 comes from Glenn Butcher's [ssf-data](https://github.com/butcherg/ssf-data). We made the same computation for 28 other cameras, measured in: Jiang, Jun, Liu, Dengyu, Gu, Jinwei, and Süsstrunk, Sabine. What is the space of spectral sensitivity functions for digital color cameras? _IEEE Workshop on Applications of Computer Vision_, 2013, p. 168-179. [doi:10.1109/WACV.2013.6475015](https://doi.org/10.1109/WACV.2013.6475015), [data](https://zenodo.org/records/3245883). Half of them would record at least 12 times less red at 695 nm than at 665 nm, and the green photosites of half of them would see at least 2.1 times more blue at 475 nm than at 455 nm, compared to the blue ones. Both sets of data are under license CC BY-NC-SA 4.0, and so is **8)**.

[^ledread]: This is computed, not measured. The dyes are those of Kodak Vision3 500T, shown again in **15)** with their mask, and the densities are averages over the whole band of each LED. The magenta curve goes a little below zero because of the [orange mask](#why-color-negative-films-are-orange). Under the color head of **4b)**, the paper of **7)** would read 0.77 D of yellow, 0.82 D of magenta and 0.89 D of cyan, and its strongest leak, also that of yellow into the green, would be 0.14 D. Its red layer is 18 times less sensitive than the green one, and 37 times less than the blue one, but this head gives much more red than blue. The figures of the LEDs hold when they are lit one at a time. When they are lit together, your camera [adds its own leaks](#one-shot-or-three-under-rgb-light).

[^talvala]: Talvala, Eino-Ville, Adams, Andrew, Horowitz, Mark, and Levoy, Marc. Veiling glare in high dynamic range imaging. _ACM Transactions on Graphics_, vol. 26, no. 3, 2007, article 37. [doi:10.1145/1276377.1276424](https://doi.org/10.1145/1276377.1276424). See also: McCann, John J., and Rizzi, Alessandro. Camera and visual veiling glare in HDR images. _Journal of the Society for Information Display_, vol. 15, no. 9, 2007, p. 721-730. [doi:10.1889/1.2785205](https://doi.org/10.1889/1.2785205)

[^zeiss]: Blahnik, Vladan, and Voelker, Benjamin. _About the reduction of reflections for camera lenses. How T\*-coating made glass invisible_. Carl Zeiss AG, March 2016. [URL](https://lenspire.zeiss.com/photo/app/uploads/2022/02/technical-article-about-the-reduction-of-reflections-for-camera-lenses.pdf). Zeiss sells coated lenses, but the reflectance of bare glass follows from its refractive index alone.

[^stouffer]: Stouffer Industries, _Transmission Step Wedges_. [URL](https://www.stouffer.net/TransPage.htm). Ours goes from 0.07 to 2.98 D, according to the manufacturer's measurements.

[^fadgi]: Federal Agencies Digital Guidelines Initiative. _Technical Guidelines for Digitizing Cultural Heritage Materials_, 3rd edition, May 2023. [URL](https://www.digitizationguidelines.gov/guidelines/digitize-technical.html). The 5000 K light table is in section 2.6.2, flare in 2.6.5, lighting in 2.6.6, and slides and negatives in chapter 3.

[^cielights]: International Commission on Illumination (CIE). Data of the standard illuminants [D65](https://doi.org/10.25039/CIE.DS.hjfjmt59), [D50](https://doi.org/10.25039/CIE.DS.etgmuqt5) and [A](https://doi.org/10.25039/CIE.DS.8jsxjrsn), the last one being the bulb, and of the [typical LED lamps](https://doi.org/10.25039/CIE.DS.vgssnyfg) LED-V2 and LED-B5, under the CC BY-SA 4.0 license. The color temperatures and the CRI come from publication CIE 015:2018, table 15, and we computed them again from the data. D65 and D50 are models: a real lamp only comes near them.

[^ledbands]: These are bell curves computed at the peaks of the table, not measurements. The makers of **a)**, **c)** and **d)** don't tell how wide their bands are, so we assumed 25 nm at half their height. The designer of **a)** only gives a range for green LEDs of this kind, 15 to 30 nm[^scanlight]. For **b)**, we read 25 nm for the red, and 27 nm for the green and the blue, on the plot mentioned in the table. Real bands trail a little further on their sides: on that plot, 4 % of the blue peak is left at 510 nm, between the blue and the green.

[^gschwind]: Gschwind, Rudolf. Restoration of Movie Films by Digital Image Processing. In _Preserve Then Show_, Danish Film Institute, 2002, p. 168-178. [URL](https://www.dfi.dk/files/docs/2018-01/RudolfGschwind.pdf)

[^chatterjee]: Chatterjee, Sreya, Trumpy, Giorgio, and Ruedel, Ulrich. Digital Unfading of Chromogenic Film Informed by Its Spectral Densities. _Heritage_, vol. 6, no. 4, 2023, p. 3418-3428. [doi:10.3390/heritage6040181](https://doi.org/10.3390/heritage6040181)

[^scanlight]: Whittaker, Jack. _A Better Light Source For Scanning Color Negative Film_. 2024, updated in 2026. [URL](https://jackw01.github.io/scanlight/). On choosing the light from the dyes of the film, see also: Trumpy, Giorgio, and Flueckiger, Barbara. Light source criteria for digitizing color films. _Colour and Visual Computing Symposium_, IEEE, 2015. [doi:10.1109/CVCS.2015.7274894](https://doi.org/10.1109/CVCS.2015.7274894)

[^callier]: Chavel, Pierre, and Lowenthal, Serge. Noise and coherence in optical image processing. I. The Callier effect and its influence on image contrast. _Journal of the Optical Society of America_, vol. 68, no. 5, 1978, p. 559. [doi:10.1364/JOSA.68.000559](https://doi.org/10.1364/JOSA.68.000559). Densities are measured under the diffuse geometry of ISO 5-2:2009.

[^xp2]: Ilford Photo, _XP2 Super, Technical Information_. [URL](https://www.freestylephoto.com/pdf/product_pdfs/ilford/Ilford_XP2.pdf)

[^herbst]: Herbst, Bob. _A Densitometer for Reading Pyro Negatives_. Unblinking Eye. [URL](https://unblinkingeye.com/Articles/Densi/densi.html). He gives the stain in stops, against a reading in ultraviolet: 2/3 of a stop more than in the blue channel, 1.5 stop more than in the green one. The 0.25 D is the difference between the two.

[^vuescan]: Hamrick Software. _VueScan Manual_, page [_Output Tab_](https://www.hamrick.com/vuescan/html/vuesc33.htm). Its raw files are linear with 16 bits per channel, but not with 8 bits. For the exposure, see [_How and Why to Lock Exposure when Scanning Film_](https://www.hamrick.com/vuescan/html/vuesc16.htm).

[^silverfast]: LaserSoft Imaging. _SilverFast 9 - First Steps_, March 2026, p. 15. [PDF](https://www.silverfast.com/download/docu/silverfast9firststeps_en_2026-03-05.pdf). In these formats, negatives stay negatives, every correction is turned off, and the numbers are linear.

[^martinec]: Martinec, Emil. _Noise, Dynamic Range and Bit Depth in Digital SLRs_, page 3, 2008, updated in 2010. [URL](https://homes.psd.uchicago.edu/~ejmartin/pix/20d/tests/noise/noise-p3.html)
