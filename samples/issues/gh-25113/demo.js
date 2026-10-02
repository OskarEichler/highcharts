async function reproduce() {
    const board = await Dashboards.board('container', {
        dataPool: {connectors: [{id: 'fixture', type: 'JSON',
            data: [['A'], [1]], firstRowAsNames: true}]},
        gui: {layouts: [{rows: [{cells: [{id: 'cell'}]}]}]},
        components: [{renderTo: 'cell', type: 'HTML',
            connector: {id: 'fixture'}, elements: []}]
    }, true);
    const component = board.mountedComponents[0].component;
    const connector = await board.dataPool.getConnector('fixture');
    // Let the initial mount and resize complete before changing the table.
    await new Promise(resolve => setTimeout(resolve, 50));
    const emit = component.emit;
    let destroyed = false;
    let callbacksAfterDestroy = 0;
    component.emit = function (event) {
        if (destroyed && event.type === 'tableChanged') {
            callbacksAfterDestroy++;
        }
        return emit.call(this, event);
    };
    connector.getTable().setCell('A', 0, 2);
    component.destroy();
    destroyed = true;
    await new Promise(resolve => setTimeout(resolve, 100));
    return {expectedCallbacksAfterDestroy: 0, callbacksAfterDestroy,
        scope: 'Instrumented emit invocation, not delivery to removed listeners',
        reproduced: callbacksAfterDestroy > 0};
}

document.getElementById('run').onclick = async function () {
    this.disabled = true;
    try {
        window.reproResult = await reproduce();
    } catch (error) {
        window.reproResult = {setupError: String(error)};
    }
    document.getElementById('result').textContent =
        JSON.stringify(window.reproResult, null, 2);
};
