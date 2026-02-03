export class IdGenerator {
  // contador privado, ninguém acessa diretamente
  private static counter: number = 0;

  static generate(): number {
    IdGenerator.counter++;
    return IdGenerator.counter;
  }
}