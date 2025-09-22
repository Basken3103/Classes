import { Character } from "./character.js";

export class Cast extends Character {
    students = null;

    constructor(initialAge, initialName, initialCastMemberCount) {
        super(initialAge, initialName);
        this.CastMemberCount = initialCastMemberCount;
    }

    mentionCastMemberCount() {
        console.log(`I have ${this.CastMemberCount} members in my cast.`);


    }



}