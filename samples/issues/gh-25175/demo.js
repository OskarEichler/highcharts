const D = Dashboards;
const T = D.DataTable;
const C = D.DataConnector.types;
const V = D.DataConverter.types;
const M = D.DataModifier.types;

async function reproduce() {
    const cursor = new D.DataCursor();
    const table = new T({columns: {'a,b': [1], a: [2], b: [3]}});
    let actual = 0;
    cursor.addListener(table.id, 'hover', () => {
        actual++;
        if (actual === 1) {
            cursor.emitCursor(table, {type: 'range', columns: ['a', 'b'],
                firstRow: 0, lastRow: 1, state: 'hover'});
        }
    });
    cursor.emitCursor(table, {type: 'range', columns: ['a,b'],
        firstRow: 0, lastRow: 1, state: 'hover'});
    return {expected: 2, actual, reproduced: actual !== 2};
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
