import { updateDevBarGraph, updateDevLineGraph } from './graphs.js';
import { convertFunctionalAreaName } from '../scripts/utils.js';

//Function to reset the highlights on the elements
export function ResetHighlight(selected_index_to_reset,elementalNode){
	var getLayers_dev = elementalNode.getStage().getChildren();
	if(getLayers_dev.length > 0 ) {
		var getChildrens_dev = getLayers_dev[0].getChildren(function(node){
								return node.getId().includes(selected_index_to_reset+'wedge');
							});

		for(var xy = 0; xy < getChildrens_dev.length; xy++) {
			getChildrens_dev[xy].stroke('white');
			getChildrens_dev[xy].strokeWidth(1);
		}

		var getTextChild_dev = getLayers_dev[0].getChildren(function(node){
								return node.getId().includes(selected_index_to_reset+'TextDev');
							});

		getTextChild_dev.fill("black");

		//Set the central circle back to normal font
		var getChildrens_dev = getLayers_dev[0].getChildren(function(node){
								return node.getId().includes(selected_index_to_reset+'circleDev');
							});

		for(var xy = 0; xy < getChildrens_dev.length; xy++) {
			getChildrens_dev[xy].stroke('white');
			getChildrens_dev[xy].strokeWidth(1);
		}

		var getTextChild_dev = getLayers_dev[0].getChildren(function(node){
								return node.getId().includes(selected_index_to_reset+'circleTextDev');
							});

		getTextChild_dev.fill("black");

		elementalNode.getLayer().draw();
		//layer_dev.draw();
	}
}

	//Function to set the highlights on the elements
export function SetHighlight(selected_index, currentStage, suiteResults){
	var getLayers_dev = currentStage.getChildren();
	if(getLayers_dev.length > 0 ) {
		var getChildrens_dev = getLayers_dev[0].getChildren(function(node){
							return node.getId().startsWith(selected_index+'wedge');
							});	
		for(var xy = 0; xy < getChildrens_dev.length; xy++) {
			getChildrens_dev[xy].stroke('#008efb');
			getChildrens_dev[xy].strokeWidth(3);
		}

		var getTextChild_dev = getLayers_dev[0].getChildren(function(node){
								return node.getId().startsWith(selected_index+'TextDev');
							});

		getTextChild_dev.fill("#008efb");

		//Get the central circle if exists for the rotation counter
		var getChildrens_dev = getLayers_dev[0].getChildren(function(node){
								return node.getId().includes(selected_index+'circleDev');
							});

		for(var xy = 0; xy < getChildrens_dev.length; xy++) {
			getChildrens_dev[xy].stroke('#008efb');
			getChildrens_dev[xy].strokeWidth(4);
		}

		var getTextChild_dev = getLayers_dev[0].getChildren(function(node){
								return node.getId().includes(selected_index+'circleTextDev');
							});

		getTextChild_dev.fill("#008efb");

		//Update Bar Graph data based on the project selected
		dev_x = []; 
		dev_pass = [];
		dev_fail = [];
		dev_skip = [];
		dev_url = [];

		for (var a = 0; a < suiteResults['suite'].length ; a++) {
			dev_pass[a] = 0;
			dev_fail[a] = 0;
			dev_skip[a] = 0;
			dev_url[a] = "";
			var suiteString = JSON.stringify(suiteResults['suite'][a]);
			if(suiteString.includes('testIsRunning'))
				dev_x[a] = "Test in Progress";
			else if(suiteString.includes('incompleteBuild'))
				dev_x[a] = "Setup Missing";
			else if(suiteString.includes('buildIsInProgress')) 
				dev_x[a] = "Installation in Progress";
			else if(suiteString.includes('ABORTED') || suiteString.includes('FAILURE')) 
				dev_x[a] = "Installation Failed";
			else if(suiteString.includes('NOT RUN')) 
				dev_x[a] = "Not Yet Run";
			else if(suiteResults['suite'][a]['name'] != undefined){
				dev_x[a] = suiteResults['suite'][a]['name'];
				dev_pass[a] = suiteResults['suite'][a]['pass'];
				dev_fail[a] = suiteResults['suite'][a]['fail'];
				dev_skip[a] = suiteResults['suite'][a]['skip'];
				dev_url[a] = suiteResults['suite'][a]['url'];
			}
			else
				dev_x[a] = "Not Yet Run";
		}

		//updateLeftSideHeadingDev();
		updateRightSideHeadingDev(suiteResults['name']);
		updateDevBarGraph(dev_x, 
						  dev_pass, 
						  dev_fail, 
						  dev_skip, 
						  dev_url);
		updateDevLineGraph(timeseries[data[env_selector]['env']][data[env_selector]['result'][build_selector]['project'][selected_index]['name']]['pass'],
						   timeseries[data[env_selector]['env']][data[env_selector]['result'][build_selector]['project'][selected_index]['name']]['fail'],
						   timeseries[data[env_selector]['env']][data[env_selector]['result'][build_selector]['project'][selected_index]['name']]['skip']);
		
		//var currentLayer = stage.getLayer();
		//currentLayer.draw();
		//layer_dev.draw(); 
	}
}

//Function update right-side heading
export function updateRightSideHeadingDev(rightheading) {
	// Add label to the right side
	var rightStageLabel = new Konva.Stage({
					container: 'Dev-RightSideTitle',
					width: $("#Dev-RightSide").width(),
					height: 50 * screenScale/9
	});

	var rightlayer = new Konva.Layer();

	var simpleText = new Konva.Text({
		x: rightStageLabel.width() / 2,
		y: 15 * screenScale/9,
		text: 'Functional Area: ' + convertFunctionalAreaName(rightheading),
		fontSize: 25 * screenScale/9,
		fontFamily: '"Segoe UI", Arial, sans-serif',
		fill: '#008efb'
	});

	// to align text in the middle of the screen, we can set the
	// shape offset to the center of the text shape after instantiating it
	simpleText.offsetX(simpleText.width() / 2);
	
	rightlayer.add(simpleText);
	rightStageLabel.add(rightlayer);
}

//Function update Left-side heading
export function updateLeftSideHeadingDev() {
	// Add label to the right side
	var leftStageLabel = new Konva.Stage({
					container: 'Dev-LeftSideTitle',
					width: $("#Dev-LeftSideContainer").width(),
					height: 50 * screenScale/9
	});

	var leftlayer = new Konva.Layer();

	var simpleText = new Konva.Text({
		x: leftStageLabel.width() / 2,
		y: 15 * screenScale/9,
		text: 'Overall Status for Build ',
		fontSize: 25 * screenScale/9,
		fontFamily: '"Segoe UI", Arial, sans-serif',
		fill: '#008efb'
	});

	// to align text in the middle of the screen, we can set the
	// shape offset to the center of the text shape after instantiating it
	simpleText.offsetX(simpleText.width() / 2);
	leftlayer.add(simpleText);	
	leftStageLabel.add(leftlayer);
}