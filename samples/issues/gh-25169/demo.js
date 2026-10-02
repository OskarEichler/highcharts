const D = Dashboards;
const T = D.DataTable;
const C = D.DataConnector.types;
const V = D.DataConverter.types;
const M = D.DataModifier.types;

async function reproduce() {
    const json = {majorDimension: 'COLUMNS', values: [
        ['name', 'A'], ['value', 1]
    ]};
    const before = JSON.stringify(json.values);
    new V.GoogleSheets({beforeParse: value => value}).parse({json});
    return {expected: JSON.parse(before), actual: json.values,
        reproduced: before !== JSON.stringify(json.values)};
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
