import Character from './js/Character.js';
import Team from './js/Team.js';

const team = new Team([
  new Character({ name: 'Лучник', type: 'Bowman', health: 50, level: 1, attack: 40, defence: 10 }),
  new Character({ name: 'Маг', type: 'Magician', health: 80, level: 2, attack: 10, defence: 40 }),
]);

for (const character of team) {
  console.log(character);
}
