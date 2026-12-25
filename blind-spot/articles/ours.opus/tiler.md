**The three I would give almost anyone:** spaced repetition and the forgetting curve, Bayes' theorem, and survivorship bias. All out.

# Why ice gets in its own way

Suppose a calm, snow-free bay on Näsijärvi has just frozen, and the air stays at the same temperature below zero. After some days, the ice is 10 cm thick. **Will the next 10 cm take the same time, twice as long, or something else?** Pick an answer before reading on.

## Where the freezing happens

New ice forms at the bottom, where the water is already at 0 °C. To freeze, it must give off heat, about 334 kJ per kilogram, without getting any colder ([enthalpy of fusion](https://en.wikipedia.org/wiki/Enthalpy_of_fusion)).

That heat has one main way out: up through the ice. So the ice is both the product and the obstacle. Twice the thickness means half the heat flow, and half the growth rate.

Josef Stefan published a theory of this in 1891, applied to polar ice ([original paper, in German](https://doi.org/10.1002/andp.18912780206)). In its simplest form:

**thickness grows with the square root of time**, or, turned around, **time grows with the square of thickness**.

Twice as thick takes four times as long in total. If the first 10 cm took T days, 20 cm takes 4T, so the second 10 cm alone took 3T. Was that your guess?

*Think: how long would 30 cm take in total, and how much of that is the last 10 cm?*

## Now add snow

What matters is resistance: thickness divided by thermal conductivity. Ice conducts at roughly 2.2 W/mK. Snow varies a lot with density, but take 0.2.

Then 5 cm of snow resists heat like 55 cm of ice. Put it on 10 cm of ice, and the heat must cross the equivalent of 65 cm. Growth drops to about 10/65, less than a sixth of the bare-ice rate.

*Think: two bays had the same frost, but one was swept by wind. What do you expect under your drill, and why?*

## Where the model breaks

The simple law assumes that the ice surface is as cold as the air. With thin ice it isn't, so real early growth is slower than predicted ([Ashton, 1989](https://doi.org/10.1029/WR025i003p00564)). Currents, thaws and slush that freezes on top also change things. Leppäranta's [book on lake freezing](https://doi.org/10.1007/978-3-642-29081-7) covers the full picture.

So use this to understand ice, never to decide whether it will carry you. That still takes a drill and a measurement.

## The same shape on your job site

You know thick screeds dry disproportionately slowly. Once the surface has dried, moisture from deeper down must travel through the material above it. The deeper the wet zone, the longer the path and the weaker the flow.

Heat moving through ice and moisture moving through a slab are different things, but both follow the same pattern: flow equals difference divided by resistance. For diffusion, this is [Fick's law](https://en.wikipedia.org/wiki/Fick%27s_laws_of_diffusion). It gives the same rule of thumb: **time scales with the square of the distance**.

Real screed is messier, because cement binds some of the water, and conductivity changes as it dries. The square law tells you which way to be suspicious, while the moisture reading decides.

*Think: a customer says, "It's only twice as thick, so give it twice as long." How would you explain the mistake in two sentences, using ice?*

## The principle to keep

When a process must work through its own result, it slows itself down. When you meet something like this, ask:

1. What has to move?
2. What does it have to pass through?
3. Does that barrier grow as the process continues?

If the barrier stays the same, as with a fixed layer of insulation, the square law doesn't apply.

I wrote the sources from memory and haven't opened the links today, so tell me if one fails. The [Stefan problem](https://en.wikipedia.org/wiki/Stefan_problem) page is a good starting point, though it gets mathematical quickly.

## Three questions

Use the simple model.

1. Bare ice reaches 12 cm after 9 days of steady frost. On which day, counted from the start, does it reach 24 cm?
2. You have 15 cm of ice under 3 cm of snow, with the conductivities above. How many centimetres of bare ice would give the same total resistance?
3. A slab that can dry only from the top takes 40 days. If an identical slab could dry equally from both top and bottom, how many days would it take?

Send me your answers with a line of reasoning for each. If they come easily, the next article goes a step harder. If one trips you up, we start from there.
