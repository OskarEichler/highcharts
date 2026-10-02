async function reproduce() {
    const chart = Highcharts.chart('container', {
        chart: {animation: false},
        series: [{type: 'treegraph', animation: false,
            dataLabels: {enabled: false},
            marker: {symbol: 'rect', lineWidth: 0, height: 20},
            data: [{id: 'root', marker: {width: 100}},
                {parent: 'root', id: 'leaf', marker: {width: 20}}]}]
    });
    const point = chart.series[0].points[1];
    const actual = point.shapeArgs.x + point.shapeArgs.width;
    return {expectedRightEdge: chart.plotWidth, actualRightEdge: actual,
        gap: chart.plotWidth - actual,
        reproduced: Math.abs(chart.plotWidth - actual) > 10};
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
