---
title: Introduction
hide: [navigation, toc]
---

<div class="hero-label">Pre-release, October 2026</div>

# AutoLever: pneumatic drive for the Lee APP

!!! danger "Safety"

    --8<-- "safety.md"

An air cylinder works the lever of your Lee APP press for sizing and decapping. START cycles it until you press START again; JOG cycles it only while you hold the button. An M5Stack StamPLC controller and two sensors run the sequence.

[Start with the BOM](bom.md){ .md-button .md-button--primary } [Wiring](wiring.md){ .md-button }

!!! warning "Status"

    Nothing has been built yet, the printed parts are not on MakerWorld yet, details will change. The StamPLC firmware and wiring have passed their automated tests only; the bench check on the real unit is still open. The [relay edition](relay.md) is a deprecated prototype with four relays and a timer: do not start a new build from it.

## What it does

- **Automatic cycling.** Press START once for continuous out-and-back strokes. Press it again to stop after the current stroke.
- **JOG control.** With automatic mode off, hold JOG to cycle. Release it to stop.
- **Free at rest.** The cylinder vents when the valve is off, so you can move the lever by hand.
- **Cycle monitoring.** A stroke that takes longer than the jam time (15 s, set between 2 and 120 s on the web page) stops the press, in automatic mode and in JOG, until you press A. Both sensors on at once is a sensor fault.
- **Pressure trip.** The pressure switch cuts power to the valves at 6 bar.
- **Cycle counter.** The display and the web page show the cycles, kept across power-off.
- **Web page.** The StamPLC opens its own Wi-Fi and joins your home network; the page shows the state and sets the jam time. Password and address are on the info screen.
- **24 V throughout.** An enclosed external power supply powers the controls.

## At the controls

POWER and the three buttons under the display:

1. **POWER** on.
2. **A** (START/STOP) starts and stops automatic cycling.
3. **B** (JOG) jogs while held.
4. **C** (INFO) shows the info screen. Held for 2 s, it opens updates over Wi-Fi for 10 minutes ([Update it](#update-it)).

After a stop or trip:

- **E-STOP** cuts the power to the valves (the StamPLC stays on and shows the fault). Twist to release.
- **Supply fault.** It clears itself when the power is back.
- **Jam or sensor fault.** Press A, also when E-STOP or the pressure switch tripped in between.
- **JOG.** Release it after any stop or trip. A held JOG never starts the press; release it and press it again.

Check the printed handle adapter for cracks before each session.

## What you’ll need

- A Lee APP (Classic preferred; Deluxe also works).
- A compressed-air supply at 7 to 10 bar.
- The parts in the [BOM](bom.md).
- Printed parts: handle adapter, control box and yellow E-STOP ring.
- A computer with [PlatformIO](https://platformio.org/) to flash the StamPLC (project folder `firmware/` in the repository).

## Print it

All parts in PETG or ASA.

| Part | Settings |
|---|---|
| Handle adapter | 6 walls, 40% infill |
| Control box | 15–20% infill; the base and lid fit on a 256 mm bed |
| E-STOP ring | Yellow |

!!! danger "Safety"

    --8<-- "safety-short.md"

## Build it

1. Print the parts and gather the components from the [BOM](bom.md).
2. Mount the press, cylinder, valve and filter-regulator on a board. Clamp the handle adapter onto the press lever.
3. Follow the [Wiring](wiring.md) and [Tubing](tubing.md) guides to connect everything.
4. Flash the StamPLC, set the sensors and test at low pressure ([Flash and test it](#flash-and-test-it)).

## Flash and test it

Run the commands in `firmware/`, with the StamPLC on USB-C.

1. Flash the bench image:

        pio run -e bench -t upload

    It shows BENCH and all eight inputs live, and A, B and C toggle relays 1, 2 and 3. All relays switch off by themselves once one has been on for 10 s, and while input 3 or 4 is off.

2. Set the sensors with air disconnected: POWER on, move the rod by hand.
3. Flash the press firmware:

        pio run -e stamplc -t upload

4. Test with air at 2 bar using JOG before trying START.

## Update it

Later updates go over Wi-Fi, once the press firmware is on the StamPLC (the bench image has none).

1. Stop the press: the update is closed while it runs, jogs or shows a fault.
2. Hold C for 2 s until it beeps. The info screen shows **Update open** for 10 minutes.
3. Run the upload in `firmware/`, with the password from the **Pass** line.

```sh
PLATFORMIO_UPLOAD_FLAGS=--auth=PASSWORD pio run -e stamplc -t upload --upload-port autolever.local
```

This form is for Linux and macOS shells. In PowerShell, run `$env:PLATFORMIO_UPLOAD_FLAGS="--auth=PASSWORD"` once in the session, then the same `pio` command without the prefix.

If it does not go through:

- **PlatformIO warns that it switched to `espota`.** That is expected.
- **`autolever.local` is not found.** Use the address on the **Home** line. When Home shows `-`, join the StamPLC's own Wi-Fi (the **Wi-Fi** line) and use `192.168.4.1`.
- **A firewall asks.** Allow it: the StamPLC connects back to your computer during the upload.
- **The update fails or the press does not start.** USB-C stays the recovery path: flash the press firmware as in [Flash and test it](#flash-and-test-it).

<div class="change-it" markdown>

## Change it

Edit `data/*.yaml`, regenerate `data/buildguide.json` with `main.py` and commit both. Printable parts are in `cad/`.

    python -m venv .venv && .venv/bin/pip install -r requirements.txt
    .venv/bin/python main.py
    .venv/bin/mkdocs serve

</div>
