const D = Dashboards;
const T = D.DataTable;
const C = D.DataConnector.types;
const V = D.DataConverter.types;
const M = D.DataModifier.types;

async function reproduce() {
    const connector = new C.HTMLTable({dataTables: [
        {columns: {value: [0, false, true]}}
    ]});
    const actual = connector.converter.export(connector, {
        firstRowAsNames: true, useMultiLevelHeaders: true
    });
    document.getElementById('container').innerHTML = actual;
    return {expected: 'a visible 0 subheader and false body cell', actual,
        reproduced: !actual.includes('>0<') && !actual.includes('>false<')};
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
