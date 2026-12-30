# Magnetic Field Simulator

An interactive study of magnetic fields, through the light patterns they make in a thin film of ferrofluid.

- Live: https://kii-rin.github.io/Light/
- Related: Magnetic Orbitals, https://kii-rin.github.io/Magnetic-orbitals/ ([repository](https://github.com/kii-rin/Magnetic-orbitals))

## Background

A magnetic field cannot be seen, and it does not act on light directly. A thin layer of ferrofluid changes that. Ferrofluid is a suspension of iron-oxide nanoparticles, each about 10 nm across and coated so they do not clump, in oil. Diluted and sealed between two glass plates, it becomes clear enough for light to pass through.

Without a field, the particles point in random directions and the fluid scatters light evenly in every direction. A magnetic field lines the particles up into microscopic chains, like iron filings along the field. Each chain behaves like a thin cylinder: light that hits it is scattered into a cone around the chain's axis, at the same angle it arrived. The fluid becomes a diffraction grating whose shape is set, point by point, by the direction of the field.

Light from a source reaches the observer only from the points where the chains are tilted at exactly the right angle. Those points form bright lines, so the pattern encodes the field's direction in three dimensions:

- Directly over a pole the chains stand upright and send no light sideways, so the spot looks dark.
- The lines run across the field rather than along it, and lines from different light sources cross each other. Field lines never cross, so these lines show how the field acts on light (a magneto-optical effect), not the field lines themselves.
- The pattern changes when the observer or the light sources move, and it fades when the field is removed, as heat scatters the chains.

Timm A. Vanderelli invented the Ferrocell, a sealed ferrofluid cell that shows these patterns.

This project computes the patterns from first principles for arrangements of permanent magnets. Layouts can then be explored, compared and recorded without building each one.

## Method

Units are millimeters. The origin is at the center of the fluid layer, and z points toward the observer.

**Magnets.** Uniformly magnetized N52 magnets (remanence Br = 1.44 T) below the cell, with their pole faces parallel to the glass. Each magnet's center sits at depth z_c = H/2 + G + g, where H is the magnet height, G the gap and g the bottom glass.

- *Cylinders and rings.* Exact field after Derby & Olbert (2010). With ρ the distance from the axis, z the height above the magnet center, a the radius, b = H/2 and z± = z ± b:

  ```
  B_rho = (Br/pi) [ a+ C(k+,1,1,-1) - a- C(k-,1,1,-1) ]
  B_z   = (Br/pi) * a/(a+rho) * [ b+ C(k+,g^2,1,g) - b- C(k-,g^2,1,g) ]
  a± = a / sqrt(z±^2 + (rho+a)^2)      b± = z± / sqrt(z±^2 + (rho+a)^2)
  g  = (a-rho)/(a+rho)                 k± = sqrt( (z±^2 + (a-rho)^2) / (z±^2 + (a+rho)^2) )
  ```

  C(kc, p, c, s) is Bulirsch's generalized complete elliptic integral (Bulirsch, 1969). A ring is the outer cylinder minus the inner one.
- *Triangular magnets.* A uniformly magnetized magnet is equivalent to its two pole faces carrying opposite magnetic surface charge. The field of a flat polygonal face has a closed form: the solid angle the face subtends, plus a logarithmic term for each edge.
- *All magnets.* South-up magnets reverse the sign, and the fields of all magnets add.

**Needles.** At each point of the fluid the needle direction is t = B/|B|. The degree of alignment follows the Langevin function, L(x) = coth x − 1/x with x = |B|/B0.

**Light and observer.** LED k sits at (R cos φk, R sin φk, Z), with φk = φ0 + 2πk/N, or evenly spaced along a square frame. The observer sits at (0, 0, D). For a point P, d is the unit vector from the LED to P and o the unit vector from P to the observer. Inside the fluid each direction keeps its sideways component divided by the refractive index n (flat glass).

**Glow condition.** A needle scatters light into a cone around its own axis, at the angle the light arrived (Keller's cone; Tufaile et al., 2021). Point P is lit by LED k when

```
f(P) = o'·t − d'·t = 0
```

This is the same reflection test that published simulations use to reproduce photographs of real cells (Gardi & Snyder, 2024).

**Rendering.** The pattern is computed per pixel on the GPU from the exact field. Line width ≈ σ/|∇f| and brightness ∝ L are visual choices, not measured values. Lines are followed until L falls below 0.1 % (about 0.05 mT), far enough that the lines of the included designs close into loops. The view is fitted so every line ends inside the frame, 60–440 mm wide. Vector (SVG) output traces each line along the exact field and writes it as cubic curves accurate to 0.02 mm.

## Accuracy

- The field formulas are exact for ideal, uniformly magnetized magnets. They agree with the on-axis closed form and with the far-field dipole.
- Line positions depend only on geometry (magnet sizes and positions, H, G, g, LED positions, observer distance) and on n, not on magnet strength.
- For one LED over one magnet, the computed line is a circle to within 2–3 %, and egg-shaped when the LED is low, as observed in real cells.
- The main approximations are point-like LEDs and observer, the single-needle scattering model and the fluid's refractive index. Line width and brightness are not quantitative.

## Visual aids

Two features are aids to perception rather than physical quantities:

- **Sound.** A tone sounds when two glow lines touch and reconnect as the lights turn. This happens when a saddle point of f passes through zero, so the sound is computed from the same function as the picture. The tone itself (a singing bowl at 288 Hz) is an aesthetic choice.
- **Pulse.** A glow travels along the lines from the N faces toward the S faces, illustrating the direction of the field by the usual N→S convention. Static fields do not flow or pulse.

## Outputs

Patterns can be saved as PNG (up to 8192 px, optionally with a transparent background), as SVG with one group per pen color for plotters and cutters, and as looping MP4 video. A 1:1 placement template and a CSV of all magnet, LED and observer positions make it possible to rebuild a layout with a real cell.

## References

- T. A. Vanderelli, inventor of the original device. https://www.ferrocell.us/
- A. Tufaile and A. P. B. Tufaile, *Ferrocell and Magnetic Patterns* (2021). https://www.ferrocell.us/references/FerrocellBookApril2021.pdf
- A. Tufaile, M. Snyder, T. A. Vanderelli and A. P. B. Tufaile, "Jumping Sundogs, Cat's Eye and Ferrofluids," *Condensed Matter* 5, 45 (2020).
- A. Tufaile, M. Snyder and A. P. B. Tufaile, "Horocycles of Light in a Ferrocell," *Condensed Matter* 6, 30 (2021).
- L.-A. Gardi and M. Snyder, "Finding the Right Angles of a Ferrocell," *Preprints* (2024).
- N. Derby and S. Olbert, "Cylindrical magnets and ideal solenoids," *Am. J. Phys.* 78, 229 (2010).
- R. Bulirsch, "Numerical calculation of elliptic integrals and elliptic functions III," *Numer. Math.* 13, 305 (1969).

Video export uses [mp4-muxer](https://github.com/Vanilagy/mp4-muxer) by Vanilagy (MIT License).

## Notes

This is personal study material, shared freely. No rights are claimed: use it however you like. Ferrocell® is a trademark of its owner; this project is not affiliated with it.

The app is a single self-contained file (`index.html`). It can be installed as an app and works offline after the first visit.
