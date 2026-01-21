function foo() {
  // biome will show a pop-up: `Biome: This function foo is unused. (lint/correctness/noUnusedVariables)`
  const i = 0;
  // Biome will show a pop-up: `Biome: This let declares a variable that is only assigned once. (lint/style/useConst)`

  // the `lint/correctness/noUnusedVariables` AND `lint/style/useConst` should be clickable, according to Biome maintainers.

  return i;
}
