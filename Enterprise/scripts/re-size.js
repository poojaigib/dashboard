var screenScale;

function _calculateScreenScale() {
    console.log(window.screen.width)
    console.log(window.screen.height)
    console.log(Math.min(window.screen.width,window.screen.height)/120)
    screenScale = Math.min(window.screen.width, window.screen.height) / 120; // Assigning value to the global variable
    document.documentElement.style.setProperty('--screen-scale', Math.min(window.screen.width,window.screen.height)/120);
    //var scaling_factor = Math.min(stage_dev.width(), stage_dev.height()) / 120;
}
// recalculate on resize
window.addEventListener('resize', _calculateScreenScale, false);
// recalculate on dom load
document.addEventListener('DOMContentLoaded', _calculateScreenScale, false); 
// recalculate on load 
window.addEventListener('load', _calculateScreenScale);