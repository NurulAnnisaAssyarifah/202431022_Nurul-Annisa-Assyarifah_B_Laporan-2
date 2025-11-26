function hitungNilai() { /*Used to execute the hitungNilai function that will run when clicked */

    let tugas = Number(document.getElementById("tugas").value);
    /* Used to get the task input value, then convert it to a number and store it in the task variable. */

    let kuis = Number(document.getElementById("kuis").value);
    /* Used to take the quiz input value, then convert it into a number and store it in the assignment variable. */

    let uts = Number(document.getElementById("uts").value);
    /* Used to take the midterm exam scores from input.*/

    let uas = Number(document.getElementById("uas").value);
    /* Used to take the UAS score value from the input.*/

    let absen = Number(document.getElementById("absen").value);
    /* Used to retrieve the attendance score from the input. */

    /* Calculate the final score based on weighted percentages */
    let total =
        tugas * 0.20 +
        kuis * 0.15 +
        uts * 0.25 +
        uas * 0.35 +
        absen * 0.05;

    let grade = "";
    /* Used to prepare an empty variable to store letter grades (A, B, C, and D). */

    if (total > 81) grade = "A"; 
    /* If the total score is more than 81, it will result in a grade of A. */
    else if (total > 70) grade = "B";
    /* If the total score is more than 70, it will result in a grade of B. */
    else if (total > 60) grade = "C";
    /* If the total score is more than 60, it will result in a grade of C. */
    else grade = "D";
    /* If the total score is less than 60, it will result in a grade of D. */

    document.getElementById("hasilAkhir").textContent = "Nilai Akhir: " + total.toFixed(2);
    /*Used to display the final value in the element with the id hasilAkhir, while also limiting the number to 2 decimal places.*/

    document.getElementById("hasilGrade").textContent = "Grade: " + grade;
    /* Used to display the letter grade in the hasilGrade element. */
}
