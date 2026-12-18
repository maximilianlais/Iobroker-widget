# VIS 2 shutter widget

A VIS 2 widget with up and down arrow buttons for a shutter. Each button writes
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
shutter. Each button is disabled until its corresponding state is configured.
The states must accept a `true` command; this widget does not support devices
that instead require a numeric position or a different command value. Check
your shutter adapter's documentation and test the controls in runtime mode.
