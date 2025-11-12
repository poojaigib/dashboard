//  Global graph variables 
var env_selector = 0;
var build_selector = 0;
var rotation_selector = 0;


var build_selector_dev = 0;
var build_selector_qa = 0;
var input_JSON_Dev = null;
var input_JSON_qa = null;
var time_data_dev = {};
var time_data_qa = {};
var animationTimeOut = 4000;
var timerEventDev = null;
var timerEventQA = null;
var BuildtoColor = [];

//  Layout parameters 
var layer_dev = new Konva.Layer();
var layer_qa = new Konva.Layer();

//Tooltip declaration needs to be here, else tooltip is too slow.
var tooltipLayer_dev = new Konva.Layer();
var tooltipLayer_qa = new Konva.Layer();
var width_dev = null;
var width_qa = null;
var height_dev = null;
var height_qa = null;

//  Variables for Bar and Line Graph DEV 
var dev_x = ['Suite1', 'Suite2', 'Suite3', 'SuiteNim']
var dev_skip = null;
var dev_pass = null;
var dev_fail = null;
var dev_url = null;
var dev_height_graph = 0;

//  Variables for Bar and Line Graph QA 
var qa_x = ['Suite1', 'Suite2', 'Suite3', 'SuiteNim']
var qa_skip = null;
var qa_pass = null;
var qa_fail = null;

//  Variables for Radial Graph 
var rotationCounter_dev = 0;
var rotationCounter_qa = 0;
var devBarGraph;
var devLineGraph;
var qaBarGraph;
var qaLineGraph;

// This determines the angle between slices in the pie chart
var angleGapBetweenSlices=7

const contactData = [
    {
        area: 'UI: All environments',
        schedule: '',
        poc: ['Akshar', 'Naveen', 'Runyan', 'Shiwani'],
        emails: ["a.tiwari@esri.com", "nsaini@esri.com", "rlu@esri.com", "shiwanisharma@esri.com"],
        duration: '9 hrs'
    },
    {
        area: 'Server and Portal Publishing',
        schedule: '12:00 pm',
        poc: ['Santhosh'],
        emails: ["srajamanickam@esri.com"],
        duration: '9 hrs'
    },
    {
        area: 'Collaboration API',
        schedule: '12:00 pm',
        poc: ['Rakesh', 'Vaibhav Chadha'],
        emails: ["rhuliyar@esri.com", "vchadha@esri.com"],
        duration: '12 hrs'
    },
    {
        area: 'Portal API',
        schedule: '12:00 pm',
        poc: ['Rakesh', 'Vaibhav Chadha'],
        emails: ["rhuliyar@esri.com", "vchadha@esri.com"],
        duration: '1 hr'
    },
    {
        area: 'Notebook Server',
        schedule: '12:00 pm',
        poc: ['Shweta'],
        emails: ["shwetagupta@esri.com"],
        duration: '9 hrs 30 mins'
    },
    {
        area: 'Rest Services',
        schedule: '3:00 am and 3:00 pm',
        poc: ['Raghuram'],
        emails: ["ranand@esri.com"],
        duration: '18 mins'
    },
    {
        area: 'Datastore',
        schedule: '',
        poc: ['Laurence'],
        emails: ["lclinton@esri.com"],
        duration: '1 hr'
    },
    {
        area: 'Readiness',
        schedule: '',
        poc: ['Christopher Pawlyszyn', 'Jonathan Quinn'],
        emails: ["cpawlyszyn@esri.com", "jquinn@esri.com"],
        duration: '15 hrs'
    },
    {
        area: 'Server Daily',
        schedule: '',
        poc: ['Sharanya', 'Tanya'],
        emails: ["skamala@esri.com", "tpathak@esri.com"],
        duration: '30 mins'
    },
    {
        area: 'Automated pipeline issues',
        schedule: '',
        poc: ['Akshar', 'Samnit', 'Vaibhav Chadha'],
        emails: ["a.tiwari@esri.com", "schugh@esri.com", "vchadha@esri.com"],
        duration: ''
    }
];