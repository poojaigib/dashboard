// -----------------------------
// navBarScript.js (final version)
// -----------------------------



// -----------------------------
// Environment Selector
// -----------------------------
function EnvironmentSelector(clicked_id) {
    if (layer_dev) layer_dev.destroy();
    env_selector = clicked_id;
    rotation_selector = 0;
    build_selector = 0;
    clearInterval(timerEventDev);
    clearInterval(timerEventQA);
    // Update dropdown headings and build options
    window.updateEnvDropDownHeadingDev(env_selector);
    UpdateBuildDropDownOptions();
    window.updateBuildDropDownHeadingDev(0);

    // Redraw wheel
    window.CreateRadialGraphDev();
}

// -----------------------------
// Build Selector
// -----------------------------
function BuildSelector(clicked_build_str) {
    console.log(clicked_build_str);
    if (layer_dev) layer_dev.destroy();

    rotation_selector = 0;

    clearInterval(timerEventDev);
    clearInterval(timerEventQA);

    // Find build index based on selected build string
    const build_index = data[env_selector]["result"].findIndex(
        b => b.build === clicked_build_str
    );

    if (build_index === -1) return; // safety check
    // ✅ Store global selection cleanly
    build_selector = build_index;
    console.log(build_selector);
    // ✅ Update dropdown heading text
    window.updateBuildDropDownHeadingDev(build_selector);

    // ✅ Redraw graph for selected build
    window.CreateRadialGraphDev();
    }

// -----------------------------
// Populate Build Dropdown
// -----------------------------
export function UpdateBuildDropDownOptions() {
    const elem = document.getElementById("dropdown-list");
    while (elem.firstChild) elem.removeChild(elem.firstChild);

    elem.style.maxHeight = "85vh";
    elem.style.overflowY = "auto";
    elem.style.maxWidth = document.getElementById("buildDataID").offsetWidth + 20 + "px";

    // ✅ Get build numbers directly from data JSON
    const BuildData = data[env_selector]["result"].map((item) => item.build);
    
    for (let i = 0; i < BuildData.length; i++) {
        const build_str = BuildData[i];
        if (build_str) {
            const a_element = document.createElement("a");
            a_element.innerHTML = build_str;
            a_element.href = "#";

            a_element.onclick = function () {
                BuildSelector(build_str);
                document.getElementById("dropdown-list").classList.remove("w3-show");
            };







            a_element.className = "w3-bar-item w3-button w3-large w3-text-black";
            a_element.style.width = document.getElementById("buildDataID").offsetWidth + "px";

            elem.appendChild(a_element);
        }
    }

}

// -----------------------------
// Populate Environment Dropdown
// -----------------------------
export function UpdateEnvironmentDropDownOptions() {
    const elem = document.getElementById("env-dropdown-list");
    while (elem.firstChild) elem.removeChild(elem.firstChild);

    for (let element = 0; element < data.length; element++) {
        const a_element = document.createElement("a");
        a_element.innerHTML = data[element]["env"];
        a_element.href = "#";
        a_element.onclick = function () {
            EnvironmentSelector(element);
        };
        a_element.className = "w3-bar-item w3-button w3-text-black";
        elem.appendChild(a_element);
    }
}

// -----------------------------
// Update Dropdown Headings
// -----------------------------
window.updateBuildDropDownHeadingDev = function (clicked_id) {
    const build_element = data[env_selector]["result"][clicked_id]["build"];
    console.log("Updating heading to:", build_element);
    $("#build_selector").html(
        `<div class="w3-text-black"><i class="fa fa-caret-down"></i> ${build_element}</div>`
    );
};

window.updateEnvDropDownHeadingDev = function (clicked_id) {
    $("#env_selector").html(
        `<div class="w3-text-black"><i class="fa fa-caret-down"></i> ${data[clicked_id]["env"]}</div>`
    );
};

// -----------------------------
// Auto Initialize on Page Load
// -----------------------------
window.onload = function () {
    // Ensure data is loaded
    if (!window.data || data.length === 0) {
        console.error("Data not loaded or empty");
        return;
    }

    UpdateEnvironmentDropDownOptions();
    EnvironmentSelector(0); // default to first environment
    UpdateBuildDropDownOptions();
    window.updateEnvDropDownHeadingDev(0);
    window.updateBuildDropDownHeadingDev(0);
};

