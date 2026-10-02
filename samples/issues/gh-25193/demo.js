const D = Dashboards;
const T = D.DataTable;
const C = D.DataConnector.types;
const V = D.DataConverter.types;
const M = D.DataModifier.types;

async function reproduce() {
    const connector = new C.CSV({csv: 'Name,Note\nA,"first\nsecond"\nB,end'});
    await connector.load();
    const actual = connector.getTable().getRows();
    const expected = [['A', 'first\nsecond'], ['B', 'end']];
    return {expected, actual,
        reproduced: JSON.stringify(actual) !== JSON.stringify(expected)};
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
