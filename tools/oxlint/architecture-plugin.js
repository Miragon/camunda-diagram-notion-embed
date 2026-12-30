class TopLevelFunctions {
  static #MESSAGE = "Behaviour belongs in a class that owns its data, not in a top-level function.";
  static #FUNCTION_TYPES = ["FunctionDeclaration", "FunctionExpression", "ArrowFunctionExpression"];

  #context;

  constructor(context) {
    this.#context = context;
  }

  report(program) {
    for (const statement of program.body) {
      for (const node of this.#functionsIn(statement.declaration ?? statement)) {
        this.#context.report({ node, message: TopLevelFunctions.#MESSAGE });
      }
    }
  }

  #functionsIn(statement) {
    const candidates =
      statement.type === "VariableDeclaration" ? statement.declarations.map(({ init }) => init) : [statement];
    return candidates.filter((node) => TopLevelFunctions.#FUNCTION_TYPES.includes(node?.type));
  }
}

export default {
  meta: { name: "architecture" },
  rules: {
    "no-top-level-functions": {
      create(context) {
        return { Program: (program) => new TopLevelFunctions(context).report(program) };
      },
    },
  },
};
