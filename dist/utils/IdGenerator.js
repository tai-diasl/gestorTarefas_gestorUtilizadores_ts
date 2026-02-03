export class IdGenerator {
    static generate() {
        IdGenerator.counter++;
        return IdGenerator.counter;
    }
}
// contador privado, ninguém acessa diretamente
IdGenerator.counter = 0;
