import React from 'react';

const styles = `
.shutter-control {
    display: flex;
    flex-direction: column;
    gap: 8px;
    width: 100%;
    height: 100%;
    box-sizing: border-box;
    padding: 12px;
    border: 1px solid var(--shutter-divider);
    border-radius: 14px;
    background: var(--shutter-paper);
    color: var(--shutter-text);
    box-shadow: var(--shutter-shadow);
    font-family: Roboto, Arial, sans-serif;
}
.shutter-control__title {
    font-size: 14px;
    font-weight: 500;
    line-height: 20px;
    max-width: 100%;
    min-height: 0;
    overflow: hidden;
    text-overflow: ellipsis;
}
.shutter-control__actions { display: flex; flex: 1; min-height: 0; gap: 6px; align-items: flex-start; }
.shutter-control__button {
    display: flex;
    flex: 1;
    min-width: 0;
    height: 30px;
    align-items: center;
    justify-content: center;
    padding: 0;
    border: none;
    border-radius: 9px;
    color: var(--shutter-text);
    background: rgba(128, 128, 128, 0.07);
    background: color-mix(in srgb, var(--shutter-text-primary) 7%, transparent);
    cursor: pointer;
    transition: opacity 150ms ease, transform 100ms ease;
}
.shutter-control__button:active:not(:disabled) { transform: scale(0.94); }
.shutter-control__button:focus-visible { outline: 2px solid var(--shutter-accent); outline-offset: -3px; }
.shutter-control__button:disabled { opacity: 0.4; cursor: default; }
.shutter-control__icon { width: 20px; height: 20px; max-width: 65%; max-height: 65%; }
@media (prefers-reduced-motion: reduce) { .shutter-control__button { transition: none; } }
`;

export default class ShutterWidget extends window.visRxWidget {
    static getWidgetInfo() {
        return {
            id: 'tplShutterUpDown',
            visSet: 'vis-2-widgets-shutter',
            visSetLabel: 'shutter_set',
            visName: 'Shutter',
            visDefaultStyle: { width: 244, height: 120 },
            visDefaultGrid: { columns: 6, rows: 2 },
            visAttrs: [{
                name: 'common',
                fields: [
                    { name: 'widgetTitle', type: 'text', label: 'shutter_title' },
                    { name: 'titleWidth', type: 'dimension', label: 'shutter_title_width' },
                    { name: 'titleHeight', type: 'dimension', label: 'shutter_title_height' },
                    { name: 'upId', type: 'id', label: 'shutter_up_id', noInit: true, noSubscribe: true },
                    { name: 'stopId', type: 'id', label: 'shutter_stop_id', noInit: true, noSubscribe: true },
                    { name: 'downId', type: 'id', label: 'shutter_down_id', noInit: true, noSubscribe: true },
                ],
            }],
        };
    }

    getWidgetInfo() {
        return ShutterWidget.getWidgetInfo();
    }

    async sendCommand(id) {
        if (!id || this.props.editMode) return;
        try {
            await this.props.context.socket.setState(id, true);
        } catch (error) {
            console.error('Shutter command failed:', error);
        }
    }

    renderWidgetBody(props) {
        super.renderWidgetBody(props);
        const { upId, stopId, downId, widgetTitle, titleWidth, titleHeight } = this.state.rxData || {};
        const palette = this.props.context.theme?.palette;
        const button = (id, label, points) => React.createElement('button', {
            type: 'button',
            className: 'shutter-control__button',
            'aria-label': ShutterWidget.t(label),
            title: ShutterWidget.t(label),
            disabled: !id,
            onClick: () => void this.sendCommand(id),
        }, React.createElement('svg', {
            className: 'shutter-control__icon',
            viewBox: '0 0 24 24',
            fill: 'none',
            stroke: 'currentColor',
            strokeWidth: 2.2,
            strokeLinecap: 'round',
            strokeLinejoin: 'round',
            'aria-hidden': true,
        }, React.createElement('path', { d: points })));
        return React.createElement('div', {
            className: 'shutter-control',
            style: {
                '--shutter-paper': palette?.background?.paper || '#fff',
                '--shutter-text': palette?.text?.secondary || '#555',
                '--shutter-text-primary': palette?.text?.primary || '#222',
                '--shutter-divider': palette?.divider || 'rgba(0, 0, 0, 0.12)',
                '--shutter-accent': palette?.primary?.main || '#1976d2',
                '--shutter-shadow': palette?.mode === 'dark'
                    ? 'inset 0 1px 0 rgba(255, 255, 255, 0.04)'
                    : '0 1px 2px rgba(16, 24, 40, 0.06)',
            },
        },
            React.createElement('style', null, styles),
            React.createElement('div', {
                className: 'shutter-control__title',
                style: { width: titleWidth || undefined, height: titleHeight || undefined },
                title: widgetTitle || ShutterWidget.t('shutter_set'),
            }, widgetTitle || ShutterWidget.t('shutter_set')),
            React.createElement('div', { className: 'shutter-control__actions' },
                button(upId, 'shutter_up', 'M12 19V5 M6 11l6-6 6 6'),
                button(stopId, 'shutter_stop', 'M5 5h14v14H5z'),
                button(downId, 'shutter_down', 'M12 5v14 M6 13l6 6 6-6')));
    }
}
