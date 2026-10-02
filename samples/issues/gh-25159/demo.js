const D = Dashboards;
const T = D.DataTable;
const C = D.DataConnector.types;
const V = D.DataConverter.types;
const M = D.DataModifier.types;

async function reproduce() {
    const converter = new V.CSV();
    converter.parse({csv: 'oldA,oldB\n1,2'});
    const actual = converter.parse({csv: '3,4', firstRowAsNames: false});
    return {expected: {'0': [3], '1': [4]}, actual,
        reproduced: Object.hasOwn(actual, 'oldA')};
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
