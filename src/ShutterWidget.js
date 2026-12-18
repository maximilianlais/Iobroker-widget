import React from 'react';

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
        const button = (id, label, arrow) => React.createElement('button', {
            type: 'button',
            'aria-label': ShutterWidget.t(label),
            title: ShutterWidget.t(label),
            disabled: !id,
            onClick: () => void this.sendCommand(id),
            style: { flex: 1, height: '100%', fontSize: '1.5em', cursor: id ? 'pointer' : 'default' },
        }, arrow);
        return React.createElement('div', {
            style: { display: 'flex', width: '100%', height: '100%', gap: 4 },
        }, button(upId, 'shutter_up', '↑'), button(downId, 'shutter_down', '↓'));
    }
}
