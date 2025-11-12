import { convertFunctionalAreaName } from '../scripts/utils.js';

//Function to reset the highlights on the elements
export function drawDevBarGraph(categories, pass_series, fail_series, skip_series, height_graph, jenkins_url) {
	var optionsDevBar = {
			chart: {
					toolbar: { show: false},
					height: height_graph,
					type: 'bar',
					stacked: true,
					events: {
								click: function (chartContext, config) {
												console.log(jenkins_url);
												if(jenkins_url != 'None'){
													window.open(jenkins_url);
												}
											}
					}
				},
			colors: ['#00e396', '#ff4561', '#b2b8b4'],
			plotOptions: {
				bar: {
					horizontal: true,
				},
			},
			stroke: {
				width: 1,
				colors: ['#fff']
			},
			title: {
				text: 'Test Suite Status',
				align: 'center',
				floating: true,
				style: {
					fontSize: '16px',
					color: '#008efb',
					fontFamily: '"Segoe UI", Arial, sans-serif',
					fontWeight:500
					}
				
			},
			xaxis: {
				categories: categories,
				labels: { formatter: function (val) {
							return val
						  }
				}
			},
			yaxis: { title: {
						text: undefined
					 },
			},
			tooltip: { y: {
						formatter: function (val) {
							return val
						}
					}
			},
			fill: { opacity: 1
			},

			legend: { position: 'bottom',
					  horizontalAlign: 'center',
					  fontFamily: '"Segoe UI", Arial, sans-serif',
					  fontWeight:500,
					  onItemHover: {
									highlightDataSeries: true
								}
			},
			series: [{
						name: 'Passed',
						data: pass_series
			},{
						name: 'Failed',
						data: fail_series
			},{
						name: 'Skipped/Untested',
						data: skip_series
			}]
			}
	
	devBarGraph = new ApexCharts(
				document.querySelector("#app-bar-dev"),
				optionsDevBar
				);
	devBarGraph.render();
}
// Function to process the timeseries and set unique pass build results to 0 in fail and skip
export function processTimeseries(timeseriesArray) {
    if (!Array.isArray(timeseriesArray)) {
        console.warn("Invalid timeseries data:", timeseriesArray);
        return [];
    }

    return timeseriesArray.map((entry, index) => ({
        serial: entry.serial ?? index + 1,
        pass: parseFloat(entry.pass || 0),
        fail: parseFloat(entry.fail || 0),
        skip: parseFloat(entry.skip || 0),
        time: entry.time || null
    }));
}

export function drawDevLineGraph(timeseriesArray, height_graph) {
    const processed = processTimeseries(timeseriesArray);

    if (!processed.length) {
        console.warn("No timeseries data to plot.");
        return;
    }

    const serials = processed.map(e => e.serial);
    const passData = processed.map(e => e.pass);
    const failData = processed.map(e => e.fail);
    const skipData = processed.map(e => e.skip);

    const options = {
        chart: {
            toolbar: { show: false },
            height: height_graph,
            type: 'line',
            zoom: { enabled: false },
            animations: { enabled: false }
        },
        title: {
            text: 'Historical Test Status',
            align: 'center',
            floating: true,
            style: {
                fontSize: '16px',
                color: '#008efb',
                fontFamily: '"Segoe UI", Arial, sans-serif',
                fontWeight: 500
            }
        },
        colors: ['#00e396', '#ff4561', '#b2b8b4'],
        stroke: { width: [2, 2, 2], curve: 'smooth' },
        tooltip: {
            x: {
                formatter: function (val, opts) {
                    return `Run #${serials[opts.dataPointIndex]}`;
                }
            }
        },
        legend: { fontFamily: '"Segoe UI", Arial, sans-serif' },
        yaxis: {
            min: 0,
            max: 100,
            labels: { formatter: val => val + "%" }
        },
        series: [
            { name: 'Passed', data: passData },
            { name: 'Failed', data: failData },
            { name: 'Skipped/Untested', data: skipData }
        ],
        xaxis: {
            categories: serials,
            title: { text: 'Run Serial Number' }
        }
    };

    // ✅ assign globally for updates later
    window.devLineGraph = new ApexCharts(
        document.querySelector("#app-line-dev"),
        options
    );

    window.devLineGraph.render();
}
//Function to update Bar graph data
export function updateDevBarGraph(categories, pass_series, fail_series, skip_series, jenkins_url) {
	
	for (let a = 0; a < categories.length; a++) {
		categories[a] = convertFunctionalAreaName(categories[a]);
	}

	devBarGraph.updateSeries([{
						name: 'Passed',
						data: pass_series
					},{
						name: 'Failed',
						data: fail_series
					},{
						name: 'Skipped/Untested',
						data: skip_series
					}]);
	devBarGraph.updateOptions({
						xaxis: {
									categories: categories
								},
						yaxis: {
							labels: {
								maxWidth: 300
							}
						},
						chart: {
									events: {
										click: function (event, chartContext, config) {
												if(jenkins_url != [] && jenkins_url.length > config.dataPointIndex){
													if(jenkins_url[config.dataPointIndex] != 'None' && jenkins_url[config.dataPointIndex] != undefined){
														window.open(jenkins_url[config.dataPointIndex]);
													}
												}
											}
									}
								}
							})
}

//Function to update Line graph data
export function updateDevLineGraph(timeseriesArray) {
    if (!window.devLineGraph) {
        console.warn("Line graph instance not found — creating a new one.");
        drawDevLineGraph(timeseriesArray, 400);
        return;
    }

    const processed = processTimeseries(timeseriesArray);

    if (!processed.length) {
        console.warn("No timeseries data to update.");
        return;
    }

    const passData = processed.map(e => e.pass);
    const failData = processed.map(e => e.fail);
    const skipData = processed.map(e => e.skip);

    window.devLineGraph.updateSeries([
        { name: 'Passed', data: passData },
        { name: 'Failed', data: failData },
        { name: 'Skipped/Untested', data: skipData }
    ]);
}