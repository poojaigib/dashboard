export function convertFunctionalAreaName(functionalArea) {
    // words we dont want to split
    const preservedWords = [
        'APIs',
        'UI',
        'GP',
        'SOE-SOI',
        'NA'
    ];
        
    // regex to add space after each preserved word if followed by any character
    preservedWords.forEach(word => {
        const regex = new RegExp(`(${word})([A-Za-z(])`, 'g');
        functionalArea = functionalArea.replace(regex, `$1 $2`);
    });
    
    // Regex to find groups of lowercase followed by uppercase letters and add a space in between
    functionalArea = functionalArea.replace(/([a-z])([A-Z])/g, '$1 $2');
    
    functionalArea = functionalArea.trim();
    functionalArea = functionalArea.charAt(0).toUpperCase() + functionalArea.slice(1);
    
    return functionalArea;
}