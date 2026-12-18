<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/RangeFoundry/brand/v2.1.0/autolever/autolever-dark.svg"><img src="https://raw.githubusercontent.com/RangeFoundry/brand/v2.1.0/autolever/autolever-light.svg" width="320" alt="AutoLever"></picture></p>

# AutoLever

[![Sponsor](https://img.shields.io/badge/Sponsor-eikelandin-db61a2?logo=githubsponsors&logoColor=white)](https://github.com/sponsors/eikelandin)
[![CI](https://github.com/RangeFoundry/autolever/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/RangeFoundry/autolever/actions/workflows/ci.yml)
[![License: AGPL-3.0 code, CERN-OHL-S-2.0 hardware](https://img.shields.io/badge/license-AGPL--3.0%20code%20%2B%20CERN--OHL--S--2.0%20hardware-blue)](REUSE.toml)
[![Release](https://img.shields.io/github/v/release/RangeFoundry/autolever?sort=semver)](https://github.com/RangeFoundry/autolever/releases/latest)
[![Discord](https://img.shields.io/badge/Discord-join-5865F2?logo=discord&logoColor=white)](https://discord.gg/hUCSjDYNaa)

An air cylinder works the lever of your Lee APP reloading press for sizing and decapping. START cycles it until you press START again, and JOG cycles it only while you hold the button.

**Pre-release, October 2026.** Nothing has been built yet, the printed parts are not on MakerWorld yet, details will change.

For Lee APP owners (Classic or Deluxe) with compressed air at 7 to 10 bar and a 3D printer. A StamPLC controller and two sensors run the sequence; flash its firmware once over USB-C.

**Safety.** Use at your own risk. Moving parts can cause serious injury: before reaching in, unplug the power supply and release the air pressure. The box runs on 24 V DC from an enclosed external adapter, with no mains inside. E-STOP is not a safety-rated emergency stop. This is a DIY design whose safety has not been independently verified. Leave wiring to a qualified electrician, have the build checked before use and do not use it for priming.

## Build it

The [build guide](https://rangefoundry.github.io/autolever/) has the parts list and interactive [wiring](https://rangefoundry.github.io/autolever/wiring/) and [tubing](https://rangefoundry.github.io/autolever/tubing/) boards. To run it locally (Python 3.12 or later, Node.js and pnpm):

```sh
python -m venv .venv && .venv/bin/pip install -r requirements.txt
pnpm --dir site install && pnpm --dir site start
```

## Change it

Edit `data/*.yaml`, run `.venv/bin/python main.py` and commit both the YAML and the regenerated `data/buildguide.json`. Printable parts are in `cad/`, the firmware in `firmware/`.

CI runs its own pull request checks (`ci.yml`, `pr-title.yml`) instead of calling the shared `gates.yml` of LandinHaus/workflows, as the CI checklist in LandinHaus/workflows [`docs/ci-conventions.md`](https://github.com/LandinHaus/workflows/blob/main/docs/ci-conventions.md) asks. [RangeFoundry/.github#16](https://github.com/RangeFoundry/.github/issues/16) moves them to `gates.yml` after the docs pass.

## Community and license

Built by reloaders for reloaders, with AI as a tool.

| What | License |
|---|---|
| Code (firmware, scripts, tests, site templates), documentation and site text | [AGPL-3.0-or-later](LICENSE) |
| CAD sources and their renders (`cad/`, `site/static/assets/boxes/`) and the parts printed from them | [CERN-OHL-S-2.0](LICENSES/CERN-OHL-S-2.0.txt) |
| Guide, BOM and wiring data (`data/`) | [CC-BY-SA-4.0](LICENSES/CC-BY-SA-4.0.txt) |
| The AutoLever name and logos, which the site takes from [RangeFoundry/brand](https://github.com/RangeFoundry/brand) | [No open license](https://github.com/RangeFoundry/brand/blob/main/LICENSES/LicenseRef-Brand.txt) |

The firmware (`firmware/`) adds a [section 7 permission](LICENSES/LicenseRef-Espressif-WiFi-PHY-exception.txt) to link it with the binary-only Espressif Wi-Fi and PHY libraries and convey the result.

The device's web page shows the firmware version and links the source of that commit; `firmware/version.py` stamps both from git at build time. A changed firmware links its own source: the repository address is in `firmware/src/web.cpp`. The [BuildGuide](https://github.com/OpenReloading/BuildGuide) plugin bundles JointJS (MPL 2.0) and libavoid-js (LGPL 2.1+).
