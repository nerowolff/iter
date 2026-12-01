import Character from './character.js';
import Team from './team.js';

const team = new Team();
team.add(new Character('Лучник', 'Bowman'));
team.add(new Character('Воин', 'Warrior'));

for (const member of team) {
  console.log(member);
}