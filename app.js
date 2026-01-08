document.addEventListener('DOMContentLoaded', () => {
    const checkBtn = document.getElementById('check-btn');
    const symptomsInput = document.getElementById('symptoms');
    const resultsContainer = document.getElementById('results-container');

    const healthData = [
        {
            name: 'Common Cold',
            keywords: ['cough', 'sore throat', 'runny nose', 'sneezing', 'congestion'],
            description: 'A mild viral infection of the nose and throat.',
            medicines: ['Decongestants', 'Cough suppressants', 'Pain relievers (Ibuprofen/Acetaminophen)'],
            remedies: ['Rest', 'Stay hydrated (water, soup)', 'Gargle with salt water', 'Use a humidifier'],
            diet: ['Eat: Chicken soup, citrus fruits, ginger, garlic.', 'Avoid: Dairy, sugary foods, alcohol.'],
            severity: 'mild'
        },
        {
            name: 'Influenza (Flu)',
            keywords: ['fever', 'chills', 'muscle aches', 'fatigue', 'headache', 'cough'],
            description: 'A contagious respiratory illness caused by influenza viruses.',
            medicines: ['Antiviral drugs (prescription)', 'Pain relievers (Ibuprofen/Acetaminophen)', 'Decongestants'],
            remedies: ['Plenty of rest', 'Drink lots of fluids', 'Avoid contact with others'],
            diet: ['Eat: Broth, yogurt, leafy greens.', 'Avoid: Greasy foods, caffeine, alcohol.'],
            severity: 'moderate'
        },
        {
            name: 'Food Poisoning',
            keywords: ['nausea', 'vomiting', 'diarrhea', 'stomach pain', 'cramps'],
            description: 'Illness caused by eating contaminated food.',
            medicines: ['Anti-diarrhea medication (Loperamide)', 'Bismuth subsalicylate'],
            remedies: ['Rest', 'Stay hydrated with electrolytes', 'Gradually eat bland foods (BRAT diet)'],
            diet: ['Eat: Bananas, rice, applesauce, toast (BRAT).', 'Avoid: Spicy, fatty, dairy, and sugary foods.'],
            severity: 'moderate'
        },
        {
            name: 'Dehydration',
            keywords: ['dizziness', 'dry mouth', 'fatigue', 'dark urine'],
            description: 'Occurs when you use or lose more fluid than you take in.',
            medicines: ['Oral rehydration solutions (ORS)'],
            remedies: ['Sip small amounts of water or an ORS frequently.'],
            diet: ['Eat: Water-rich foods like cucumber, watermelon, strawberries.', 'Avoid: Caffeine, alcohol, sugary drinks.'],
            severity: 'moderate'
        },
        {
            name: 'Heat Stroke',
            keywords: ['high body temperature', 'hot skin', 'no sweating', 'confusion', 'headache'],
            description: 'A serious condition caused by your body overheating.',
            medicines: ['Immediate medical attention is required. This is an emergency.'],
            remedies: ['Move to a cool place', 'Use cool cloths on skin', 'Seek emergency help immediately.'],
            diet: ['Focus on rehydration with water or electrolyte drinks after initial emergency treatment.'],
            severity: 'severe'
        },
        {
            name: 'Dengue Warning',
            keywords: ['high fever', 'severe headache', 'pain behind eyes', 'joint and muscle pain', 'rash'],
            description: 'A mosquito-borne viral infection. Severe symptoms require immediate medical attention.',
            medicines: ['Acetaminophen for pain (AVOID Ibuprofen/Aspirin).', 'Consult a doctor.'],
            remedies: ['Rest and fluid intake are critical.'],
            diet: ['Drink plenty of fluids like coconut water, fruit juices.', 'Eat: Papaya leaf extract (consult doctor), pomegranate.'],
            severity: 'severe'
        }
    ];

    const redFlagSymptoms = [
        { keyword: 'chest pain', advice: 'Chest pain can be a sign of a serious heart condition. Please see a doctor immediately.' },
        { keyword: 'breathlessness', advice: 'Difficulty breathing requires immediate medical attention.' },
        { keyword: 'shortness of breath', advice: 'Difficulty breathing requires immediate medical attention.' },
        { keyword: 'blood in stool', advice: 'Blood in your stool should always be evaluated by a doctor.' },
        { keyword: 'continuous vomiting', advice: 'If you cannot keep any fluids down, you are at risk of dehydration and should see a doctor.' },
        { keyword: 'high fever >3 days', advice: 'A high fever lasting more than 3 days needs to be checked by a medical professional.' }
    ];

    checkBtn.addEventListener('click', () => {
        const inputText = symptomsInput.value.toLowerCase().replace(/,/g, '');
        const inputKeywords = inputText.split(' ').filter(word => word.length > 2);

        resultsContainer.innerHTML = ''; // Clear previous results

        let matches = [];
        let redFlags = [];

        // Check for red flag symptoms
        redFlagSymptoms.forEach(flag => {
            if (inputText.includes(flag.keyword)) {
                redFlags.push(flag);
            }
        });

        // Check for illnesses
        healthData.forEach(illness => {
            let score = 0;
            illness.keywords.forEach(keyword => {
                if (inputKeywords.includes(keyword)) {
                    score++;
                }
            });
            if (score > 0) {
                matches.push({ illness, score });
            }
        });

        // Sort matches by score
        matches.sort((a, b) => b.score - a.score);

        // Display results
        if (matches.length === 0 && redFlags.length === 0) {
            resultsContainer.innerHTML = '<p>No specific illness could be determined. If you feel unwell, please consult a doctor.</p>';
            return;
        }

        if (redFlags.length > 0) {
            const redFlagCard = document.createElement('div');
            redFlagCard.className = 'card doctor-advice';
            let content = '<h3><span style="color: #D0021B;">(!)</span> Immediate Medical Attention Recommended</h3>';
            redFlags.forEach(flag => {
                content += `<p><strong>Reason:</strong> Your symptoms include "${flag.keyword}". ${flag.advice}</p>`;
            });
            redFlagCard.innerHTML = content;
            resultsContainer.appendChild(redFlagCard);
        }

        matches.forEach(match => {
            const card = createIllnessCard(match.illness);
            resultsContainer.appendChild(card);
        });

    });

    function createIllnessCard(illness) {
        const card = document.createElement('div');
        card.className = 'card';

        let content = `
            <h2>${illness.name}</h2>
            <span class="severity severity-${illness.severity}">${illness.severity.charAt(0).toUpperCase() + illness.severity.slice(1)}</span>
            <p>${illness.description}</p>

            <h3>[Rx] Recommended OTC Medicines</h3>
            <ul>
                ${illness.medicines.map(m => `<li>${m}</li>`).join('')}
            </ul>

            <h3>[H] Home Remedies & Self-Care</h3>
            <ul>
                ${illness.remedies.map(r => `<li>${r}</li>`).join('')}
            </ul>

            <h3>[D] Diet Guidance</h3>
            <p>${illness.diet}</p>
        `;

        card.innerHTML = content;
        return card;
    }
});
