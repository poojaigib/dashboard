import { convertFunctionalAreaName } from './utils.js';

//Function to create tooltip
export function createTooltip_dev(node, projectName, testSuiteName, pass, fail, skip, percentage,currentStage, build_status) {

    node.on('mousemove', function () {
        var mousePos_dev = currentStage.getPointerPosition();
        var tooltip_dev = null;

        if (build_status == "") {
            var tooltip_dev_width = Math.max(testSuiteName.length+8, projectName.length+18);
            tooltip_dev_width = Math.max(10 * tooltip_dev_width, 150) * screenScale/10;
            tooltipLayer_dev.destroyChildren();

            // Define tooltip lines and their formatting
            const tooltipLines = [
                {
                    text: ' Functional Area: ' + convertFunctionalAreaName(projectName),
                    fill: 'white',
                },
                {
                    text: ' Suite: ' + convertFunctionalAreaName(testSuiteName),
                    fill: 'white',
                },
                {
                    text: ' Pass: ' + pass,
                    fill: '#77e695',
                },
                {
                    text: ' Fail: ' + fail,
                    fill: '#eb4b36',
                },
                {
                    text: ' Skip: ' + skip,
                    fill: '#b2b8b4',
                },
                {
                    text: ' Percentage: ' + percentage + '%',
                    fill: '#b2b8b4',
                }
            ];

            const lineHeight = 30;
            let showBelow = true;
            if ((mousePos_dev.y - 160) < 0) {
                showBelow = false;
            } 

            for (let i = 1; i <= tooltipLines.length; i++) {
                const line = tooltipLines[i-1];
                let yOffset = showBelow ? ((i-tooltipLines.length) * lineHeight) - 5 : ((i - 1) * lineHeight) +10 ;
                tooltip_dev = new Konva.Label({
                    x: mousePos_dev.x,
                    y: mousePos_dev.y + yOffset,
                    opacity: 0.85,
                    visible: true,
                    id: 'label'
                });
                tooltip_dev.add(
                    new Konva.Tag({
                        fill: 'black',
                        pointerDirection: showBelow ? 'down' : 'up',
                        pointerWidth: (showBelow && i==tooltipLines.length)||(!showBelow && i==1)? 10 : 0,
                        pointerHeight: 10,
                        lineJoin: 'round'
                    })
                );

                tooltip_dev.add(
                    new Konva.Text({
                        text: line.text,
                        fontSize: 14,
                        padding: 8,
                        width: tooltip_dev_width,
                        fill: line.fill
                    })
                );

                tooltipLayer_dev.add(tooltip_dev);
            }
        } 
        else{
            var tooltip_dev_width = Math.max(build_status.length+8, projectName.length+18);
            tooltip_dev_width = Math.max(10 * tooltip_dev_width, 150) * screenScale/10;
            tooltipLayer_dev.destroyChildren()
            //ToolTip Line for Build Status:
            tooltip_dev = new Konva.Label({
                x: mousePos_dev.x,
                y: mousePos_dev.y - 30,
                opacity: 0.85,
                visible: true,
                id: 'label'
            });

            tooltip_dev.add(
                new Konva.Tag({
                    fill: 'black',
                    pointerDirection: 'down',
                    pointerWidth: 0,
                    pointerHeight: 10,
                    lineJoin: 'round'
            }));
        
            tooltip_dev.add(
                new Konva.Text({
                    text: ' Functional Area: ' + convertFunctionalAreaName(projectName),
                    fontSize: 14,
                    padding: 10,
                    width: tooltip_dev_width,
                    fill: 'white'
                }));

            tooltipLayer_dev.add(tooltip_dev);

            //ToolTip for Build Status Line 2:
            tooltip_dev = new Konva.Label({
                    x: mousePos_dev.x,
                    y: mousePos_dev.y,
                    opacity: 0.85,
                    visible: true,
                    id: 'label'
                });

            tooltip_dev.add(
                new Konva.Tag({
                    fill: 'black',
                    pointerDirection: 'down',
                    pointerWidth: 10,
                    pointerHeight: 10,
                    lineJoin: 'round'
                }));
        
                
            tooltip_dev.add(
                new Konva.Text({
                    text: ' Status: ' + build_status,
                    fontSize: 14,
                    padding: 10,
                    width: tooltip_dev_width,
                    fill: 'white'
                }));

            tooltipLayer_dev.add(tooltip_dev);
        }

        currentStage.add(tooltipLayer_dev);
        tooltipLayer_dev.batchDraw();
    });
    
    node.on('mouseout', function () {
        currentStage.clear();
        layer_dev.draw();
    });
}

//Tooltips to denote the differnet sectors
export function createTooltip_dev_sectors(node, sectorName, currentStage) {

node.on('mousemove', function () {
    var mousePos_dev = currentStage.getPointerPosition();
    var tooltip_dev = null;

    console.log(node)
    var tooltip_dev_width = Math.min(15 * sectorName.length, 350)
    tooltipLayer_dev.destroyChildren()

    tooltip_dev = new Konva.Label({
        x: mousePos_dev.x + 5,
        y: mousePos_dev.y ,
        opacity: 0.85,
        visible: true,
        id: 'label'
    });

    tooltip_dev.add(
        new Konva.Tag({
            fill: 'black',
            pointerDirection: 'down',
            pointerWidth: 10,
            pointerHeight: 10,
            lineJoin: 'round'
    }));

    tooltip_dev.add(
        new Konva.Text({
            text: sectorName,
            fontFamily: '"Segoe UI", Arial, sans-serif',
            fontSize: 14,
            padding: 10,
            width: tooltip_dev_width,
            fill: 'white'
        }));

    tooltipLayer_dev.add(tooltip_dev);	

    currentStage.add(tooltipLayer_dev);
    tooltipLayer_dev.batchDraw();
});

node.on('mouseout', function () {
    currentStage.clear();
    layer_dev.draw();
});
}
