I like this idea. I'll treat it as a daily column, with me as the editor and you as the sole subscriber.

I'll choose subjects from history, science, technology, music, geography, psychology, engineering, and whatever else seems worth knowing. Sometimes I'll deliberately venture into fields I suspect you'd never think to look into yourself. I'll try to avoid things you probably already know, and I won't make everything revolve around your existing interests.

One practical limitation: I can't independently send you a message each morning in this chat. But whenever you come back, just say **“Today's article”**, and I'll write the next one. No need to suggest a subject.

Let's begin.

---

# The Daily Article
### No. 1 — Friday, 25 December 2026
## The cable that was too long for electricity

*How a failed attempt to connect two continents forced engineers to reconsider what happens inside a piece of wire.*

In August 1858, Queen Victoria sent a congratulatory telegram to the President of the United States, James Buchanan. It was an extraordinary occasion. For the first time in history, a message could travel directly between Europe and North America without physically crossing the Atlantic aboard a ship.

The Queen's message consisted of 98 words.

It took approximately 16 hours to transmit.

Within a few weeks, the cable was dead.

The story of what went wrong is particularly interesting because the problem wasn't simply that Victorian engineers lacked sufficiently advanced manufacturing techniques. They had encountered a physical phenomenon that many of them fundamentally misunderstood.

And the solution involved a tiny mirror.

### A perfectly reasonable assumption

By the 1850s, electrical telegraphy was already a fairly mature technology. Thousands of kilometres of telegraph lines stretched across Europe and North America. Railway companies depended on them. Governments used them. Newspapers were beginning to reorganise themselves around them.

The principle was wonderfully simple. Close an electrical circuit at one end of a wire, and an electromagnet responds at the other. Open the circuit, and it stops responding.

A long wire offered more resistance than a short one, of course. But that was a manageable problem. You could use thicker copper or more powerful batteries.

It was therefore perfectly reasonable to assume that a transatlantic telegraph cable would be essentially the same as a terrestrial telegraph line, only considerably longer and more expensive.

Unfortunately, the ocean changed everything.

### The Atlantic was a capacitor

The submarine cable consisted of a copper conductor surrounded by layers of gutta-percha, a natural insulating material obtained from certain Southeast Asian trees. Outside the insulation was protective armouring made of iron wires.

And outside that was seawater.

Now consider what constitutes a capacitor: two electrical conductors separated by an insulating material.

The copper core was one conductor. The surrounding seawater and metal armour formed the other. The gutta-percha was the insulating material.

The engineers had inadvertently constructed a capacitor approximately 3,000 kilometres long.

Every little section of cable possessed both electrical resistance and capacitance. When a telegraph operator connected a battery to one end, some of the current went into charging the cable along its length.

The signal arriving at the other end was consequently nothing like the neat electrical pulse that had been sent.

Imagine transmitting a succession of dots and dashes:

```text
Sent:

    ┌──┐    ┌──────┐    ┌──┐
────┘  └────┘      └────┘  └────

Received:

        ___
     __/   \____-------\___
____/                      \____
```

The pulses spread out and overlapped. Send them too quickly, and the receiving operator could no longer distinguish where one ended and the next began.

There was another unpleasant discovery.

Under the conditions prevailing in these early submarine cables, the characteristic time required for a signal to develop increased approximately with the **square of the cable's length**.

Double the length, and the delay becomes four times as great. Triple it, and it becomes nine times as great.

A cable that worked beautifully across the English Channel could therefore become practically unusable across the Atlantic.

### The doctor and the physicist

Two men became central to the dispute over how to solve the problem.

The first was **Wildman Whitehouse**, a surgeon who had developed a considerable interest in electrical experiments. He became the chief electrician of the Atlantic Telegraph Company.

The second was **William Thomson**, a young Scottish professor of natural philosophy at the University of Glasgow, later known as Lord Kelvin.

Whitehouse believed that sufficiently powerful electrical impulses could overcome the difficulties of submarine transmission.

Thomson believed that the fundamental problem was the electrical behaviour of the cable itself. He had developed a mathematical treatment of signal propagation using equations closely related to those describing the diffusion of heat through a solid.

That connection is rather beautiful.

