let herois = [
    { nome: "Frodo", xp: 7500 },
    { nome: "Sam", xp: 950 },
    { nome: "Aragorn", xp: 9000 },
    { nome: "Gandalf o Cinzento", xp: 12000 },
    { nome: "Legolas", xp: 8000 },
    { nome: "Gimli", xp: 3000 },
    { nome: "Boromir", xp: 6000 },
    { nome: "Gollum", xp: 500 },
    { nome: "Saruman O Branco", xp: 11000 },
    { nome: "Sauron", xp: 35000 }
];

for (let heroi of herois) {
    let nivel;

    if (heroi.xp <= 1000) nivel = "Ferro";
    else if (heroi.xp <= 2000) nivel = "Bronze";
    else if (heroi.xp <= 5000) nivel = "Prata";
    else if (heroi.xp <= 7000) nivel = "Ouro";
    else if (heroi.xp <= 8000) nivel = "Platina";
    else if (heroi.xp <= 9000) nivel = "Ascendente";
    else if (heroi.xp <= 10000) nivel = "Imortal";
    else if (heroi.xp <= 20000) nivel = "Istari";
    else nivel = "Semi-Deus";

    console.log(`O Herói de nome ${heroi.nome} está no nível de ${nivel}`);
}