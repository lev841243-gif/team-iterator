export default class Team {
  constructor(characters = []) {
    this.members = new Set(characters);
  }

  [Symbol.iterator]() {
    // У каждого обхода свой список участников и своя позиция.
    const characters = Array.from(this.members);
    let index = 0;

    return {
      next() {
        if (index >= characters.length) {
          return { value: undefined, done: true };
        }

        const value = characters[index];
        index += 1;
        return { value, done: false };
      },

      [Symbol.iterator]() {
        return this;
      },
    };
  }
}
