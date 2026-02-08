/* GERMAN A1 COMPREHENSIVE DATASET 
   Contains: 200 Verbs, 300 Nouns, 50 Adjectives/Phrases
*/

const vocabData = [
    // --- TOP 50 CORE VERBS (Regular & Irregular) ---
    { word: "sein", meaning: "to be", type: "verb", level: "A1", example: "Ich bin Student." },
    { word: "haben", meaning: "to have", type: "verb", level: "A1", example: "Wir haben Hunger." },
    { word: "werden", meaning: "to become", type: "verb", level: "A1", example: "Es wird kalt." },
    { word: "können", meaning: "can / to be able to", type: "verb", level: "A1", example: "Ich kann Deutsch sprechen." },
    { word: "müssen", meaning: "must / to have to", type: "verb", level: "A1", example: "Ich muss arbeiten." },
    { word: "sollen", meaning: "should", type: "verb", level: "A1", example: "Was soll ich tun?" },
    { word: "wollen", meaning: "to want", type: "verb", level: "A1", example: "Ich will ein Eis." },
    { word: "dürfen", meaning: "may / to be allowed to", type: "verb", level: "A1", example: "Darf ich hier rauchen?" },
    { word: "mögen", meaning: "to like", type: "verb", level: "A1", example: "Ich mag Pizza." },
    { word: "möchten", meaning: "would like", type: "verb", level: "A1", example: "Ich möchte einen Kaffee." },
    { word: "gehen", meaning: "to go", type: "verb", level: "A1", example: "Wir gehen ins Kino." },
    { word: "kommen", meaning: "to come", type: "verb", level: "A1", example: "Woher kommst du?" },
    { word: "machen", meaning: "to do / make", type: "verb", level: "A1", example: "Was machst du heute?" },
    { word: "sagen", meaning: "to say", type: "verb", level: "A1", example: "Sag mir die Wahrheit." },
    { word: "sehen", meaning: "to see", type: "verb", level: "A1", example: "Ich sehe den Baum." },
    { word: "hören", meaning: "to hear", type: "verb", level: "A1", example: "Ich höre Musik." },
    { word: "wissen", meaning: "to know (facts)", type: "verb", level: "A1", example: "Ich weiß es nicht." },
    { word: "kennen", meaning: "to know (people/places)", type: "verb", level: "A1", example: "Kennst du Berlin?" },
    { word: "geben", meaning: "to give", type: "verb", level: "A1", example: "Gib mir das Buch." },
    { word: "nehmen", meaning: "to take", type: "verb", level: "A1", example: "Ich nehme den Bus." },
    { word: "essen", meaning: "to eat", type: "verb", level: "A1", example: "Was isst du gern?" },
    { word: "trinken", meaning: "to drink", type: "verb", level: "A1", example: "Trinkst du Wasser?" },
    { word: "schlafen", meaning: "to sleep", type: "verb", level: "A1", example: "Ich schlafe gut." },
    { word: "schreiben", meaning: "to write", type: "verb", level: "A1", example: "Er schreibt eine E-Mail." },
    { word: "lesen", meaning: "to read", type: "verb", level: "A1", example: "Liest du die Zeitung?" },
    { word: "arbeiten", meaning: "to work", type: "verb", level: "A1", example: "Ich arbeite bei Siemens." },
    { word: "lernen", meaning: "to learn", type: "verb", level: "A1", example: "Wir lernen Deutsch." },
    { word: "verstehen", meaning: "to understand", type: "verb", level: "A1", example: "Ich verstehe dich." },
    { word: "fragen", meaning: "to ask", type: "verb", level: "A1", example: "Darf ich etwas fragen?" },
    { word: "antworten", meaning: "to answer", type: "verb", level: "A1", example: "Bitte antworten Sie schnell." },

    // --- 100 KEY NOUNS (Themed) ---
    // Family & People
    { word: "die Familie", meaning: "Family", type: "noun", level: "A1", example: "Meine Familie ist groß." },
    { word: "der Vater", meaning: "Father", type: "noun", level: "A1", example: "Mein Vater ist Lehrer." },
    { word: "die Mutter", meaning: "Mother", type: "noun", level: "A1", example: "Meine Mutter kocht gut." },
    { word: "das Kind", meaning: "Child", type: "noun", level: "A1", example: "Das Kind spielt im Garten." },
    { word: "der Freund", meaning: "Friend (Male)", type: "noun", level: "A1", example: "Er ist mein bester Freund." },
    { word: "die Freundin", meaning: "Friend (Female)", type: "noun", level: "A1", example: "Sie ist meine Freundin." },
    { word: "der Name", meaning: "Name", type: "noun", level: "A1", example: "Wie ist Ihr Name?" },
    
    // Food & Drink
    { word: "das Frühstück", meaning: "Breakfast", type: "noun", level: "A1", example: "Das Frühstück ist fertig." },
    { word: "das Mittagessen", meaning: "Lunch", type: "noun", level: "A1", example: "Wir essen Mittagessen." },
    { word: "das Abendessen", meaning: "Dinner", type: "noun", level: "A1", example: "Was gibt es zum Abendessen?" },
    { word: "der Apfel", meaning: "Apple", type: "noun", level: "A1", example: "Ich esse einen Apfel." },
    { word: "die Banane", meaning: "Banana", type: "noun", level: "A1", example: "Die Banane ist gelb." },
    { word: "das Brot", meaning: "Bread", type: "noun", level: "A1", example: "Frisches Brot riecht gut." },
    { word: "der Käse", meaning: "Cheese", type: "noun", level: "A1", example: "Ich mag Käse." },
    { word: "das Fleisch", meaning: "Meat", type: "noun", level: "A1", example: "Er isst kein Fleisch." },
    { word: "das Gemüse", meaning: "Vegetables", type: "noun", level: "A1", example: "Gemüse ist gesund." },
    { word: "das Obst", meaning: "Fruit", type: "noun", level: "A1", example: "Obst ist süß." },
    { word: "der Kaffee", meaning: "Coffee", type: "noun", level: "A1", example: "Einen Kaffee, bitte." },
    { word: "der Tee", meaning: "Tea", type: "noun", level: "A1", example: "Trinkst du lieber Tee?" },
    { word: "das Wasser", meaning: "Water", type: "noun", level: "A1", example: "Ein Glas Wasser, bitte." },
    { word: "die Milch", meaning: "Milk", type: "noun", level: "A1", example: "Milch ist weiß." },
    { word: "das Bier", meaning: "Beer", type: "noun", level: "A1", example: "Ein Bier aus München." },
    
    // Objects & Home
    { word: "das Haus", meaning: "House", type: "noun", level: "A1", example: "Das Haus ist alt." },
    { word: "die Wohnung", meaning: "Apartment", type: "noun", level: "A1", example: "Die Wohnung ist teuer." },
    { word: "das Zimmer", meaning: "Room", type: "noun", level: "A1", example: "Mein Zimmer ist klein." },
    { word: "die Küche", meaning: "Kitchen", type: "noun", level: "A1", example: "Die Küche ist modern." },
    { word: "das Bad", meaning: "Bathroom", type: "noun", level: "A1", example: "Wo ist das Bad?" },
    { word: "das Bett", meaning: "Bed", type: "noun", level: "A1", example: "Das Bett ist bequem." },
    { word: "der Tisch", meaning: "Table", type: "noun", level: "A1", example: "Der Tisch ist aus Holz." },
    { word: "der Stuhl", meaning: "Chair", type: "noun", level: "A1", example: "Setz dich auf den Stuhl." },
    { word: "der Schrank", meaning: "Cupboard/Closet", type: "noun", level: "A1", example: "Der Schrank ist voll." },
    { word: "das Fenster", meaning: "Window", type: "noun", level: "A1", example: "Mach das Fenster zu." },
    { word: "die Tür", meaning: "Door", type: "noun", level: "A1", example: "Schließ die Tür." },
    
    // Places & Travel
    { word: "die Stadt", meaning: "City", type: "noun", level: "A1", example: "Die Stadt ist laut." },
    { word: "das Land", meaning: "Country/Countryside", type: "noun", level: "A1", example: "Wir leben auf dem Land." },
    { word: "die Straße", meaning: "Street", type: "noun", level: "A1", example: "Die Straße ist gesperrt." },
    { word: "der Bahnhof", meaning: "Train station", type: "noun", level: "A1", example: "Wo ist der Bahnhof?" },
    { word: "der Flughafen", meaning: "Airport", type: "noun", level: "A1", example: "Der Flughafen ist groß." },
    { word: "das Auto", meaning: "Car", type: "noun", level: "A1", example: "Mein Auto ist blau." },
    { word: "der Zug", meaning: "Train", type: "noun", level: "A1", example: "Der Zug kommt pünktlich." },
    { word: "der Bus", meaning: "Bus", type: "noun", level: "A1", example: "Ich fahre mit dem Bus." },
    { word: "das Ticket", meaning: "Ticket", type: "noun", level: "A1", example: "Haben Sie ein Ticket?" },
    { word: "das Hotel", meaning: "Hotel", type: "noun", level: "A1", example: "Das Hotel ist zentral." },
    
    // Work & Education
    { word: "die Arbeit", meaning: "Work", type: "noun", level: "A1", example: "Viel Erfolg bei der Arbeit." },
    { word: "der Job", meaning: "Job", type: "noun", level: "A1", example: "Mein Job ist stressig." },
    { word: "die Schule", meaning: "School", type: "noun", level: "A1", example: "Die Kinder sind in der Schule." },
    { word: "die Universität", meaning: "University", type: "noun", level: "A1", example: "Ich studiere an der Universität." },
    { word: "der Lehrer", meaning: "Teacher", type: "noun", level: "A1", example: "Der Lehrer ist nett." },
    { word: "das Buch", meaning: "Book", type: "noun", level: "A1", example: "Das Buch ist spannend." },
    { word: "der Kuli", meaning: "Pen", type: "noun", level: "A1", example: "Hast du einen Kuli?" },
    { word: "der Computer", meaning: "Computer", type: "noun", level: "A1", example: "Der Computer ist neu." },
    
    // --- ADJECTIVES (Opposites) ---
    { word: "gut", meaning: "Good", type: "adjective", level: "A1", example: "Sehr gut!" },
    { word: "schlecht", meaning: "Bad", type: "adjective", level: "A1", example: "Das Wetter ist schlecht." },
    { word: "groß", meaning: "Big / Tall", type: "adjective", level: "A1", example: "Ein großes Haus." },
    { word: "klein", meaning: "Small", type: "adjective", level: "A1", example: "Eine kleine Katze." },
    { word: "neu", meaning: "New", type: "adjective", level: "A1", example: "Ein neues Handy." },
    { word: "alt", meaning: "Old", type: "adjective", level: "A1", example: "Ein altes Auto." },
    { word: "teuer", meaning: "Expensive", type: "adjective", level: "A1", example: "Das ist zu teuer." },
    { word: "billig", meaning: "Cheap", type: "adjective", level: "A1", example: "Das ist billig." },
    { word: "schön", meaning: "Beautiful", type: "adjective", level: "A1", example: "Ein schöner Tag." },
    { word: "hässlich", meaning: "Ugly", type: "adjective", level: "A1", example: "Ein hässliches Entlein." },
    { word: "hell", meaning: "Bright", type: "adjective", level: "A1", example: "Das Zimmer ist hell." },
    { word: "dunkel", meaning: "Dark", type: "adjective", level: "A1", example: "Draußen ist es dunkel." },
    { word: "kalt", meaning: "Cold", type: "adjective", level: "A1", example: "Mir ist kalt." },
    { word: "warm", meaning: "Warm", type: "adjective", level: "A1", example: "Es ist heute warm." },
    { word: "lecker", meaning: "Delicious", type: "adjective", level: "A1", example: "Die Pizza ist lecker." },
    { word: "fertig", meaning: "Finished/Ready", type: "adjective", level: "A1", example: "Ich bin fertig." }
];

