const D = Dashboards;
const T = D.DataTable;
const C = D.DataConnector.types;
const V = D.DataConverter.types;
const M = D.DataModifier.types;

async function reproduce() {
    const table = new T({columns: {x: [1, 2, 3]}});
    await new M.Range({start: 0, end: 0}).modify(table);
    const actual = table.getModified().getRowCount();
    return {expected: 0, actual, reproduced: actual !== 0};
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
