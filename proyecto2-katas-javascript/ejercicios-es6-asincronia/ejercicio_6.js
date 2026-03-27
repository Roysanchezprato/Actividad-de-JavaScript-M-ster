//6.1
const exams = [
    {name: 'Yuyu Cabeza Crack', score: 5},
    {name: 'Maria Aranda Jimenez', score: 1},
    {name: 'Cristóbal Martínez Lorenzo', score: 6},
    {name: 'Mercedez Regrera Brito', score: 7},
    {name: 'Pamela Anderson', score: 3},
    {name: 'Enrique Perez Lijó', score: 6},
    {name: 'Pedro Benitez Pacheco', score: 8},
    {name: 'Ayumi Hamasaki', score: 4},
    {name: 'Robert Kiyosaki', score: 2},
    {name: 'Keanu Reeves', score: 10}
];

const totalScores = exams.reduce((acc, exam) => {
    return acc + exam.score;
}, 0); 

console.log(totalScores);

//6.2 

const approvedTotalScore = exams.reduce((acc, exam) => {
    if (exam.score >= 5) {
        return acc + exam.score;
    } else {
       
        return acc;
    }
}, 0);

console.log('Suma de aprobados:', approvedTotalScore);

//6.3

const totalSum = exams.reduce((acc, exam) => acc + exam.score, 0);
const average = totalSum / exams.length;

console.log(average);