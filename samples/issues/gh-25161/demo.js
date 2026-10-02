const D = Dashboards;
const T = D.DataTable;
const C = D.DataConnector.types;
const V = D.DataConverter.types;
const M = D.DataModifier.types;

async function reproduce() {
    const actual = new V.CSV().parse({
        csv: 'a;b\n1;2', itemDelimiter: ';'
    });
    return {expected: {a: [1], b: [2]}, actual,
        reproduced: JSON.stringify(actual) !== '{"a":[1],"b":[2]}'};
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