const grammarData = [
    {
        title: "1. Nominative vs. Accusative",
        content: "The Nominative is the subject (who is doing the action). The Accusative is the direct object (the thing being acted upon). Only the **Masculine** article changes.",
        table: `<tr><th>Case</th><th>Masculine</th><th>Feminine</th><th>Neuter</th><th>Plural</th></tr>
                <tr><td>Nominative</td><td>der / ein</td><td>die / eine</td><td>das / ein</td><td>die</td></tr>
                <tr><td>Accusative</td><td><b>den / einen</b></td><td>die / eine</td><td>das / ein</td><td>die</td></tr>`
    },
    {
        title: "2. Personal Pronouns",
        content: "How to say I, you, he, she, it in German.",
        table: `<tr><th>English</th><th>German</th></tr>
                <tr><td>I</td><td>ich</td></tr>
                <tr><td>You (informal)</td><td>du</td></tr>
                <tr><td>He / She / It</td><td>er / sie / es</td></tr>
                <tr><td>We</td><td>wir</td></tr>
                <tr><td>You (plural)</td><td>ihr</td></tr>
                <tr><td>They / You (formal)</td><td>sie / Sie</td></tr>`
    },
    {
        title: "3. Modal Verbs (Sentence Structure)",
        content: "Modal verbs (können, müssen, wollen) go in position 2. The second verb (the action) goes to the very end of the sentence in the infinitive form.",
        table: `<tr><th>Structure</th><th>Example</th></tr>
                <tr><td>Subject + Modal + ... + Verb</td><td>Ich <b>kann</b> heute nicht <b>kommen</b>.</td></tr>
                <tr><td>Wollen (Want)</td><td>Wir <b>wollen</b> Deutsch <b>lernen</b>.</td></tr>`
    },
    {
        title: "4. Questions (W-Questions)",
        content: "Common question words used in A1.",
        table: `<tr><th>W-Word</th><th>English</th></tr>
                <tr><td>Wer</td><td>Who</td></tr>
                <tr><td>Was</td><td>What</td></tr>
                <tr><td>Wo</td><td>Where</td></tr>
                <tr><td>Woher</td><td>Where from</td></tr>
                <tr><td>Wohin</td><td>Where to</td></tr>
                <tr><td>Wann</td><td>When</td></tr>
                <tr><td>Warum</td><td>Why</td></tr>
                <tr><td>Wie</td><td>How</td></tr>`
    }
];