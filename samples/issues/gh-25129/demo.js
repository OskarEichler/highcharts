const D = Dashboards;
const T = D.DataTable;
const C = D.DataConnector.types;
const V = D.DataConverter.types;
const M = D.DataModifier.types;

async function reproduce() {
    const pool = new D.DataPool();
    let first;
    try {
        await pool.getConnector('missing');
    } catch (error) {
        first = String(error);
    }
    const actual = await Promise.race([
        pool.getConnector('missing').then(() => 'resolved', () => 'rejected'),
        new Promise(resolve => setTimeout(() => resolve('pending after 250 ms'), 250))
    ]);
    return {expected: 'rejected', actual, first,
        reproduced: actual === 'pending after 250 ms'};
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
