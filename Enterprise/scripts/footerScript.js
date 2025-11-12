function UpdateTime(){
	var time_element = document.getElementById("time_updated");
	if ( updated_time["UTCTime"] == undefined || updated_time["UTCTime"] == null || updated_time["UTCTime"] == "") {
		time_element.innerHTML="Last Updated: "+updated_time["date"]+", "+updated_time["time"]+" PST";
	} else {
		const utcDate = new Date(updated_time["UTCTime"]);
		const localDate = utcDate.toLocaleString(undefined, {
			year: 'numeric',
			month: '2-digit',
			day: '2-digit',
			hour: '2-digit',
			minute: '2-digit',
			second: '2-digit',
			timeZoneName: 'short'
		});
		time_element.innerHTML = "Last Updated: " + localDate;
	}
}