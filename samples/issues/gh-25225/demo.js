async function reproduce() {
    const chart = Highcharts.chart('container', {
        chart: {type: 'column', animation: false,
            options3d: {enabled: true, alpha: 10, beta: 10, depth: 100}},
        plotOptions: {column: {grouping: false, depth: 40, groupZPadding: 0}},
        series: [{data: [1]}, {data: [2]}]
    });
    const actual = chart.series.map(s => s.points[0].shapeArgs.z);
    return {expected: [0, 40], actual,
        reproduced: actual[0] === 1 && actual[1] === 42};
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
