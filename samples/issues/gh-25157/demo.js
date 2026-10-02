const D = Dashboards;
const T = D.DataTable;
const C = D.DataConnector.types;
const V = D.DataConverter.types;
const M = D.DataModifier.types;

async function reproduce() {
    const data = [['name', 'A', 'B'], ['value', 1, 2]];
    const before = JSON.stringify(data);
    const connector = new C.JSON({
        orientation: 'columns', firstRowAsNames: true, data
    });
    await connector.load();
    const after = JSON.stringify(data);
    return {expected: JSON.parse(before), actual: data,
        output: connector.getTable().getColumns(),
        reproduced: before !== after};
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
