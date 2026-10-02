const D = Dashboards;
const T = D.DataTable;
const C = D.DataConnector.types;
const V = D.DataConverter.types;
const M = D.DataModifier.types;

async function reproduce() {
    const modifier = new M.Range();
    const table = new T({columns: {x: [1, 2, 3]}});
    let actual;
    try {
        actual = modifier.benchmark(table, {iterations: 1});
    } catch (error) {
        actual = String(error);
    }
    return {expected: 'one timing value, without throwing',
        actual, sourceAfter: table.getColumns(),
        reproduced: typeof actual === 'string'};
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
