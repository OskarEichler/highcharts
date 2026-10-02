const D = Dashboards;
const T = D.DataTable;
const C = D.DataConnector.types;
const V = D.DataConverter.types;
const M = D.DataModifier.types;

async function reproduce() {
    const ordinary = new T({columns: {x: [1, 2, 3]}});
    const typed = new T({columns: {x: new Float64Array([1, 2, 3])}});
    ordinary.deleteRows(1, 99);
    let actual;
    try {
        typed.deleteRows(1, 99);
        actual = Array.from(typed.getColumn('x'));
    } catch (error) {
        actual = String(error);
    }
    return {expected: ordinary.getColumn('x'), actual,
        reproduced: JSON.stringify(actual) !== JSON.stringify(ordinary.getColumn('x'))};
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
