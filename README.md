# VIS 2 shutter widget

A VIS 2 widget with up, stop, and down buttons for a shutter. Each button writes
`true` to its configured ioBroker command state.

## Installation

Requires ioBroker VIS 2 version 2.20 or newer and Node.js 22.19 or newer.
Install this repository as a custom adapter from GitHub in ioBroker Admin.
The adapter builds the widget during installation; restart VIS 2 and reload
the editor after installation.

For local development, run `npm install` and `npm run build`. The generated
widget files are in `widgets/vis-2-widgets-shutter/`.

## Configuration

Add **Shutter** from the **Shutter** widget set in the VIS 2 editor. Select the
writable boolean **Up command state** and **Down command state** for your
shutter, and optionally a **Stop command state**. Each button is disabled until
its corresponding state is configured.
The states must accept a `true` command; this widget does not support devices
that instead require a numeric position or a different command value. Check
your shutter adapter's documentation and test the controls in runtime mode.

Set **Name** to change the title; leaving it empty uses the translated default.
**Name width** and **Name height** optionally adjust the title area (for example
`120px` or `80%`). Resize the entire widget using the VIS 2 editor; in a
section, its size follows the section's grid cells.

Die Beschriftungen erscheinen auf Deutsch, wenn VIS 2 auf Deutsch eingestellt
ist. Der **Name** und seine **Breite** und **Höhe** können in den
Widget-Einstellungen angepasst werden. Die Größe des gesamten Widgets wird im
VIS-2-Editor beziehungsweise über die Rasterzellen des Abschnitts eingestellt.
Für die Stopp-Kachel kann zusätzlich der Datenpunkt **Datenpunkt für Stopp**
konfiguriert werden. Die Auf-, Stopp- und Ab-Schaltflächen orientieren sich am
Design der Standard-Relativ-Kachel.
