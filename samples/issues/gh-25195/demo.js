const D = Dashboards;
const T = D.DataTable;
const C = D.DataConnector.types;
const V = D.DataConverter.types;
const M = D.DataModifier.types;

async function reproduce() {
    const quoted = new C.CSV({csv: '"Last, First","He said ""hi"""\nDoe,1'});
    await quoted.load();
    const ranged = new C.CSV({
        csv: 'metadata\nignored\nName,Value\nA,1', startRow: 2
    });
    await ranged.load();
    const actual = {
        quoted: quoted.getTable().getColumnIds(),
        ranged: ranged.getTable().getColumnIds()
    };
    const expected = {quoted: ['Last, First', 'He said "hi"'], ranged: ['Name', 'Value']};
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
