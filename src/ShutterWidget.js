import React from 'react';

const styles = `
.shutter-control {
    display: flex;
    gap: 5px;
    width: 100%;
    height: 100%;
    box-sizing: border-box;
    padding: 5px;
    border: 1px solid rgba(255, 255, 255, 0.12);
    border-radius: 16px;
    background: linear-gradient(145deg, #303f53, #141d2a);
    box-shadow: 0 8px 18px rgba(10, 19, 32, 0.3), inset 0 1px rgba(255, 255, 255, 0.1);
}
.shutter-control__button {
    display: flex;
    flex: 1;
    min-width: 0;
    align-items: center;
    justify-content: center;
    padding: 0;
    border: 1px solid rgba(255, 255, 255, 0.12);
    border-radius: 11px;
    color: #e8f4ff;
    background: linear-gradient(145deg, #455d77, #29394e);
    box-shadow: inset 0 1px rgba(255, 255, 255, 0.14), 0 2px 5px rgba(0, 0, 0, 0.2);
    cursor: pointer;
    transition: background 150ms ease, transform 150ms ease, box-shadow 150ms ease;
}
.shutter-control__button:hover:not(:disabled) {
    background: linear-gradient(145deg, #6284a6, #38526d);
    box-shadow: inset 0 1px rgba(255, 255, 255, 0.2), 0 3px 9px rgba(43, 149, 230, 0.3);
}
.shutter-control__button:active:not(:disabled) { transform: translateY(1px); }
.shutter-control__button:focus-visible { outline: 2px solid #80caff; outline-offset: -3px; }
.shutter-control__button:disabled { opacity: 0.4; cursor: default; }
.shutter-control__icon { width: 24px; height: 24px; max-width: 65%; max-height: 65%; }
@media (prefers-reduced-motion: reduce) { .shutter-control__button { transition: none; } }
`;

export default class ShutterWidget extends window.visRxWidget {
    static getWidgetInfo() {
        return {
            id: 'tplShutterUpDown',
            visSet: 'vis-2-widgets-shutter',
            visSetLabel: 'shutter_set',
            visName: 'Shutter',
            visDefaultStyle: { width: 120, height: 60 },
            visAttrs: [{
                name: 'common',
                fields: [
                    { name: 'upId', type: 'id', label: 'shutter_up_id', noInit: true, noSubscribe: true },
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
        const { upId, downId } = this.state.rxData || {};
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
        return React.createElement('div', { className: 'shutter-control' },
            React.createElement('style', null, styles),
            button(upId, 'shutter_up', 'M12 19V5 M6 11l6-6 6 6'),
            button(downId, 'shutter_down', 'M12 5v14 M6 13l6 6 6-6'));
    }
}
