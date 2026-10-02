const D = Dashboards;
const T = D.DataTable;
const C = D.DataConnector.types;
const V = D.DataConverter.types;
const M = D.DataModifier.types;

async function reproduce() {
    const pool = new D.DataPool({connectors: [
        {id: 'data', type: 'CSV', csv: 'x\n1'}
    ]});
    await pool.getConnector('data');
    await pool.setConnectorOptions({id: 'data', type: 'CSV', csv: 'x\n2'}, true);
    const actual = pool.getConnectorIds();
    return {expected: ['data'], actual, reproduced: !actual.includes('data')};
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
