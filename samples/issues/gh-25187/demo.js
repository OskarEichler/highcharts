const D = Dashboards;
const T = D.DataTable;
const C = D.DataConnector.types;
const V = D.DataConverter.types;
const M = D.DataModifier.types;

async function reproduce() {
    const connector = new C.JSON({
        columnIds: {id: ['id'], score: ['metrics', 'score']},
        data: [{id: 1, metrics: {score: 5}}, {id: 2}],
        firstRowAsNames: false
    });
    let actual;
    try {
        await connector.load();
        actual = connector.getTable().getColumns();
    } catch (error) {
        actual = String(error);
    }
    return {expected: 'missing score represented as a missing cell (proposed behavior)',
        actual, reproduced: typeof actual === 'string'};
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