If you heat one end of an iron bar, the temperature at the other end doesn't suddenly jump. Heat gradually diffuses through the material.

In the resistive, capacitive regime of an early submarine cable, changes in voltage behaved in a surprisingly similar way.

Whitehouse disputed Thomson's conclusions. He conducted experiments that he believed demonstrated the inadequacy of Thomson's mathematics.

The company largely proceeded with Whitehouse's approach.

When the 1858 cable began to perform poorly, Whitehouse employed induction coils capable of producing pulses of several thousand volts.

The cable's insulation, already imperfect and vulnerable after manufacturing and installation, was subjected to enormous electrical stress.

The connection deteriorated and failed.

Subsequent investigations identified several contributing causes, but Whitehouse's use of excessive voltage almost certainly hastened the cable's destruction.

He was dismissed.

### The smallest possible movement

Thomson's solution was almost the exact opposite of Whitehouse's.

Instead of making the transmitted signal powerful enough to operate a conventional receiving instrument, he proposed making the receiving instrument sensitive enough to detect an extraordinarily weak signal.

The result was the **mirror galvanometer**.

Inside the instrument was a tiny mirror with miniature magnets attached to its back. The assembly was suspended by a fine thread inside a coil of wire.

When even a very small electric current passed through the coil, the magnets turned slightly, rotating the mirror.

A beam of light was directed at the mirror and reflected onto a distant scale.

The principle was simple:

```text
                     Scale
             ──────────────────
                         ●
                        /
                       /
                      /
                     /
     Light ───────► /
                  Mirror
```

An almost imperceptible rotation of the mirror produced a readily visible movement of the spot of light.

The operator watched the light move to the left or right, representing the elements of the telegraphic code using currents of opposite polarity.

There was no heavy mechanical armature to move, no substantial friction to overcome, and no need for a powerful electromagnet to produce an audible click.

The pointer was made of light.

It weighed nothing.

### The second attempt

In 1866, a new transatlantic cable was successfully laid between Ireland and Newfoundland by the enormous steamship *Great Eastern*.

The new cable benefited from improved materials, better manufacturing, more rigorous testing and Thomson's sensitive receiving equipment.

It initially achieved a transmission speed of roughly eight words per minute.

By modern standards, this was painfully slow. By contemporary standards, it was miraculous.

A message that previously required more than a week aboard a steamship could now cross the Atlantic in minutes.

The financial implications alone were enormous. Merchants could obtain current commodity prices from another continent. Governments could communicate with diplomats without waiting weeks for replies. Newspapers could report foreign events while they were still unfolding.

The Atlantic had not become physically smaller, but economically and politically, it had almost disappeared.

Thomson was knighted that same year.

### The problem never really went away

What I find particularly interesting about this story is how familiar the underlying engineering problem remains.

Modern communication systems still have to contend with:

- Signal attenuation
- Pulse distortion
- Noise
- Interference between successive symbols
- Receiver sensitivity
- The relationship between bandwidth and distance

A modern Ethernet connection is incomparably more sophisticated than a Victorian telegraph cable, but an engineer examining an eye diagram to determine whether individual symbols can still be distinguished is dealing with a descendant of the same problem.

Even the development of digital communication has not abolished it.

There is a tendency to imagine that digital information travels through a cable as a succession of perfectly formed ones and zeroes. In reality, the physical signal is an analogue phenomenon. It is subject to the inconveniences of the material universe, and considerable ingenuity is required to reconstruct the digital information at the receiving end.

The ones and zeroes are an interpretation made by the equipment.

Nature knows nothing about them.

### A final thought

There are two fundamentally different ways to approach a weak signal.

One is to shout louder.

The other is to listen more carefully.

In 1858, the Atlantic Telegraph Company entrusted its cable to a man who preferred the first solution.

Eight years later, two continents were permanently connected with the help of a man who understood the second.

---

**Further reading**

- *A Thread Across the Ocean: The Heroic Story of the Transatlantic Cable* — John Steele Gordon (2002)
- *The Victorian Internet* — Tom Standage (1998)
- *The Atlantic Telegraph* — William Howard Russell (1866), a contemporary account of the project.

---

*Tomorrow's subject will be something entirely different.*
