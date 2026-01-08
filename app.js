function processSymptom() {
    const s = document.getElementById("symptomInput").value.toLowerCase();
    let result = "";

    if (s.includes("fever")) {
        result = `
        <b>Possible Causes:</b> Viral flu<br>
        <b>Self Care:</b> Stay hydrated, rest<br>
        <b>Diet:</b> Soups, water, ORS<br>
        <b>OTC Medicine:</b> Paracetamol (500mg)<br>
        <b>Doctor if:</b> Fever > 3 days / very high
        `;
    } else if (s.includes("cold") || s.includes("cough")) {
        result = `
        <b>Possible Causes:</b> Viral upper respiratory infection<br>
        <b>Diet:</b> Warm water, turmeric milk, ginger tea<br>
        <b>OTC Medicine:</b> Cough syrups, antihistamines<br>
        <b>Doctor if:</b> Short breath / >10 days
        `;
    } else if (s.includes("headache")) {
        result = `
        <b>Possible Causes:</b> Migraine / dehydration / stress<br>
        <b>Diet:</b> Water, electrolytes<br>
        <b>OTC Medicine:</b> Paracetamol or ibuprofen<br>
        <b>Doctor if:</b> Severe & sudden pain
        `;
    } else {
        result = "Symptom not recognized — try again!";
    }

    document.getElementById("resultBox").innerHTML = result;
}

function googleIt() {
    const query = document.getElementById("symptomInput").value;
    window.open("https://www.google.com/search?q=" + query + " symptom cause treatment");
}
