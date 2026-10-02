async function reproduce() {
    const chart = Highcharts.chart('container', {
        chart: {animation: false},
        series: [{type: 'packedbubble', animation: false, data: [1, 1, 1, 1],
            layoutAlgorithm: {initialPositions: 'circle',
                initialPositionRadius: 50, enableSimulation: false,
                maxIterations: 0, splitSeries: false}}]
    });
    const point = chart.series[0].points[1];
    const actual = Math.atan2(point.plotY - chart.plotHeight / 2,
        point.plotX - chart.plotWidth / 2);
    return {expectedAngle: 2 * Math.PI / 5, actualAngle: actual,
        reproduced: Math.abs(actual - 1) < 0.01};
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
