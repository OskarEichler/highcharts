const D = Dashboards;
const T = D.DataTable;
const C = D.DataConnector.types;
const V = D.DataConverter.types;
const M = D.DataModifier.types;

async function reproduce() {
    const input = 'R[2]C[3]';
    let actual;
    try {
        actual = Highcharts.Formula.parseFormula(input, false);
    } catch (error) {
        actual = String(error);
    }
    return {input, expected: 'relative row offset 2 and column offset 3',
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
